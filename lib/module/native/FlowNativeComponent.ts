import codegenNativeComponent from 'react-native/Libraries/Utilities/codegenNativeComponent';
import codegenNativeCommands from 'react-native/Libraries/Utilities/codegenNativeCommands';
import type { ViewProps, HostComponent } from 'react-native';
import type {
  DirectEventHandler,
  Double,
} from 'react-native/Libraries/Types/CodegenTypes';

export interface InternalFlowConfig {
  showPayButton: boolean;
  paymentButtonAction: string;
}

interface NativeComponentDimensions {
  width: Double;
  height: Double;
}

interface NativeProps extends ViewProps {
  config: InternalFlowConfig;
  onDimensionsChanged: DirectEventHandler<NativeComponentDimensions> | null;
}

type FlowComponentType = HostComponent<NativeProps>;

interface FlowNativeCommands {
  submit: (viewRef: React.ElementRef<FlowComponentType>) => void;
  tokenize: (viewRef: React.ElementRef<FlowComponentType>) => void;
}

export const Commands: FlowNativeCommands =
  codegenNativeCommands<FlowNativeCommands>({
    supportedCommands: ['submit', 'tokenize'],
  });

export default codegenNativeComponent<NativeProps>('Flow') as FlowComponentType;
