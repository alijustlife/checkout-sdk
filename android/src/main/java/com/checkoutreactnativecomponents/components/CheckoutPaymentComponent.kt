package com.checkoutreactnativecomponents.components

import android.content.Context
import android.util.AttributeSet
import androidx.compose.runtime.Composable
import kotlinx.coroutines.launch

import com.checkoutreactnativecomponents.CheckoutManager
import com.checkoutreactnativecomponents.interfaces.CheckoutComponent
import com.checkout.components.interfaces.api.PaymentMethodComponent

public abstract class CheckoutPaymentComponent : CheckoutComposeComponent {

    private var paymentComponent: PaymentMethodComponent? = null

    public constructor(context: Context) : super(context)
    public constructor(context: Context, attrs: AttributeSet?) : super(context, attrs)
    public constructor(context: Context, attrs: AttributeSet?, defStyleAttr: Int) :
        super(context, attrs, defStyleAttr)

    final override suspend fun createComponent(config: HashMap<String, Any>): CheckoutComponent {
        val component = createPaymentComponent(config)
        paymentComponent = component
        return object : CheckoutComponent {
            @Composable
            override fun Render() {
                component.Render()
            }
        }
    }

    public fun submit() {
        scope.launch {
            try {
                paymentComponent?.submit()
            } catch (e: Exception) {
                val error = "${paymentComponent?.name} component submit failed"
                CheckoutManager.emitAndLogError(error, e)
            }
        }
    }

    public fun tokenize() {
        scope.launch {
            try {
                paymentComponent?.tokenize()
            } catch (e: Exception) {
                val error = "${paymentComponent?.name} component tokenize failed"
                CheckoutManager.emitAndLogError(error, e)
            }
        }
    }

    protected abstract suspend fun createPaymentComponent(config: HashMap<String, Any>): PaymentMethodComponent
}
