import type { ComponentType } from '../core';
export type ErrorDetails = {
    /**
     * The mobile session ID associated with the error.
     */
    mobileSessionID: string;
    /**
     * The payment session ID associated with the error.
     */
    paymentSessionID?: string;
    /**
     * The payment method name associated with the error if applicable.
     */
    type?: ComponentType;
};
//# sourceMappingURL=errorDetails.d.ts.map