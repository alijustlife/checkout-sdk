"use strict";

import { useEffect } from 'react';
import { CheckoutModule } from "../../core/index.js";
import { getPaymentSession } from "../../utils/initialize.js";
import { setInitialized } from "../../store/flow/flowStore.js";
const defaultConfiguration = {
  environment: 'production',
  locale: '',
  merchantIdentifier: '',
  paymentSession: {
    paymentSessionId: '',
    paymentSessionSecret: ''
  },
  publicKey: '',
  style: {},
  translations: {}
};
export const useInitialize = ({
  config,
  paymentSession
}) => {
  useEffect(() => {
    const verifiedPaymentSession = getPaymentSession({
      paymentSession
    });
    if (!verifiedPaymentSession) {
      return;
    }
    const internalConfig = {
      ...defaultConfiguration,
      ...config
    };
    CheckoutModule.initialize({
      ...internalConfig,
      paymentSession: verifiedPaymentSession
    }).then(() => {
      setInitialized(true);
    });
    return () => {
      CheckoutModule.clear().finally(() => {
        setInitialized(false);
      });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paymentSession]);
};