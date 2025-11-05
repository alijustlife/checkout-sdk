import type { DimensionsChangeEvent, NativeComponentDimensions } from '../../types/internal';
import type { NativeSyntheticEvent } from 'react-native';
export declare const useDimensions: (initialHeight?: number) => {
    dimensions: NativeComponentDimensions;
    onDimensionsChanged: (event: DimensionsChangeEvent | NativeSyntheticEvent<NativeComponentDimensions>) => void;
};
//# sourceMappingURL=useDimensions.d.ts.map