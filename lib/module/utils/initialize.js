"use strict";

export const getPaymentSession = params => {
  const paymentSession = params?.paymentSession;
  const isPaymentSessionPresent = typeof paymentSession !== 'undefined';
  const isPaymentSessionValid = !!paymentSession?.id && !!paymentSession?.payment_session_secret;
  if (isPaymentSessionPresent && isPaymentSessionValid) {
    return {
      paymentSessionId: paymentSession.id,
      paymentSessionSecret: paymentSession.payment_session_secret
    };
  } else if (!isPaymentSessionPresent) {
    return {
      paymentSessionId: '',
      paymentSessionSecret: ''
    };
  }
  return null;
};