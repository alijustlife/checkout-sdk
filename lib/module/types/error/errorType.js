"use strict";

export let ErrorType = /*#__PURE__*/function (ErrorType) {
  /**
   * An error caused by incorrect integration or misuse of the API.
   */
  ErrorType["Integration"] = "integration_error";
  /**
   * An error related to network or API request failures.
   */
  ErrorType["Request"] = "request_error";
  /**
   * An error related to payment method validation or processing.
   */
  ErrorType["PaymentMethod"] = "payment_method_error";
  /**
   * An error occurring during the submission of a payment or related operation.
   */
  ErrorType["Submit"] = "submit_error";
  return ErrorType;
}({});