import type { ViewStyle } from 'react-native';
export type CardConfig = {
    showPayButton?: boolean;
    paymentButtonAction?: 'tokenize' | 'payment';
};
export type CardProps = {
    /**
     * Standard React Native View styles
     */
    style?: ViewStyle | ViewStyle[];
    /**
     * Configuration options for Card component
     */
    config?: CardConfig;
};
/**
 * Imperative methods available when providing `ref` to Card
 */
export type CardRef = {
    submit: () => void;
    tokenize: () => void;
};
//# sourceMappingURL=card.d.ts.map