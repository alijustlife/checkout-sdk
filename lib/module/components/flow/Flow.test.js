"use strict";

import React, { createRef } from 'react';
import { render } from '@testing-library/react-native';
import { Flow } from "./Flow.js";
import { jsx as _jsx } from "react/jsx-runtime";
// Mock the architecture detection
jest.mock('../../core/arch', () => ({
  isNewArchEnabled: jest.fn().mockReturnValue(false)
}));

// Mock native components with simple implementations
jest.mock('../../native/FlowNativeComponent', () => ({
  __esModule: true,
  default: 'Flow',
  Commands: {
    submit: jest.fn(),
    tokenize: jest.fn()
  }
}));
jest.mock('../../native/FlowPaper', () => ({
  __esModule: true,
  default: 'FlowPaper'
}));

// Mock dependencies
jest.mock('../initializer/Initializer', () => ({
  __esModule: true,
  default: ({
    children
  }) => children
}));
jest.mock('../../hooks/use-dimensions/useDimensions', () => ({
  useDimensions: () => ({
    dimensions: {
      width: 300,
      height: 200
    },
    onDimensionsChanged: jest.fn()
  })
}));
describe('Flow Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });
  describe('Rendering', () => {
    it('SHOULD render without crashing', () => {
      const {
        toJSON
      } = render(/*#__PURE__*/_jsx(Flow, {}));
      expect(toJSON()).toBeTruthy();
    });
    it('SHOULD render with custom config', () => {
      const config = {
        showPayButton: false,
        paymentButtonAction: 'tokenize'
      };
      const {
        toJSON
      } = render(/*#__PURE__*/_jsx(Flow, {
        config: config
      }));
      expect(toJSON()).toBeTruthy();
    });
    it('SHOULD render with custom style', () => {
      const style = {
        backgroundColor: 'red',
        padding: 10
      };
      const {
        toJSON
      } = render(/*#__PURE__*/_jsx(Flow, {
        style: style
      }));
      expect(toJSON()).toBeTruthy();
    });
  });
  describe('Ref API', () => {
    it('SHOULD expose submit and tokenize methods via ref', () => {
      const flowRef = /*#__PURE__*/createRef();
      render(/*#__PURE__*/_jsx(Flow, {
        ref: flowRef
      }));
      expect(flowRef.current).toBeTruthy();
      expect(typeof flowRef.current?.submit).toBe('function');
      expect(typeof flowRef.current?.tokenize).toBe('function');
    });
    it('SHOULD call methods without throwing errors', () => {
      const flowRef = /*#__PURE__*/createRef();
      render(/*#__PURE__*/_jsx(Flow, {
        ref: flowRef
      }));

      // These SHOULD not throw
      expect(() => {
        flowRef.current?.submit();
        flowRef.current?.tokenize();
      }).not.toThrow();
    });
  });
  describe('Configuration', () => {
    it('SHOULD use default config when no config provided', () => {
      const {
        toJSON
      } = render(/*#__PURE__*/_jsx(Flow, {}));
      expect(toJSON()).toBeTruthy();
    });
    it('SHOULD handle config changes', () => {
      const {
        rerender
      } = render(/*#__PURE__*/_jsx(Flow, {
        config: {
          showPayButton: true
        }
      }));
      expect(() => {
        rerender(/*#__PURE__*/_jsx(Flow, {
          config: {
            showPayButton: false
          }
        }));
      }).not.toThrow();
    });
  });
  describe('Props', () => {
    it('SHOULD handle style prop', () => {
      const style = {
        width: 400,
        height: 300
      };
      const {
        toJSON
      } = render(/*#__PURE__*/_jsx(Flow, {
        style: style
      }));
      expect(toJSON()).toBeTruthy();
    });
    it('SHOULD handle all supported config options', () => {
      const config = {
        showPayButton: true,
        paymentButtonAction: 'payment'
      };
      const {
        toJSON
      } = render(/*#__PURE__*/_jsx(Flow, {
        config: config
      }));
      expect(toJSON()).toBeTruthy();
    });
  });
});