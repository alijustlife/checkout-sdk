"use strict";

import { View } from 'react-native';
import { flowStore } from "../../store/flow/flowStore.js";
import Initializer from "./Initializer.js";
import { render } from '@testing-library/react-native';
import { jsx as _jsx } from "react/jsx-runtime";
jest.mock('../../store/flow/flowStore', () => ({
  flowStore: {
    useStore: jest.fn()
  }
}));
describe('Initializer component', () => {
  const viewTestId = 'mock-view-test-id';
  beforeEach(() => {
    jest.clearAllMocks();
  });
  it('should render children when initialized = true', () => {
    flowStore.useStore.mockReturnValue(true);
    const {
      getByTestId
    } = render(/*#__PURE__*/_jsx(Initializer, {
      children: /*#__PURE__*/_jsx(View, {
        testID: viewTestId
      })
    }));
    expect(getByTestId(viewTestId)).toBeTruthy();
  });
  it('should render null when initialized = false', () => {
    flowStore.useStore.mockReturnValue(false);
    const {
      queryByText
    } = render(/*#__PURE__*/_jsx(Initializer, {
      children: /*#__PURE__*/_jsx(View, {
        testID: viewTestId
      })
    }));
    expect(queryByText(viewTestId)).toBeNull();
  });
});