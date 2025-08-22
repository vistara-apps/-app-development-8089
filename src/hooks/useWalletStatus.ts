import { useAccount, useBalance, useDisconnect, useEnsName } from 'wagmi';
import { useErrorNotification } from './useNotification';

export function useWalletStatus() {
  const { address, isConnected, isConnecting, isDisconnected } = useAccount();
  const { disconnect } = useDisconnect();
  const { data: balance, isLoading: isBalanceLoading } = useBalance({
    address,
  });
  const { data: ensName } = useEnsName({ address });
  const showError = useErrorNotification();

  // Format address for display
  const displayAddress = address 
    ? `${address.slice(0, 6)}...${address.slice(-4)}`
    : '';
  
  // Format balance for display
  const displayBalance = balance 
    ? `${parseFloat(balance.formatted).toFixed(4)} ${balance.symbol}`
    : 'Loading...';

  // Handle disconnect with error notification if it fails
  const handleDisconnect = async () => {
    try {
      await disconnect();
    } catch (error) {
      showError(
        'Disconnect Failed', 
        error instanceof Error ? error.message : 'Failed to disconnect wallet'
      );
    }
  };

  return {
    address,
    displayAddress,
    ensName,
    balance,
    displayBalance,
    isConnected,
    isConnecting,
    isDisconnected,
    isBalanceLoading,
    disconnect: handleDisconnect,
  };
}

