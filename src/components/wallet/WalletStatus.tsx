import React from 'react';
import { useAccount, useBalance, useDisconnect } from 'wagmi';
import { Wallet, LogOut, AlertCircle, ExternalLink } from 'lucide-react';
import Button from '../ui/Button';
import Card from '../ui/Card';
import { cn } from '../../utils/cn';

interface WalletStatusProps {
  className?: string;
  compact?: boolean;
}

const WalletStatus: React.FC<WalletStatusProps> = ({ className, compact = false }) => {
  const { address, isConnected } = useAccount();
  const { disconnect } = useDisconnect();
  const { data: balance } = useBalance({
    address,
  });

  if (!isConnected || !address) {
    return (
      <Card 
        className={cn(
          "p-4 flex flex-col items-center justify-center text-center",
          className
        )}
      >
        <AlertCircle className="h-8 w-8 text-yellow-500 mb-2" />
        <h3 className="text-h2 font-semibold text-text-primary dark:text-text-primary-dark mb-1">Wallet Not Connected</h3>
        <p className="text-body text-text-secondary dark:text-text-secondary-dark mb-4">
          Connect your wallet to access all features
        </p>
      </Card>
    );
  }

  // Format address for display
  const displayAddress = `${address.slice(0, 6)}...${address.slice(-4)}`;
  
  // Format balance for display
  const displayBalance = balance 
    ? `${parseFloat(balance.formatted).toFixed(4)} ${balance.symbol}`
    : 'Loading...';

  if (compact) {
    return (
      <div className={cn("flex items-center space-x-2", className)}>
        <Wallet className="h-4 w-4 text-primary-500" />
        <span className="text-caption font-medium text-text-primary dark:text-text-primary-dark">
          {displayAddress}
        </span>
      </div>
    );
  }

  return (
    <Card 
      className={cn(
        "p-4 space-y-4",
        className
      )}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Wallet className="h-5 w-5 text-primary-500" />
          <h3 className="text-body font-semibold text-text-primary dark:text-text-primary-dark">Connected Wallet</h3>
        </div>
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={() => disconnect()}
          aria-label="Disconnect wallet"
        >
          <LogOut className="h-4 w-4 mr-1" />
          Disconnect
        </Button>
      </div>
      
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-caption text-text-secondary dark:text-text-secondary-dark">Address</span>
          <div className="flex items-center space-x-1">
            <span className="text-caption font-medium text-text-primary dark:text-text-primary-dark">{displayAddress}</span>
            <a 
              href={`https://etherscan.io/address/${address}`} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-primary-500 hover:text-primary-600"
              aria-label="View on Etherscan"
            >
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-caption text-text-secondary dark:text-text-secondary-dark">Balance</span>
          <span className="text-caption font-medium text-text-primary dark:text-text-primary-dark">{displayBalance}</span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-caption text-text-secondary dark:text-text-secondary-dark">Network</span>
          <span className="text-caption font-medium text-text-primary dark:text-text-primary-dark">Ethereum Mainnet</span>
        </div>
      </div>
    </Card>
  );
};

export default WalletStatus;

