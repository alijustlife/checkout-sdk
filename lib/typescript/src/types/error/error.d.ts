import type { ErrorCode } from './errorCode';
import type { ErrorDetails } from './errorDetails';
import type { ErrorType } from './errorType';
export type Error = {
    /**
     * The type of the error, indicating its category or source.
     */
    type?: ErrorType;
    /**
     * A specific code associated with the error for identification and debugging.
     */
    errorCode?: ErrorCode;
    /**
     * Additional details about the error, providing more context.
     */
    details?: ErrorDetails;
    /**
     * Error message with specific error details
     */
    message: string;
};
//# sourceMappingURL=error.d.ts.map