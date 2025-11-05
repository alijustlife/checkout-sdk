import codegenNativeComponent from 'react-native/Libraries/Utilities/codegenNativeComponent';
import type { ViewProps, HostComponent } from 'react-native';
import type {
  DirectEventHandler,
  Double,
} from 'react-native/Libraries/Types/CodegenTypes';

export interface InternalGooglePayConfig {}

interface NativeComponentDimensions {
  width: Double;
  height: Double;
}

interface NativeProps extends ViewProps {
  config: InternalGooglePayConfig;
  onDimensionsChanged: DirectEventHandler<NativeComponentDimensions> | null;
}

export default codegenNativeComponent<NativeProps>(
  'GooglePay'
) as HostComponent<NativeProps>;
