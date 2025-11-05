package com.checkoutreactnativecomponents.interfaces

import androidx.compose.runtime.Composable

/**
 * Interface that checkout components should implement.
 * This provides a common contract for all checkout components.
 */
public interface CheckoutComponent {
    @Composable
    public fun Render()
}
