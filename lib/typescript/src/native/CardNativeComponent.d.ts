import type { ViewProps, HostComponent } from 'react-native';
import type { DirectEventHandler, Double } from 'react-native/Libraries/Types/CodegenTypes';
export interface InternalCardConfig {
    showPayButton: boolean;
    paymentButtonAction: string;
}
interface NativeComponentDimensions {
    width: Double;
    height: Double;
}
interface NativeProps extends ViewProps {
    config: InternalCardConfig;
    onDimensionsChanged: DirectEventHandler<NativeComponentDimensions> | null;
}
type CardComponentType = HostComponent<NativeProps>;
interface CardNativeCommands {
    submit: (viewRef: React.ElementRef<CardComponentType>) => void;
    tokenize: (viewRef: React.ElementRef<CardComponentType>) => void;
}
export declare const Commands: CardNativeCommands;
declare const _default: CardComponentType;
export default _default;
//# sourceMappingURL=CardNativeComponent.d.ts.map