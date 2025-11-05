"use strict";

import { useEffect } from 'react';
import { CheckoutEventEmitter } from "../../core/index.js";
import { Events } from "../../types/events.js";
export const useEvents = ({
  onChange,
  onError,
  onReady,
  onSubmit,
  handleSubmit,
  onSuccess,
  onTokenized
}) => {
  useEffect(() => {
    if (onChange) {
      CheckoutEventEmitter.addListener(Events.onChange, data => {
        const {
          paymentMethod,
          isValid
        } = data;
        onChange(paymentMethod, isValid);
      });
    }
    if (onError) {
      CheckoutEventEmitter.addListener(Events.onError, data => {
        onError(data);
      });
    }
    if (onReady) {
      CheckoutEventEmitter.addListener(Events.onReady, data => {
        const {
          paymentMethod
        } = data;
        onReady(paymentMethod);
      });
    }
    if (handleSubmit) {
      CheckoutEventEmitter.addListener(Events.handleSubmit, async data => {
        try {
          const { sessionData } = data;
          // call the JS-provided handleSubmit
          const result = await handleSubmit(sessionData);

          // send success result back to iOS
          CheckoutEventEmitter.resolveHandleSubmit(result);
        } catch (error) {
          // send error result back to iOS
          CheckoutEventEmitter.rejectHandleSubmit();
        }
      });
    }
    if (onSubmit) {
      CheckoutEventEmitter.addListener(Events.onSubmit, data => {
        const {
          paymentMethod
        } = data;
        onSubmit(paymentMethod);
      });
    }
    if (onSuccess) {
      CheckoutEventEmitter.addListener(Events.onSuccess, data => {
        const {
          paymentMethod,
          paymentID
        } = data;
        onSuccess(paymentMethod, paymentID);
      });
    }
    if (onTokenized) {
      CheckoutEventEmitter.addListener(Events.onTokenized, data => {
        const {
          tokenizationResult
        } = data;
        onTokenized(tokenizationResult);
      });
    }
    return () => {
      if (onChange) {
        CheckoutEventEmitter.removeAllListeners(Events.onChange);
      }
      if (onError) {
        CheckoutEventEmitter.removeAllListeners(Events.onError);
      }
      if (onReady) {
        CheckoutEventEmitter.removeAllListeners(Events.onReady);
      }
      if (onSubmit) {
        CheckoutEventEmitter.removeAllListeners(Events.onSubmit);
      }
      if (onSuccess) {
        CheckoutEventEmitter.removeAllListeners(Events.onSuccess);
      }
      if (onTokenized) {
        CheckoutEventEmitter.removeAllListeners(Events.onTokenized);
      }
      if (handleSubmit) {
        CheckoutEventEmitter.removeAllListeners(Events.handleSubmit);
      }
    };
  }, [onChange, onError, onReady, onSubmit, onSuccess, onTokenized,handleSubmit]);
};