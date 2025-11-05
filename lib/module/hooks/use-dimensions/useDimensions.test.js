"use strict";

import { renderHook, act } from '@testing-library/react-hooks';
import { useDimensions } from "./useDimensions.js";
describe('useDimensions', () => {
  test('SHOULD return initial dimensions', () => {
    const {
      result
    } = renderHook(() => useDimensions());
    expect(result.current.dimensions).toEqual({
      width: '100%',
      height: 150
    });
  });
  test('SHOULD update height when onDimensionsChanged is called', () => {
    const {
      result
    } = renderHook(() => useDimensions());
    const newHeight = 500;
    const mockEvent = {
      nativeEvent: {
        height: newHeight,
        width: 100
      }
    };
    act(() => {
      result.current.onDimensionsChanged(mockEvent);
    });
    expect(result.current.dimensions.height).toBe(newHeight);
    expect(result.current.dimensions.width).toBe('100%');
  });
  test('SHOULD not recreate onDimensionsChanged function on re-renders', () => {
    const {
      result,
      rerender
    } = renderHook(() => useDimensions());
    const firstInstance = result.current.onDimensionsChanged;
    rerender();
    const secondInstance = result.current.onDimensionsChanged;
    expect(firstInstance).toBe(secondInstance);
  });
});