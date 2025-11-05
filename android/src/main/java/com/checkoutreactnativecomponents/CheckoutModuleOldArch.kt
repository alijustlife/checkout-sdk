package com.checkoutreactnativecomponents

import com.checkoutreactnativecomponents.utils.Constants
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import com.facebook.react.bridge.ReadableMap

public class CheckoutModuleOldArch(reactContext: ReactApplicationContext) :
    ReactContextBaseJavaModule(reactContext) {

    @ReactMethod
    public fun initialize(args: ReadableMap, promise: Promise) {
        val context = reactApplicationContext.currentActivity ?: run {
            promise.reject(NAME, "Failed to initialize - Context null")
            return
        }
        CheckoutManager.setEventEmitter(reactApplicationContext)
        CheckoutModuleHandler.initialize(args, context, promise)
    }

    @ReactMethod
    public fun clear(promise: Promise) {
        CheckoutModuleHandler.clear(promise)
    }

    override fun getName(): String {
        return NAME
    }

    internal companion object {
        const val NAME = Constants.CHECKOUT_MODULE
    }
}
