import { useState, useCallback, ChangeEvent } from 'react';

export type ValidationRule<T> = {
  validate: (value: T, formValues: Record<string, any>) => boolean;
  message: string;
};

export type FieldConfig<T> = {
  initialValue: T;
  validationRules?: ValidationRule<T>[];
  required?: boolean;
  requiredMessage?: string;
};

export type FormConfig = Record<string, FieldConfig<any>>;

export type FormState<T extends FormConfig> = {
  values: { [K in keyof T]: T[K]['initialValue'] };
  errors: { [K in keyof T]?: string };
  touched: { [K in keyof T]: boolean };
  isValid: boolean;
  isDirty: boolean;
};

export function useForm<T extends FormConfig>(config: T) {
  const initialValues = Object.entries(config).reduce(
    (acc, [key, field]) => {
      acc[key] = field.initialValue;
      return acc;
    },
    {} as { [K in keyof T]: T[K]['initialValue'] }
  );

  const initialTouched = Object.keys(config).reduce(
    (acc, key) => {
      acc[key] = false;
      return acc;
    },
    {} as { [K in keyof T]: boolean }
  );

  const [formState, setFormState] = useState<FormState<T>>({
    values: initialValues,
    errors: {},
    touched: initialTouched,
    isValid: false,
    isDirty: false,
  });

  const validateField = useCallback(
    (name: keyof T, value: any): string | undefined => {
      const fieldConfig = config[name];
      
      // Check required
      if (fieldConfig.required && 
          (value === undefined || value === null || value === '')) {
        return fieldConfig.requiredMessage || 'This field is required';
      }
      
      // Check validation rules
      if (fieldConfig.validationRules) {
        for (const rule of fieldConfig.validationRules) {
          if (!rule.validate(value, formState.values)) {
            return rule.message;
          }
        }
      }
      
      return undefined;
    },
    [config, formState.values]
  );

  const validateForm = useCallback(() => {
    const newErrors: { [K in keyof T]?: string } = {};
    let isValid = true;
    
    Object.keys(config).forEach((key) => {
      const fieldName = key as keyof T;
      const error = validateField(fieldName, formState.values[fieldName]);
      
      if (error) {
        newErrors[fieldName] = error;
        isValid = false;
      }
    });
    
    return { errors: newErrors, isValid };
  }, [config, formState.values, validateField]);

  const handleChange = useCallback(
    (name: keyof T) => (
      e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) => {
      const value = e.target.type === 'checkbox' 
        ? (e.target as HTMLInputElement).checked 
        : e.target.value;
      
      setFormState((prev) => {
        const newValues = { ...prev.values, [name]: value };
        const error = validateField(name, value);
        const newErrors = { ...prev.errors };
        
        if (error) {
          newErrors[name] = error;
        } else {
          delete newErrors[name];
        }
        
        return {
          values: newValues,
          errors: newErrors,
          touched: { ...prev.touched, [name]: true },
          isValid: Object.keys(newErrors).length === 0,
          isDirty: true,
        };
      });
    },
    [validateField]
  );

  const setValue = useCallback(
    (name: keyof T, value: any) => {
      setFormState((prev) => {
        const newValues = { ...prev.values, [name]: value };
        const error = validateField(name, value);
        const newErrors = { ...prev.errors };
        
        if (error) {
          newErrors[name] = error;
        } else {
          delete newErrors[name];
        }
        
        return {
          values: newValues,
          errors: newErrors,
          touched: { ...prev.touched, [name]: true },
          isValid: Object.keys(newErrors).length === 0,
          isDirty: true,
        };
      });
    },
    [validateField]
  );

  const handleBlur = useCallback(
    (name: keyof T) => () => {
      setFormState((prev) => {
        if (prev.touched[name]) return prev;
        
        const error = validateField(name, prev.values[name]);
        const newErrors = { ...prev.errors };
        
        if (error) {
          newErrors[name] = error;
        } else {
          delete newErrors[name];
        }
        
        return {
          ...prev,
          errors: newErrors,
          touched: { ...prev.touched, [name]: true },
          isValid: Object.keys(newErrors).length === 0,
        };
      });
    },
    [validateField]
  );

  const resetForm = useCallback(() => {
    setFormState({
      values: initialValues,
      errors: {},
      touched: initialTouched,
      isValid: false,
      isDirty: false,
    });
  }, [initialValues, initialTouched]);

  const submitForm = useCallback(
    (onSubmit: (values: typeof formState.values) => void) => {
      const { errors, isValid } = validateForm();
      
      setFormState((prev) => ({
        ...prev,
        errors,
        isValid,
        touched: Object.keys(config).reduce(
          (acc, key) => {
            acc[key as keyof T] = true;
            return acc;
          },
          {} as { [K in keyof T]: boolean }
        ),
      }));
      
      if (isValid) {
        onSubmit(formState.values);
      }
      
      return isValid;
    },
    [config, formState.values, validateForm]
  );

  return {
    values: formState.values,
    errors: formState.errors,
    touched: formState.touched,
    isValid: formState.isValid,
    isDirty: formState.isDirty,
    handleChange,
    handleBlur,
    setValue,
    resetForm,
    submitForm,
  };
}

