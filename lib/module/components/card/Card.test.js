"use strict";

import React, { createRef } from 'react';
import { render } from '@testing-library/react-native';
import { Card } from "./Card.js";
import { jsx as _jsx } from "react/jsx-runtime";
// Mock the architecture detection
jest.mock('../../core/arch', () => ({
  isNewArchEnabled: jest.fn().mockReturnValue(false)
}));

// Mock native components with simple implementations
jest.mock('../../native/CardNativeComponent', () => ({
  __esModule: true,
  default: 'Card',
  Commands: {
    submit: jest.fn(),
    tokenize: jest.fn()
  }
}));
jest.mock('../../native/CardPaper', () => ({
  __esModule: true,
  default: 'CardPaper'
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
describe('Card Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });
  describe('Rendering', () => {
    it('SHOULD render', () => {
      const {
        toJSON
      } = render(/*#__PURE__*/_jsx(Card, {}));
      expect(toJSON()).toBeTruthy();
    });
    it('SHOULD render with custom config', () => {
      const config = {
        showPayButton: false,
        paymentButtonAction: 'tokenize'
      };
      const {
        toJSON
      } = render(/*#__PURE__*/_jsx(Card, {
        config: config
      }));
      expect(toJSON()).toBeTruthy();
    });
    it('SHOULD render with custom style', () => {
      const style = {
        backgroundColor: 'blue',
        margin: 5
      };
      const {
        toJSON
      } = render(/*#__PURE__*/_jsx(Card, {
        style: style
      }));
      expect(toJSON()).toBeTruthy();
    });
  });
  describe('Ref API', () => {
    it('SHOULD expose submit and tokenize methods via ref', () => {
      const cardRef = /*#__PURE__*/createRef();
      render(/*#__PURE__*/_jsx(Card, {
        ref: cardRef
      }));
      expect(cardRef.current).toBeTruthy();
      expect(typeof cardRef.current?.submit).toBe('function');
      expect(typeof cardRef.current?.tokenize).toBe('function');
    });
    it('SHOULD call methods without throwing errors', () => {
      const cardRef = /*#__PURE__*/createRef();
      render(/*#__PURE__*/_jsx(Card, {
        ref: cardRef
      }));
      expect(() => {
        cardRef.current?.submit();
        cardRef.current?.tokenize();
      }).not.toThrow();
    });
  });
  describe('Configuration', () => {
    it('SHOULD use default config when no config provided', () => {
      const {
        toJSON
      } = render(/*#__PURE__*/_jsx(Card, {}));
      expect(toJSON()).toBeTruthy();
    });
    it('SHOULD handle different paymentButtonAction values', () => {
      const tokenizeConfig = {
        paymentButtonAction: 'tokenize'
      };
      const paymentConfig = {
        paymentButtonAction: 'payment'
      };
      const {
        rerender
      } = render(/*#__PURE__*/_jsx(Card, {
        config: tokenizeConfig
      }));
      expect(() => rerender(/*#__PURE__*/_jsx(Card, {
        config: paymentConfig
      }))).not.toThrow();
    });
  });
  describe('Props', () => {
    it('SHOULD handle style prop', () => {
      const style = {
        width: 350,
        height: 250
      };
      const {
        toJSON
      } = render(/*#__PURE__*/_jsx(Card, {
        style: style
      }));
      expect(toJSON()).toBeTruthy();
    });
    it('SHOULD handle showPayButton config', () => {
      const config = {
        showPayButton: false
      };
      const {
        toJSON
      } = render(/*#__PURE__*/_jsx(Card, {
        config: config
      }));
      expect(toJSON()).toBeTruthy();
    });
  });
  describe('Integration', () => {
    it('SHOULD work with both submit and tokenize calls', () => {
      const cardRef = /*#__PURE__*/createRef();
      render(/*#__PURE__*/_jsx(Card, {
        ref: cardRef
      }));

      // Call both methods in sequence
      expect(() => {
        cardRef.current?.submit();
        cardRef.current?.tokenize();
      }).not.toThrow();
    });
    it('SHOULD maintain ref across rerenders', () => {
      const cardRef = /*#__PURE__*/createRef();
      const {
        rerender
      } = render(/*#__PURE__*/_jsx(Card, {
        ref: cardRef
      }));
      expect(cardRef.current).toBeTruthy();
      rerender(/*#__PURE__*/_jsx(Card, {
        ref: cardRef,
        config: {
          showPayButton: false
        }
      }));

      // Ref SHOULD still be available after rerender
      expect(cardRef.current).toBeTruthy();
      expect(typeof cardRef.current?.submit).toBe('function');
      expect(typeof cardRef.current?.tokenize).toBe('function');
    });
  });
});