package com.checkoutreactnativecomponents

import android.content.Context

import com.checkoutreactnativecomponents.utils.Constants
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReadableMap

import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch

public object CheckoutModuleHandler {
    private val moduleScope = CoroutineScope(Dispatchers.Main)

    public fun initialize(args: ReadableMap, context: Context, promise: Promise) {
        val publicKey = args.getString(Constants.PUBLIC_KEY) ?: return promise.reject(
            NAME,
            "Missing required parameter: ${Constants.PUBLIC_KEY}",
        )

        val environment = args.getString(Constants.ENVIRONMENT) ?: return promise.reject(
            NAME,
            "Missing required parameter: ${Constants.ENVIRONMENT}",
        )

        val paymentSession = args.getMap(Constants.PAYMENT_SESSION) ?: return promise.reject(
            NAME,
            "Missing required parameter: ${Constants.PAYMENT_SESSION}",
        )

        val paymentSessionId = paymentSession.getString(Constants.PAYMENT_SESSION_ID) ?: return promise.reject(
            NAME,
            "Missing required parameter: ${Constants.PAYMENT_SESSION} -> ${Constants.PAYMENT_SESSION_ID}",
        )

        val paymentSessionSecret = paymentSession.getString(Constants.PAYMENT_SESSION_SECRET) ?: return promise.reject(
            NAME,
            "Missing required parameter: ${Constants.PAYMENT_SESSION} -> ${Constants.PAYMENT_SESSION_SECRET}",
        )

        CheckoutManager.setPublicKey(publicKey)
        CheckoutManager.setEnvironment(environment)
        CheckoutManager.setPaymentSession(paymentSessionId, paymentSessionSecret)

        args.getString(Constants.LOCALE)?.let {
            CheckoutManager.setLocale(it)
        }

        args.getMap(Constants.TRANSLATIONS)?.let {
            CheckoutManager.setTranslations(it)
        }

        args.getMap(Constants.STYLE)?.let {
            CheckoutManager.setAppearance(it)
        }

        moduleScope.launch {
            try {
                CheckoutManager.initializeSDK(context)
                promise.resolve(true)
            } catch (e: Exception) {
                promise.reject(NAME, e.message, e)
            }
        }
    }

    public fun clear(promise: Promise) {
        CheckoutManager.clear()
        promise.resolve(true)
    }

    internal const val NAME = Constants.CHECKOUT_MODULE_HANDLER
}
