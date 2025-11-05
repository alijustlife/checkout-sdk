import type { Error } from './error/error';
import type { TokenizationResult } from './misc/token';
/**
 * Event callbacks for component lifecycle
 */
export type ComponentCallbacks = {
    /**
     * Called when payment method is ready
     */
    onReady?: (paymentMethod: string) => void;
    /**
     * Triggered when the payment method is changed and any new updates
     */
    onChange?: (paymentMethod: string, isValid: boolean) => void;
    /**
     * Triggered when the payment method is submitted
     */
    onSubmit?: (paymentMethod: string) => void;
   /**
 * Triggered when the payment session is submitted.
 */
handleSubmit?: (
    sessionData: string
  ) => Promise<{
    id: string;
    status: string;
    type: string;
    declineReason?: {
      code?: string;
      message?: string;
    };
  }>;
    /**
     * Triggered when an item can be tokenized, providing the token details
     */
    onTokenized?: (tokenizationResult: TokenizationResult) => void;
    /**
     * Triggered when the payment is successful
     */
    onSuccess?: (paymentMethod: string, paymentID: string) => void;
    /**
     * Triggered when an error occurs during payment
     */
    onError?: (error: Error) => void;
};
//# sourceMappingURL=callbacks.d.ts.map