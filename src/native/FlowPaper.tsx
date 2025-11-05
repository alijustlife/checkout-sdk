import React from 'react';
import { forwardRef, useImperativeHandle, useRef } from 'react';
import {
  requireNativeComponent,
  type ViewProps,
  NativeModules,
  findNodeHandle,
} from 'react-native';
import type { InternalFlowConfig } from './FlowNativeComponent';
import type { DimensionsChangeEvent } from '../types/internal';

interface FlowProps extends ViewProps {
  config: InternalFlowConfig;
  onDimensionsChanged?: (event: DimensionsChangeEvent) => void;
}

export interface FlowPaperRef {
  submit: () => void;
  tokenize: () => void;
}

const FlowPaperNative = requireNativeComponent<FlowProps>('FlowPaper');

const FlowPaper = forwardRef<FlowPaperRef, FlowProps>((props, ref) => {
  const nativeRef = useRef<React.ElementRef<typeof FlowPaperNative>>(null);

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
    },
  }));

  return <FlowPaperNative {...props} ref={nativeRef} />;
});

export default FlowPaper;
