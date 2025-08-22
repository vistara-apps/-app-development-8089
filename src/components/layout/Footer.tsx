import React from 'react';
import { Zap } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-surface dark:bg-surface-dark border-t border-gray-200 dark:border-gray-800 mt-20 transition-colors">
      <div className="container py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <Zap className="h-6 w-6 text-primary-500" />
            <span className="text-body font-semibold text-text-primary dark:text-text-primary-dark">PumpPorter</span>
          </div>
          <p className="text-caption text-text-secondary dark:text-text-secondary-dark">
            © {currentYear} PumpPorter. Secure your presale edge.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
