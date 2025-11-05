"use strict";

import React from 'react';
import { Platform } from 'react-native';
import { isNewArchEnabled } from "../../core/arch.js";
import Initializer from "../initializer/Initializer.js";
import ApplePayFabricComponent from '../../native/ApplePayNativeComponent';
import ApplePayPaperComponent from "../../native/ApplePayPaper.js";
import { useDimensions } from "../../hooks/use-dimensions/useDimensions.js";
import { jsx as _jsx } from "react/jsx-runtime";
const defaultConfig = {};
const ApplePayComponent = isNewArchEnabled ? ApplePayFabricComponent : ApplePayPaperComponent;
export const ApplePay = ({
  style
}) => {
  const {
    dimensions,
    onDimensionsChanged
  } = useDimensions(60);
  const styles = {
    ...dimensions,
    ...style
  };
  return /*#__PURE__*/_jsx(Initializer, {
    children: Platform.OS === 'ios' && /*#__PURE__*/_jsx(ApplePayComponent, {
      config: defaultConfig,
      onDimensionsChanged: onDimensionsChanged,
      style: styles
    })
  });
};