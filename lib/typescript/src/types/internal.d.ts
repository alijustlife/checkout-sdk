import type { NativeSyntheticEvent } from 'react-native';
export type PaymentSessionInternal = {
    paymentSessionId: string;
    paymentSessionSecret: string;
};
export type NativeComponentDimensions = {
    width: number | '100%';
    height: number | '100%';
};
export interface DimensionsChangeEventData {
    width: number;
    height: number;
}
export type DimensionsChangeEvent = NativeSyntheticEvent<DimensionsChangeEventData>;
//# sourceMappingURL=internal.d.ts.map