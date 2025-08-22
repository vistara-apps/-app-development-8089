import React, { useState } from 'react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import TransactionStatusIndicator from '../components/automation/TransactionStatusIndicator';
import { Zap, Settings, Plus, Play, Pause, DollarSign, Target, AlertCircle } from 'lucide-react';
import { useForm } from '../hooks/useForm';
import { useSuccessNotification, useErrorNotification } from '../hooks/useNotification';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import { cn } from '../utils/cn';

const AutomationPage: React.FC = () => {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const showSuccess = useSuccessNotification();
  const showError = useErrorNotification();

  const { 
    values, 
    errors, 
    handleChange, 
    handleBlur,
    resetForm,
    submitForm 
  } = useForm({
    presaleId: {
      initialValue: '',
      required: true,
      requiredMessage: 'Please select a presale',
    },
    allocationAmount: {
      initialValue: '',
      required: true,
      requiredMessage: 'Please enter an allocation amount',
      validationRules: [
        {
          validate: (value) => {
            const amount = parseFloat(value);
            return !isNaN(amount) && amount > 0;
          },
          message: 'Please enter a valid amount',
        },
        {
          validate: (value) => {
            const amount = parseFloat(value);
            return amount <= 10000;
          },
          message: 'Maximum allocation is $10,000',
        },
      ],
    },
    triggerConditions: {
      initialValue: '',
      required: true,
      requiredMessage: 'Please specify trigger conditions',
    },
  });

  const automationConfigs = [
    {
      id: '1',
      presaleName: 'DeFiMax Protocol',
      allocationAmount: '$5,000',
      triggerConditions: 'Min 1000 PUMP staked',
      status: 'active',
      deploymentStatus: 'pending',
    },
    {
      id: '2',
      presaleName: 'MetaVerse Finance',
      allocationAmount: '$10,000',
      triggerConditions: 'Gold tier required',
      status: 'paused',
      deploymentStatus: 'success',
    },
  ];

  const handleCreateConfig = () => {
    setIsSubmitting(true);
    
    const isValid = submitForm((formValues) => {
      // Simulate API call
      setTimeout(() => {
        console.log('Creating automation config:', formValues);
        showSuccess('Configuration Created', 'Your automation has been set up successfully');
        setShowCreateForm(false);
        resetForm();
        setIsSubmitting(false);
      }, 1000);
    });
    
    if (!isValid) {
      setIsSubmitting(false);
      showError('Validation Error', 'Please fix the errors in the form');
    }
  };

  const handleCancel = () => {
    setShowCreateForm(false);
    resetForm();
  };

  return (
    <div className="container py-8 space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-display font-bold text-text-primary">Investment Automation</h1>
        <p className="text-body-lg text-text-secondary max-w-2xl mx-auto">
          Set up automated fund deployment into presales based on your predefined criteria
        </p>
      </div>

      {/* Create New Configuration */}
      <Card className="p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <h2 className="text-h2 font-semibold text-text-primary">Automation Configurations</h2>
          <Button onClick={() => setShowCreateForm(!showCreateForm)}>
            <Plus className="h-4 w-4 mr-2" />
            New Configuration
          </Button>
        </div>

        {showCreateForm && (
          <div className="border-t pt-6 mt-6 space-y-6">
            <h3 className="text-h2 font-semibold text-text-primary">Create New Automation</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Presale Selection"
                placeholder="Select presale..."
                value={values.presaleId}
                onChange={handleChange('presaleId')}
                onBlur={handleBlur('presaleId')}
                error={errors.presaleId}
                required
                startIcon={<Target size={18} />}
              />
              
              <Input
                label="Allocation Amount"
                placeholder="$0.00"
                value={values.allocationAmount}
                onChange={handleChange('allocationAmount')}
                onBlur={handleBlur('allocationAmount')}
                error={errors.allocationAmount}
                required
                startIcon={<DollarSign size={18} />}
                helperText="Maximum allocation: $10,000"
              />
            </div>

            <Input
              label="Trigger Conditions"
              placeholder="e.g., Min 500 PUMP staked, Gold tier active"
              value={values.triggerConditions}
              onChange={handleChange('triggerConditions')}
              onBlur={handleBlur('triggerConditions')}
              error={errors.triggerConditions}
              required
              startIcon={<AlertCircle size={18} />}
            />

            <div className="flex flex-wrap gap-3">
              <Button 
                onClick={handleCreateConfig}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <span className="flex items-center">
                    <LoadingSpinner size="sm" className="mr-2" />
                    Creating...
                  </span>
                ) : (
                  <>Create Configuration</>
                )}
              </Button>
              <Button 
                variant="outline" 
                onClick={handleCancel}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
            </div>
          </div>
        )}
      </Card>

      {/* Active Configurations */}
      <div className="space-y-6">
        {automationConfigs.map((config) => (
          <Card key={config.id} className="p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
              <div className="space-y-2">
                <h3 className="text-h2 font-semibold text-text-primary">{config.presaleName}</h3>
                <p className="text-body text-text-secondary">
                  Allocation: <span className="font-medium">{config.allocationAmount}</span>
                </p>
                <p className="text-caption text-text-secondary">
                  Trigger: {config.triggerConditions}
                </p>
              </div>
              
              <div className="flex flex-wrap items-center gap-3">
                <span className={cn(
                  "px-3 py-1 rounded-full text-caption font-medium",
                  config.status === 'active' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-yellow-100 text-yellow-800'
                )}>
                  {config.status.charAt(0).toUpperCase() + config.status.slice(1)}
                </span>
                
                <Button variant="outline" size="sm">
                  {config.status === 'active' ? (
                    <>
                      <Pause className="h-4 w-4 mr-1" />
                      Pause
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4 mr-1" />
                      Resume
                    </>
                  )}
                </Button>
                
                <Button variant="ghost" size="sm" aria-label="Settings">
                  <Settings className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="border-t pt-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <TransactionStatusIndicator 
                  variant={config.deploymentStatus as any}
                  message={
                    config.deploymentStatus === 'pending' 
                      ? 'Waiting for presale to begin'
                      : config.deploymentStatus === 'success'
                      ? 'Successfully deployed $5,000'
                      : 'Deployment failed - insufficient balance'
                  }
                />
                
                <div className="text-left sm:text-right text-caption text-text-secondary">
                  <div>Last updated: 2 hours ago</div>
                  <div>Next check: 30 minutes</div>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Automation Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <Card className="p-6 text-center">
          <Zap className="h-8 w-8 text-primary-500 mx-auto mb-3" />
          <div className="text-h2 font-bold text-text-primary mb-1">8</div>
          <div className="text-body text-text-secondary">Active Automations</div>
        </Card>
        
        <Card className="p-6 text-center">
          <Settings className="h-8 w-8 text-secondary-500 mx-auto mb-3" />
          <div className="text-h2 font-bold text-text-primary mb-1">$50K</div>
          <div className="text-body text-text-secondary">Auto-Deployed</div>
        </Card>
        
        <Card className="p-6 text-center">
          <Plus className="h-8 w-8 text-accent-500 mx-auto mb-3" />
          <div className="text-h2 font-bold text-text-primary mb-1">95%</div>
          <div className="text-body text-text-secondary">Success Rate</div>
        </Card>
      </div>
    </div>
  );
};

export default AutomationPage;
