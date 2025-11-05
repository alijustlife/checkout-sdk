import type { PropsWithChildren } from 'react';
import type { ComponentCallbacks, PaymentSession, Style, Translations } from '..';
import type { Environment } from '../misc/environment';
/**
 * Defines configuration for the CheckoutProvider component.
 * This object customizes the SDK appearance, environment, locale, translations.
 */
export type CheckoutConfiguration = {
    /**
     * **Required**. Your unique public API key from your account dashboard.
     */
    publicKey: string;
    /**
     * **Required**. Choose sandbox for dev builds and production for release apps.
     */
    environment: Environment;
    /**
     * An optional Locale enum or custom locale string to specify the locale to target. Defaults to English
     */
    locale?: string;
    /**
     * An optional object to override default UI text and provide custom translations.
     * The key should be a Locale enum value and the value should be the translation object.
     * You may provide custom locale keys
     */
    translations?: Record<string, Translations>;
    /**
     * An optional style object to customize UI for a branded feel.
     */
    style?: Style;
    /**
     * Your Apple Pay merchant identifier string.
     */
    merchantIdentifier?: string;
};
export type CheckoutProviderProps = PropsWithChildren<{
    config: CheckoutConfiguration;
    paymentSession?: PaymentSession;
} & ComponentCallbacks>;
//# sourceMappingURL=provider.d.ts.map