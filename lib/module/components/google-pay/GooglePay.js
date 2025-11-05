"use strict";

import React from 'react';
import { Platform } from 'react-native';
import { isNewArchEnabled } from "../../core/arch.js";
import Initializer from "../initializer/Initializer.js";
import GooglePayFabricComponent from '../../native/GooglePayNativeComponent';
import GooglePayPaperComponent from "../../native/GooglePayPaper.js";
import { useDimensions } from "../../hooks/use-dimensions/useDimensions.js";
import { jsx as _jsx } from "react/jsx-runtime";
const defaultConfig = {};
const GooglePayComponent = isNewArchEnabled ? GooglePayFabricComponent : GooglePayPaperComponent;
export const GooglePay = ({
  style
}) => {
  const {
    dimensions,
    onDimensionsChanged
  } = useDimensions(50);
  const styles = {
    ...dimensions,
    ...style
  };
  return /*#__PURE__*/_jsx(Initializer, {
    children: Platform.OS === 'android' && /*#__PURE__*/_jsx(GooglePayComponent, {
      config: defaultConfig,
      onDimensionsChanged: onDimensionsChanged,
      style: styles
    })
  });
};