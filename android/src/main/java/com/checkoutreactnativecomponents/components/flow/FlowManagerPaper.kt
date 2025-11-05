package com.checkoutreactnativecomponents.components.flow

import com.checkoutreactnativecomponents.components.managers.BasePaperManager
import com.checkoutreactnativecomponents.utils.Constants
import com.facebook.react.uimanager.ThemedReactContext

public class FlowManagerPaper : BasePaperManager<Flow>() {

    override fun getName(): String = Constants.FLOW_MANAGER_PAPER

    override fun createViewInstance(context: ThemedReactContext): Flow = Flow(context)

    override fun setConfigOnView(view: Flow?, config: HashMap<String, Any>) {
        view?.setConfig(config)
    }
}
