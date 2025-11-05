package com.checkoutreactnativecomponents.components.managers

/**
 * Abstract base class for Paper (Old Architecture) view managers.
 *
 * Provides Paper-specific functionality and event handling.
 *
 * @param T The view type this manager handles
 */
public abstract class BasePaperManager<T : android.view.View> : BaseCheckoutManager<T>() {

    /**
     * Paper managers need to export event constants explicitly.
     * This provides the default implementation but can be overridden for additional events.
     */
    override fun getExportedCustomDirectEventTypeConstants(): MutableMap<String, Any> = getDefaultEventConstants()
}
