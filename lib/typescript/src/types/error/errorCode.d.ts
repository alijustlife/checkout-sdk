export declare enum ErrorCode {
    /**
     * The CheckoutComponentConfiguration is invalid, please check the error message for more details.
     */
    ConfigurationInvalid = "Configuration Invalid",
    /**
     * The payment attempt for the payment method specified in CheckoutErrorDetails.type failed due to an unexpected failure.
     */
    PaymentMethodAttemptFailed = "Payment Method Attempt Failed",
    /**
     * The payment request failed due to an unexpected error or network issue.
     */
    PaymentSessionFailed = "Payment Session Failed",
    /**
     * The payment session request failed due to an unexpected error or network issue.
     */
    PaymentRequestFailed = "Payment Request Failed",
    /**
     * The 3DS authentication challenge failed or was cancelled for a card payment.
     */
    CardAuthenticationFailed = "Card Authentication Failed",
    /**
     * The component is not supported. If you are providing `enabled_payment_methods`
     * or `disabled_payment_methods` options when creating the payment session, ensure
     * the payment method is included.
     */
    ComponentNotSupported = "Component Not Supported",
    /**
     * The pay payment request is declined, please check the error details for the reason.
     */
    PaymentRequestDeclined = "Payment Request Declined",
    /**
     * Use 'isAvailable' method to ensure that you can use component
     */
    ComponentIsAvailableNotChecked = "Component Is Available Not Checked",
    /**
     * onTokenized() callback must be provided before calling the tokenize() function.
     */
    CallbackNotProvided = "Callback Not Provided",
    /**
     * A method is not supported for this component.
     * For instance, Google Pay does not support tokenize().
     */
    MethodNotSupported = "Method Not Supported",
    /**
     * Selected component's inputs are invalid.
     */
    ComponentInvalid = "Component Invalid"
}
//# sourceMappingURL=errorCode.d.ts.map