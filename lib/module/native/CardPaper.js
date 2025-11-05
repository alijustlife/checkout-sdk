"use strict";

import React from 'react';
import { forwardRef, useImperativeHandle, useRef } from 'react';
import { requireNativeComponent, NativeModules, findNodeHandle } from 'react-native';
import { jsx as _jsx } from "react/jsx-runtime";
const CardPaperNative = requireNativeComponent('CardPaper');
const CardPaper = /*#__PURE__*/forwardRef((props, ref) => {
  const nativeRef = useRef(null);
  useImperativeHandle(ref, () => ({
    submit: () => {
      const reactTag = findNodeHandle(nativeRef.current);
      if (reactTag && NativeModules.CardPaper) {
        NativeModules.CardPaper.submit(reactTag);
      }
    },
    tokenize: () => {
      const reactTag = findNodeHandle(nativeRef.current);
      if (reactTag && NativeModules.CardPaper) {
        NativeModules.CardPaper.tokenize(reactTag);
      }
    }
  }));
  return /*#__PURE__*/_jsx(CardPaperNative, {
    ...props,
    ref: nativeRef
  });
});
export default CardPaper;