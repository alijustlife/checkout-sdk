"use strict";

import React from 'react';
import { useEvents } from "../../hooks/use-events/useEvents.js";
import { useInitialize } from "../../hooks/use-initialize/useInitialize.js";
import { Fragment as _Fragment, jsx as _jsx } from "react/jsx-runtime";
export const CheckoutProvider = ({
  children,
  config,
  paymentSession,
  ...callbacks
}) => {
  useEvents(callbacks);
  useInitialize({
    config,
    paymentSession
  });
  return /*#__PURE__*/_jsx(_Fragment, {
    children: children
  });
};