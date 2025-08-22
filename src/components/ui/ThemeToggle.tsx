import React from 'react';
import { useTheme } from '../../hooks/useTheme';
import { Sun, Moon, Monitor } from 'lucide-react';
import { cn } from '../../utils/cn';

interface ThemeToggleProps {
  className?: string;
}

const ThemeToggle: React.FC<ThemeToggleProps> = ({ className }) => {
  const { theme, setTheme, resolvedTheme } = useTheme();

  const toggleTheme = () => {
    if (theme === 'light') {
      setTheme('dark');
    } else if (theme === 'dark') {
      setTheme('system');
    } else {
      setTheme('light');
    }
  };

  return (
    <button
      onClick={toggleTheme}
      className={cn(
        'p-2 rounded-md transition-colors',
        'hover:bg-gray-100 dark:hover:bg-gray-800',
        'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900',
        className
      )}
      aria-label={`Change theme, current theme is ${theme}`}
    >
      {theme === 'light' && <Sun className="h-5 w-5 text-yellow-500" />}
      {theme === 'dark' && <Moon className="h-5 w-5 text-blue-500" />}
      {theme === 'system' && (
        <Monitor className={cn(
          'h-5 w-5',
          resolvedTheme === 'dark' ? 'text-blue-500' : 'text-yellow-500'
        )} />
      )}
    </button>
  );
};

export default ThemeToggle;

