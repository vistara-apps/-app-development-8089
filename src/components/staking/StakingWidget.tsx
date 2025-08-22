import React, { useState } from 'react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Input from '../ui/Input';
import { usePaymentContext } from '../../hooks/usePaymentContext';
import { Coins, TrendingUp, Shield } from 'lucide-react';
import { cn } from '../../utils/cn';
import LoadingSpinner from '../ui/LoadingSpinner';

interface StakingWidgetProps {
  variant?: 'compact' | 'detailed';
}

const StakingWidget: React.FC<StakingWidgetProps> = ({ variant = 'detailed' }) => {
  const [stakeAmount, setStakeAmount] = useState('');
  const [error, setError] = useState<string | null>(null);
  const { createSession, isLoading } = usePaymentContext();

  const validateAmount = (amount: string): boolean => {
    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      setError('Please enter a valid amount');
      return false;
    }
    
    if (numAmount < 100) {
      setError('Minimum stake amount is 100 PUMP');
      return false;
    }
    
    if (numAmount > 1250) {
      setError('Amount exceeds your balance');
      return false;
    }
    
    setError(null);
    return true;
  };

  const handleStake = async () => {
    if (!validateAmount(stakeAmount)) return;
    
    const success = await createSession(`$${stakeAmount}`);
    if (success) {
      setStakeAmount('');
    }
  };

  if (variant === 'compact') {
    return (
      <Card className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Coins className="h-5 w-5 text-primary-500" />
            <span className="text-body font-medium">Stake PUMP</span>
          </div>
          <Button size="sm" onClick={handleStake} disabled={isLoading}>
            {isLoading ? <LoadingSpinner size="sm" /> : 'Stake'}
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-4 sm:p-6">
      <div className="space-y-6">
        <div className="text-center">
          <Coins className="h-12 w-12 text-primary-500 mx-auto mb-4" />
          <h3 className="text-h2 font-semibold text-text-primary">Stake PUMP Tokens</h3>
          <p className="text-body text-text-secondary max-w-md mx-auto">
            Secure guaranteed presale allocation and unlock exclusive discounts
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-primary-50 rounded-lg transition-transform hover:scale-105">
            <Shield className="h-8 w-8 text-primary-500 mx-auto mb-2" />
            <h4 className="font-semibold text-text-primary">Guaranteed Access</h4>
            <p className="text-caption text-text-secondary">No more lottery systems</p>
          </div>
          <div className="text-center p-4 bg-accent-50 rounded-lg transition-transform hover:scale-105">
            <TrendingUp className="h-8 w-8 text-accent-500 mx-auto mb-2" />
            <h4 className="font-semibold text-text-primary">Exclusive Discounts</h4>
            <p className="text-caption text-text-secondary">Up to 20% off presale prices</p>
          </div>
          <div className="text-center p-4 bg-secondary-50 rounded-lg transition-transform hover:scale-105 sm:col-span-2 md:col-span-1">
            <Coins className="h-8 w-8 text-secondary-500 mx-auto mb-2" />
            <h4 className="font-semibold text-text-primary">Tier Benefits</h4>
            <p className="text-caption text-text-secondary">Higher stakes, better rewards</p>
          </div>
        </div>

        <div className="space-y-4 max-w-md mx-auto">
          <Input
            label="PUMP Amount to Stake"
            type="number"
            placeholder="0.00"
            value={stakeAmount}
            onChange={(e) => {
              setStakeAmount(e.target.value);
              if (error) validateAmount(e.target.value);
            }}
            error={error || undefined}
            aria-label="Enter amount of PUMP tokens to stake"
            disabled={isLoading}
          />
          
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-caption text-text-secondary space-y-1 sm:space-y-0">
            <span>Current Balance: 1,250 PUMP</span>
            <span>Minimum Stake: 100 PUMP</span>
          </div>

          <Button
            onClick={handleStake}
            disabled={isLoading || !stakeAmount}
            className={cn("w-full transition-all", isLoading && "opacity-80")}
            size="lg"
          >
            {isLoading ? (
              <span className="flex items-center justify-center">
                <LoadingSpinner size="sm" className="mr-2" />
                Processing...
              </span>
            ) : (
              'Stake PUMP Tokens'
            )}
          </Button>
        </div>

        <div className="bg-gray-50 rounded-lg p-4 max-w-md mx-auto">
          <h4 className="font-semibold text-text-primary mb-2">Staking Tiers</h4>
          <div className="space-y-2 text-caption">
            <div className="flex justify-between">
              <span>Bronze (100-499 PUMP)</span>
              <span className="text-accent-500 font-medium">5% discount</span>
            </div>
            <div className="flex justify-between">
              <span>Silver (500-999 PUMP)</span>
              <span className="text-accent-500 font-medium">10% discount</span>
            </div>
            <div className="flex justify-between">
              <span>Gold (1000+ PUMP)</span>
              <span className="text-accent-500 font-medium">20% discount</span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default StakingWidget;
