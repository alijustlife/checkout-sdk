import { requireNativeComponent, type ViewProps } from 'react-native';

import type { InternalApplePayConfig } from './ApplePayNativeComponent';
import type { DimensionsChangeEvent } from '../types/internal';

interface CardProps extends ViewProps {
  config: InternalApplePayConfig;
  onDimensionsChanged?: (event: DimensionsChangeEvent) => void;
}

export default requireNativeComponent<CardProps>('ApplePayPaper');
