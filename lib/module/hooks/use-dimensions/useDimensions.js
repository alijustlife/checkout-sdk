"use strict";

import { useCallback, useState } from 'react';
export const useDimensions = (initialHeight = 150) => {
  const [dimensions, setDimensions] = useState({
    width: '100%',
    height: initialHeight
  });
  const onDimensionsChanged = useCallback(event => {
    const height = event.nativeEvent.height;
    setDimensions(previous => {
      return {
        ...previous,
        height
      };
    });
  }, []);
  return {
    dimensions,
    onDimensionsChanged
  };
};