import type { AddressType } from './address';
import type { CardMetadata } from './cardMetadata';
import type { Phone } from './phone';
export declare enum TokenType {
    Card = "card"
}
export type TokenDetails = {
    type: TokenType;
    token: string;
    expiresOn: string;
    expiryMonth: number;
    expiryYear: number;
    last4: string;
    bin: string;
    scheme?: string;
    schemeLocal?: string;
    cardType?: string;
    cardCategory?: string;
    issuer?: string;
    issuerCountry?: string;
    productId?: string;
    productType?: string;
    name?: string;
    billingAddress?: AddressType;
    phone?: Phone;
};
export type TokenizationResult = {
    type: TokenType;
    data: TokenDetails;
    cardMetadata?: CardMetadata;
    preferredScheme?: string;
};
//# sourceMappingURL=token.d.ts.map