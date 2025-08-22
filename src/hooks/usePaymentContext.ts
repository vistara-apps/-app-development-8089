import { useWalletClient } from "wagmi";
import { useCallback, useState } from "react";
import axios from "axios";
import { withPaymentInterceptor, decodeXPaymentResponse } from "x402-axios";
import { useSuccessNotification, useErrorNotification } from "./useNotification";

export function usePaymentContext(): {
  createSession: (amount?: string) => Promise<boolean>;
  isLoading: boolean;
} {
  const { data: walletClient, isError, isLoading: isWalletLoading } = useWalletClient();
  const [isLoading, setIsLoading] = useState(false);
  const showSuccess = useSuccessNotification();
  const showError = useErrorNotification();

  const createSession = useCallback(async (amount = "$10") => {
    setIsLoading(true);
    
    try {
      if (!walletClient || !walletClient.account) {
        showError("Wallet Error", "Please connect your wallet to continue");
        return false;
      }
      
      if (isError) {
        showError("Connection Error", "Wallet connection failed");
        return false;
      }
      
      if (isWalletLoading) {
        showError("Loading", "Wallet is still loading, please try again");
        return false;
      }
      
      const baseClient = axios.create({
        baseURL: "https://payments.vistara.dev",
        headers: {
          "Content-Type": "application/json",
        },
      });
      
      const apiClient = withPaymentInterceptor(baseClient, walletClient);
      const response = await apiClient.post("/api/payment", { amount });
      const paymentResponse = response.config.headers["X-PAYMENT"];
      
      if (!paymentResponse) {
        showError("Payment Error", "Payment response is missing");
        return false;
      }
      
      const decoded = decodeXPaymentResponse(paymentResponse);
      console.log(`decoded payment response: ${JSON.stringify(decoded)}`);
      
      showSuccess("Payment Successful", `Your transaction of ${amount} has been processed`);
      return true;
    } catch (error) {
      console.error("Payment error:", error);
      showError(
        "Payment Failed", 
        error instanceof Error ? error.message : "An unknown error occurred"
      );
      return false;
    } finally {
      setIsLoading(false);
    }
  }, [walletClient, isError, isWalletLoading, showSuccess, showError]);

  return { createSession, isLoading };
}
