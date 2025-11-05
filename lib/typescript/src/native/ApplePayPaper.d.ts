import { type ViewProps } from 'react-native';
import type { InternalApplePayConfig } from './ApplePayNativeComponent';
import type { DimensionsChangeEvent } from '../types/internal';
interface CardProps extends ViewProps {
    config: InternalApplePayConfig;
    onDimensionsChanged?: (event: DimensionsChangeEvent) => void;
}
declare const _default: import("react-native").HostComponent<CardProps>;
export default _default;
//# sourceMappingURL=ApplePayPaper.d.ts.map