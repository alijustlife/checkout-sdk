import type { ViewStyle } from 'react-native';
export type FlowConfig = {
    showPayButton?: boolean;
    paymentButtonAction?: 'tokenize' | 'payment';
};
export type FlowProps = {
    /**
     * Standard React Native View styles
     */
    style?: ViewStyle | ViewStyle[];
    /**
     * Configuration options for Flow component
     */
    config?: FlowConfig;
};
/**
 * Imperative methods available when providing `ref` to Flow
 */
export type FlowRef = {
    submit: () => void;
    tokenize: () => void;
};
//# sourceMappingURL=flow.d.ts.map