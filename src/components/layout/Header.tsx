import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Zap, Menu } from 'lucide-react';
import MobileMenu from '../ui/MobileMenu';
import ThemeToggle from '../ui/ThemeToggle';
import { cn } from '../../utils/cn';

const Header: React.FC = () => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Staking', href: '/staking' },
    { name: 'Presales', href: '/presales' },
    { name: 'Automation', href: '/automation' },
    { name: 'Dashboard', href: '/dashboard' },
  ];

  return (
    <header className="bg-surface dark:bg-surface-dark shadow-sm border-b border-gray-200 dark:border-gray-800 transition-colors">
      <div className="container">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <Zap className="h-8 w-8 text-primary-500" />
              <span className="text-h2 md:text-h1 font-bold text-text-primary dark:text-text-primary-dark">PumpPorter</span>
            </Link>
            
            <nav className="hidden md:flex ml-8 space-x-6">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={cn(
                    "px-3 py-2 text-body rounded-md transition-colors",
                    location.pathname === item.href
                      ? "text-primary-500 bg-primary-50 dark:bg-primary-900/20"
                      : "text-text-secondary dark:text-text-secondary-dark hover:text-text-primary dark:hover:text-text-primary-dark hover:bg-gray-100 dark:hover:bg-gray-800"
                  )}
                >
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center space-x-3">
            <ThemeToggle />
            <div className="hidden sm:block">
              <ConnectButton />
            </div>
            <button
              type="button"
              className="md:hidden p-2 rounded-md text-text-secondary dark:text-text-secondary-dark hover:text-text-primary dark:hover:text-text-primary-dark hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary-500"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <MobileMenu 
        isOpen={mobileMenuOpen} 
        onClose={() => setMobileMenuOpen(false)} 
        navigation={navigation} 
      />
      
      {/* Mobile wallet connect button - fixed at bottom */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 p-4 bg-surface dark:bg-surface-dark border-t border-gray-200 dark:border-gray-800 z-40 transition-colors">
        <div className="flex items-center justify-between">
          <ThemeToggle />
          <ConnectButton />
        </div>
      </div>
    </header>
  );
};

export default Header;
