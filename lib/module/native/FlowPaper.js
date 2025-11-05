"use strict";

import React from 'react';
import { forwardRef, useImperativeHandle, useRef } from 'react';
import { requireNativeComponent, NativeModules, findNodeHandle } from 'react-native';
import { jsx as _jsx } from "react/jsx-runtime";
const FlowPaperNative = requireNativeComponent('FlowPaper');
const FlowPaper = /*#__PURE__*/forwardRef((props, ref) => {
  const nativeRef = useRef(null);
  useImperativeHandle(ref, () => ({
    submit: () => {
      const reactTag = findNodeHandle(nativeRef.current);
      if (reactTag && NativeModules.FlowPaper) {
        NativeModules.FlowPaper.submit(reactTag);
      }
    },
    tokenize: () => {
      const reactTag = findNodeHandle(nativeRef.current);
      if (reactTag && NativeModules.FlowPaper) {
        NativeModules.FlowPaper.tokenize(reactTag);
      }
    }
  }));
  return /*#__PURE__*/_jsx(FlowPaperNative, {
    ...props,
    ref: nativeRef
  });
});
export default FlowPaper;