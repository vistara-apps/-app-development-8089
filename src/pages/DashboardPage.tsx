import React from 'react';
import Card from '../components/ui/Card';
import { Coins, TrendingUp, Zap, DollarSign } from 'lucide-react';
import WalletStatus from '../components/wallet/WalletStatus';
import { useWalletStatus } from '../hooks/useWalletStatus';

const DashboardPage: React.FC = () => {
  const { isConnected } = useWalletStatus();

  return (
    <div className="container py-8 space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-display font-bold text-text-primary dark:text-text-primary-dark">Your Dashboard</h1>
        <p className="text-body-lg text-text-secondary dark:text-text-secondary-dark max-w-2xl mx-auto">
          Track your investments, staking rewards, and presale allocations
        </p>
      </div>

      {/* Wallet Status */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3">
          {/* Stats Overview */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <Card className="p-6 text-center">
              <Coins className="h-8 w-8 text-primary-500 mx-auto mb-3" />
              <div className="text-h2 font-bold text-text-primary dark:text-text-primary-dark mb-1">1,250 PUMP</div>
              <div className="text-body text-text-secondary dark:text-text-secondary-dark">Current Stake</div>
            </Card>
            
            <Card className="p-6 text-center">
              <TrendingUp className="h-8 w-8 text-secondary-500 mx-auto mb-3" />
              <div className="text-h2 font-bold text-text-primary dark:text-text-primary-dark mb-1">Gold Tier</div>
              <div className="text-body text-text-secondary dark:text-text-secondary-dark">Staking Level</div>
            </Card>
            
            <Card className="p-6 text-center">
              <Zap className="h-8 w-8 text-accent-500 mx-auto mb-3" />
              <div className="text-h2 font-bold text-text-primary dark:text-text-primary-dark mb-1">3</div>
              <div className="text-body text-text-secondary dark:text-text-secondary-dark">Active Automations</div>
            </Card>
            
            <Card className="p-6 text-center">
              <DollarSign className="h-8 w-8 text-green-500 mx-auto mb-3" />
              <div className="text-h2 font-bold text-text-primary dark:text-text-primary-dark mb-1">$15,000</div>
              <div className="text-body text-text-secondary dark:text-text-secondary-dark">Total Invested</div>
            </Card>
          </div>

          {/* Recent Activity */}
          <div className="space-y-4">
            <h2 className="text-h1 font-semibold text-text-primary dark:text-text-primary-dark">Recent Activity</h2>
            
            <Card className="p-4 sm:p-6">
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                  <div>
                    <h3 className="text-h2 font-semibold text-text-primary dark:text-text-primary-dark">DeFiMax Protocol Presale</h3>
                    <p className="text-body text-text-secondary dark:text-text-secondary-dark">Successfully allocated $5,000</p>
                  </div>
                  <div className="text-left sm:text-right">
                    <div className="text-caption text-text-secondary dark:text-text-secondary-dark">2 days ago</div>
                    <div className="text-caption font-medium text-green-500">Completed</div>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                  <div>
                    <h3 className="text-h2 font-semibold text-text-primary dark:text-text-primary-dark">Staking Reward</h3>
                    <p className="text-body text-text-secondary dark:text-text-secondary-dark">Received 50 PUMP tokens</p>
                  </div>
                  <div className="text-left sm:text-right">
                    <div className="text-caption text-text-secondary dark:text-text-secondary-dark">5 days ago</div>
                    <div className="text-caption font-medium text-green-500">Received</div>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                  <div>
                    <h3 className="text-h2 font-semibold text-text-primary dark:text-text-primary-dark">MetaVerse Finance Presale</h3>
                    <p className="text-body text-text-secondary dark:text-text-secondary-dark">Automation configured for $10,000</p>
                  </div>
                  <div className="text-left sm:text-right">
                    <div className="text-caption text-text-secondary dark:text-text-secondary-dark">1 week ago</div>
                    <div className="text-caption font-medium text-yellow-500">Pending</div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
        
        {/* Wallet Status */}
        <div className="lg:col-span-1">
          <WalletStatus />
        </div>
      </div>

      {/* Upcoming Presales */}
      <div className="space-y-4">
        <h2 className="text-h1 font-semibold text-text-primary dark:text-text-primary-dark">Your Upcoming Presales</h2>
        
        <Card className="p-4 sm:p-6">
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
              <div>
                <h3 className="text-h2 font-semibold text-text-primary dark:text-text-primary-dark">MetaVerse Finance</h3>
                <p className="text-body text-text-secondary dark:text-text-secondary-dark">Guaranteed allocation: $10,000</p>
                <p className="text-caption text-accent-500">20% discount applied</p>
              </div>
              <div className="text-left sm:text-right">
                <div className="text-caption text-text-secondary dark:text-text-secondary-dark">Starts in 3 days</div>
                <div className="text-caption font-medium text-primary-500">Auto-deployment ready</div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
              <div>
                <h3 className="text-h2 font-semibold text-text-primary dark:text-text-primary-dark">TokenSwap Protocol</h3>
                <p className="text-body text-text-secondary dark:text-text-secondary-dark">Guaranteed allocation: $5,000</p>
                <p className="text-caption text-accent-500">10% discount applied</p>
              </div>
              <div className="text-left sm:text-right">
                <div className="text-caption text-text-secondary dark:text-text-secondary-dark">Starts in 1 week</div>
                <div className="text-caption font-medium text-blue-500">Manual participation</div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default DashboardPage;

