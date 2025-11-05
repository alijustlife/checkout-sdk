package com.checkoutreactnativecomponents.components

import android.content.Context
import android.util.AttributeSet
import android.widget.FrameLayout

import androidx.compose.runtime.Composable
import androidx.compose.ui.platform.ComposeView
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.DpSize
import androidx.lifecycle.LifecycleOwner
import androidx.lifecycle.setViewTreeLifecycleOwner
import androidx.lifecycle.findViewTreeLifecycleOwner

import com.checkoutreactnativecomponents.CheckoutManager
import com.checkoutreactnativecomponents.interfaces.CheckoutComponent
import com.checkoutreactnativecomponents.utils.Constants

import kotlinx.coroutines.MainScope
import kotlinx.coroutines.cancel
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.launch

import com.facebook.react.bridge.Arguments
import com.facebook.react.bridge.WritableMap
import com.facebook.react.uimanager.ThemedReactContext
import com.facebook.react.uimanager.UIManagerHelper
import com.facebook.react.uimanager.events.Event
import com.facebook.react.uimanager.events.RCTEventEmitter
import com.facebook.react.uimanager.events.RCTModernEventEmitter

/**
 * Abstract base class for React Native components that use Jetpack Compose.
 *
 * Provides common functionality for:
 * - ComposeView setup and lifecycle management
 * - Configuration handling
 * - Dimension measurement and events
 * - Coroutine scope management
 * - Layout management
 * - Error handling
 */
public abstract class CheckoutComposeComponent : FrameLayout {
    protected val composeView: ComposeView = ComposeView(context)
    protected val scope: CoroutineScope = MainScope()
    private var componentConfig: HashMap<String, Any>? = null
    private var currentComponent: CheckoutComponent? = null

    protected var lastMeasuredHeight: Int = 0

    public constructor(context: Context) : super(context) { init() }
    public constructor(context: Context, attrs: AttributeSet?) : super(context, attrs) { init() }
    public constructor(context: Context, attrs: AttributeSet?, defStyleAttr: Int) :
        super(context, attrs, defStyleAttr) { init() }

    public fun setConfig(value: HashMap<String, Any>) {
        if (value != componentConfig || currentComponent == null) {
            componentConfig = value
            renderComponent()
        }
    }

    /**
     * Abstract method to create the Compose component based on the current configuration.
     * Implementations should create their specific component using CheckoutManager.
     */
    protected abstract suspend fun createComponent(config: HashMap<String, Any>): CheckoutComponent

    /**
     * Abstract method to get the component name for logging and identification.
     */
    protected abstract fun getComponentName(): String

    /**
     * Returns the Composable content for this component.
     * Override this if you need custom content wrapping beyond MeasuringBox.
     */
    @Composable
    protected open fun ComponentContent(component: CheckoutComponent) {
        component.Render()
    }

    private fun init() {
        addView(composeView)
    }

    private fun renderComponent() {
        scope.launch {
            try {
                val component = createComponent(componentConfig ?: hashMapOf())
                currentComponent = component

                ensureLifecycleOwner()

                composeView.setContent {
                    MeasuringBox(
                        onSizeChanged = { size: DpSize ->
                            emitOnDimensionsChanged(size.width, size.height)
                        },
                    ) {
                        ComponentContent(component)
                    }
                }

                post {
                    requestLayout()
                    invalidate()
                    composeView.requestLayout()
                }
            } catch (e: Exception) {
                val error = "Render Error"
                CheckoutManager.emitAndLogError(error, e)
            }
        }
    }

    private fun ensureLifecycleOwner() {
        if (composeView.findViewTreeLifecycleOwner() == null) {
            val reactContext = context as? ThemedReactContext
            val activity = reactContext?.currentActivity as? LifecycleOwner
            if (activity != null) {
                composeView.setViewTreeLifecycleOwner(activity)
            }
        }
    }

    override fun onAttachedToWindow() {
        super.onAttachedToWindow()
        ensureLifecycleOwner()
    }

    override fun onMeasure(widthMeasureSpec: Int, heightMeasureSpec: Int) {
        val width = MeasureSpec.getSize(widthMeasureSpec)

        val widthSpec = MeasureSpec.makeMeasureSpec(width, MeasureSpec.EXACTLY)
        val heightSpec = MeasureSpec.makeMeasureSpec(0, MeasureSpec.UNSPECIFIED)

        composeView.measure(widthSpec, heightSpec)

        val measuredHeight = composeView.measuredHeight

        setMeasuredDimension(width, measuredHeight)

        if (lastMeasuredHeight != measuredHeight) {
            lastMeasuredHeight = measuredHeight
            post {
                requestLayout()
                composeView.requestLayout()
            }
        }
    }

    override fun onLayout(changed: Boolean, left: Int, top: Int, right: Int, bottom: Int) {
        composeView.layout(0, 0, right - left, bottom - top)
    }

    protected fun emitOnDimensionsChanged(width: Dp, height: Dp) {
        val reactContext = context as ThemedReactContext
        val surfaceId = reactContext.surfaceId

        val eventData = Arguments.createMap().apply {
            putDouble("width", width.value.toDouble())
            putDouble("height", height.value.toDouble())
        }

        val eventDispatcher = UIManagerHelper.getEventDispatcherForReactTag(reactContext, id)

        eventDispatcher?.dispatchEvent(
            OnDimensionsChangedEvent(
                surfaceId,
                id,
                eventData
            )
        )
    }

    override fun onDetachedFromWindow() {
        super.onDetachedFromWindow()
        scope.cancel()
    }

    /**
     * Event class for dimension changes that works with both Fabric and Paper architectures.
     */
    private class OnDimensionsChangedEvent(
        surfaceId: Int,
        viewId: Int,
        private val payload: WritableMap,
    ) : Event<OnDimensionsChangedEvent>(surfaceId, viewId) {

        override fun getEventName(): String = Constants.ON_DIMENSIONS_CHANGED

        // Legacy Paper event emission
        override fun dispatch(rctEventEmitter: RCTEventEmitter) {
            rctEventEmitter.receiveEvent(viewTag, eventName, payload)
        }

        override fun dispatchModern(rctEventEmitter: RCTModernEventEmitter) {
            rctEventEmitter.receiveEvent(surfaceId, viewTag, eventName, payload)
        }

        override fun canCoalesce(): Boolean = true
    }
}
