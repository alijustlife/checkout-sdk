import type { ViewProps, HostComponent } from 'react-native';
import type { DirectEventHandler, Double } from 'react-native/Libraries/Types/CodegenTypes';
export interface InternalGooglePayConfig {
}
interface NativeComponentDimensions {
    width: Double;
    height: Double;
}
interface NativeProps extends ViewProps {
    config: InternalGooglePayConfig;
    onDimensionsChanged: DirectEventHandler<NativeComponentDimensions> | null;
}
declare const _default: HostComponent<NativeProps>;
export default _default;
//# sourceMappingURL=GooglePayNativeComponent.d.ts.map