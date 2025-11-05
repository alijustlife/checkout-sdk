import type { ContactData } from '../misc/contactData';
import type { AddressField } from '../misc/addressField';
export type AddressProps = {
    /**
     * Used to prefill the Address form.
     */
    data?: ContactData;
    /**
     * Optional array of predefined address fields.
     * If undefined, default fields will be used.
     */
    fields?: AddressField[];
    /**
     * Triggered when Address input finishes.
     */
    onComplete: (contactData: ContactData) => void;
};
//# sourceMappingURL=address.d.ts.map