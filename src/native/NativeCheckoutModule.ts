import type { TurboModule } from 'react-native';
import { TurboModuleRegistry } from 'react-native';

export type InitializeArgs = {
  environment: string;
  locale: string;
  translations: Object;
  publicKey: string;
  style: Object;
  merchantIdentifier: string;
  paymentSession: Object;
};

export interface Spec extends TurboModule {
  initialize(args: InitializeArgs): Promise<void>;
  clear(): Promise<void>;
}

export default TurboModuleRegistry.getEnforcing<Spec>('CheckoutModule');
