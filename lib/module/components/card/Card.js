"use strict";

import { useMemo, forwardRef, useImperativeHandle, useRef } from 'react';
import { isNewArchEnabled } from "../../core/arch.js";
import Initializer from "../initializer/Initializer.js";
import CardFabricComponent, { Commands as CardCommands } from '../../native/CardNativeComponent';
import CardPaperComponent from "../../native/CardPaper.js";
import { useDimensions } from "../../hooks/use-dimensions/useDimensions.js";
import { jsx as _jsx } from "react/jsx-runtime";
const defaultConfig = {
  showPayButton: true,
  paymentButtonAction: 'payment'
};
export const Card = /*#__PURE__*/forwardRef(({
  config = {},
  style
}, ref) => {
  const {
    dimensions,
    onDimensionsChanged
  } = useDimensions(300);
  const fabricRef = useRef(null);
  const paperRef = useRef(null);
  const internalConfig = useMemo(() => ({
    ...defaultConfig,
    ...config
  }), [config]);
  const styles = {
    ...dimensions,
    ...style
  };
  useImperativeHandle(ref, () => ({
    submit: () => {
      if (isNewArchEnabled) {
        if (fabricRef.current) {
          CardCommands.submit(fabricRef.current);
        }
      } else {
        paperRef.current?.submit();
      }
    },
    tokenize: () => {
      if (isNewArchEnabled) {
        if (fabricRef.current) {
          CardCommands.tokenize(fabricRef.current);
        }
      } else {
        paperRef.current?.tokenize();
      }
    }
  }));
  return /*#__PURE__*/_jsx(Initializer, {
    children: isNewArchEnabled ? /*#__PURE__*/_jsx(CardFabricComponent, {
      ref: fabricRef,
      config: internalConfig,
      onDimensionsChanged: onDimensionsChanged,
      style: styles
    }) : /*#__PURE__*/_jsx(CardPaperComponent, {
      ref: paperRef,
      config: internalConfig,
      onDimensionsChanged: onDimensionsChanged,
      style: styles
    })
  });
});