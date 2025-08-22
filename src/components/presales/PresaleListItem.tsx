import React from 'react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import { Calendar, DollarSign, Users, Clock, ChevronRight } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '../../utils/cn';

interface Presale {
  id: string;
  tokenName: string;
  tokenSymbol: string;
  raiseAmount: string;
  startDate: Date;
  endDate: Date;
  allocationLimit: string;
  discountTier: number;
  status: 'active' | 'upcoming' | 'completed';
}

interface PresaleListItemProps {
  presale: Presale;
  variant?: 'active' | 'upcoming' | 'completed';
}

const PresaleListItem: React.FC<PresaleListItemProps> = ({ presale, variant }) => {
  const statusColors = {
    active: 'bg-green-100 text-green-800',
    upcoming: 'bg-blue-100 text-blue-800',
    completed: 'bg-gray-100 text-gray-800',
  };

  const getTimeRemaining = () => {
    const now = new Date();
    const target = presale.status === 'upcoming' ? presale.startDate : presale.endDate;
    const diff = target.getTime() - now.getTime();
    
    if (diff <= 0) return 'Ended';
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    
    return `${days}d ${hours}h`;
  };

  return (
    <Card className="p-4 sm:p-6 hover:shadow-md transition-shadow">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <h3 className="text-h2 font-semibold text-text-primary">
              {presale.tokenName} <span className="text-body">({presale.tokenSymbol})</span>
            </h3>
            <span className={cn(
              "px-2 py-1 rounded-full text-caption font-medium",
              statusColors[presale.status]
            )}>
              {presale.status.charAt(0).toUpperCase() + presale.status.slice(1)}
            </span>
          </div>
          <p className="text-body text-text-secondary">
            Revolutionary DeFi protocol with innovative staking mechanisms
          </p>
        </div>
        <div className="text-left sm:text-right bg-accent-50 sm:bg-transparent p-2 sm:p-0 rounded-md sm:rounded-none">
          <div className="text-caption text-text-secondary">Discount Available</div>
          <div className="text-h2 font-bold text-accent-500">{presale.discountTier}%</div>
        </div>
      </div>

      <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="flex items-center space-x-2 bg-gray-50 p-3 rounded-md">
          <DollarSign className="h-5 w-5 text-primary-500" />
          <div>
            <div className="text-caption text-text-secondary">Raise Amount</div>
            <div className="font-semibold text-text-primary">{presale.raiseAmount}</div>
          </div>
        </div>

        <div className="flex items-center space-x-2 bg-gray-50 p-3 rounded-md">
          <Users className="h-5 w-5 text-primary-500" />
          <div>
            <div className="text-caption text-text-secondary">Max Allocation</div>
            <div className="font-semibold text-text-primary">{presale.allocationLimit}</div>
          </div>
        </div>

        <div className="flex items-center space-x-2 bg-gray-50 p-3 rounded-md">
          <Calendar className="h-5 w-5 text-primary-500" />
          <div>
            <div className="text-caption text-text-secondary">Start Date</div>
            <div className="font-semibold text-text-primary">
              {format(presale.startDate, 'MMM dd, yyyy')}
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2 bg-gray-50 p-3 rounded-md">
          <Clock className="h-5 w-5 text-primary-500" />
          <div>
            <div className="text-caption text-text-secondary">Time Remaining</div>
            <div className="font-semibold text-text-primary">{getTimeRemaining()}</div>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex flex-col xs:flex-row xs:items-center gap-2 xs:gap-4 bg-gray-50 p-3 rounded-md sm:bg-transparent sm:p-0 sm:rounded-none">
          <div className="text-caption text-text-secondary">
            Your allocation: <span className="font-semibold text-text-primary">Guaranteed</span>
          </div>
          <div className="text-caption text-text-secondary">
            Required stake: <span className="font-semibold text-text-primary">500 PUMP</span>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {presale.status === 'active' && (
            <Button variant="primary" className="flex-1 sm:flex-auto">
              Participate Now
              <ChevronRight className="ml-1 h-4 w-4" />
            </Button>
          )}
          {presale.status === 'upcoming' && (
            <Button variant="outline" className="flex-1 sm:flex-auto">
              Set Auto-Deploy
            </Button>
          )}
          <Button variant="ghost" className="flex-1 sm:flex-auto">View Details</Button>
        </div>
      </div>
    </Card>
  );
};

export default PresaleListItem;
