import codegenNativeComponent from 'react-native/Libraries/Utilities/codegenNativeComponent';
import type { ViewProps, HostComponent } from 'react-native';
import type {
  DirectEventHandler,
  Double,
} from 'react-native/Libraries/Types/CodegenTypes';

export interface InternalApplePayConfig {}

interface NativeComponentDimensions {
  width: Double;
  height: Double;
}

interface NativeProps extends ViewProps {
  config: InternalApplePayConfig;
  onDimensionsChanged: DirectEventHandler<NativeComponentDimensions> | null;
}

export default codegenNativeComponent<NativeProps>(
  'ApplePay'
) as HostComponent<NativeProps>;
