import type { InitializeArgs } from './NativeCheckoutModule';
export type CheckoutModuleType = {
    initialize(args: InitializeArgs): Promise<void>;
    clear(): Promise<void>;
    submit(): Promise<void>;
    tokenize(): Promise<void>;
};
//# sourceMappingURL=CheckoutModule.d.ts.map