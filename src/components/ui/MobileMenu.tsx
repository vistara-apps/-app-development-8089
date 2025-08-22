import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { X } from 'lucide-react';
import { cn } from '../../utils/cn';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  navigation: Array<{ name: string; href: string }>;
}

const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose, navigation }) => {
  const location = useLocation();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex md:hidden">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
        aria-hidden="true"
      />
      
      {/* Menu panel */}
      <div className="relative w-4/5 max-w-sm bg-surface dark:bg-surface-dark h-full overflow-y-auto p-6 shadow-lg dark:shadow-dark-lg transition-transform animate-in slide-in-from-right">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-h2 font-semibold text-text-primary dark:text-text-primary-dark">Menu</h2>
          <button 
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            aria-label="Close menu"
          >
            <X className="h-6 w-6 text-text-secondary dark:text-text-secondary-dark" />
          </button>
        </div>
        
        <nav className="flex flex-col space-y-2">
          {navigation.map((item) => (
            <Link
              key={item.name}
              to={item.href}
              onClick={onClose}
              className={cn(
                "px-4 py-3 text-body-lg rounded-md transition-colors",
                location.pathname === item.href
                  ? "text-primary-500 bg-primary-50 dark:bg-primary-900/20 font-medium"
                  : "text-text-secondary dark:text-text-secondary-dark hover:text-text-primary dark:hover:text-text-primary-dark hover:bg-gray-100 dark:hover:bg-gray-800"
              )}
            >
              {item.name}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
};

export default MobileMenu;
