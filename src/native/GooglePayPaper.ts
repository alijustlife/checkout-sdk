import { requireNativeComponent, type ViewProps } from 'react-native';
import type { InternalGooglePayConfig } from './GooglePayNativeComponent';
import type { DimensionsChangeEvent } from '../types/internal';

interface GooglePayProps extends ViewProps {
  config: InternalGooglePayConfig;
  onDimensionsChanged?: (event: DimensionsChangeEvent) => void;
}

export default requireNativeComponent<GooglePayProps>('GooglePayPaper');
