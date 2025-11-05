import { type ViewProps } from 'react-native';
import type { InternalGooglePayConfig } from './GooglePayNativeComponent';
import type { DimensionsChangeEvent } from '../types/internal';
interface GooglePayProps extends ViewProps {
    config: InternalGooglePayConfig;
    onDimensionsChanged?: (event: DimensionsChangeEvent) => void;
}
declare const _default: import("react-native").HostComponent<GooglePayProps>;
export default _default;
//# sourceMappingURL=GooglePayPaper.d.ts.map