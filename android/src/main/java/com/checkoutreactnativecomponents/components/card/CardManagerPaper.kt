package com.checkoutreactnativecomponents.components.card

import com.checkoutreactnativecomponents.components.managers.BasePaperManager
import com.checkoutreactnativecomponents.utils.Constants
import com.facebook.react.uimanager.ThemedReactContext

public class CardManagerPaper : BasePaperManager<Card>() {

    override fun getName(): String = Constants.CARD_MANAGER_PAPER

    override fun createViewInstance(context: ThemedReactContext): Card = Card(context)

    override fun setConfigOnView(view: Card?, config: HashMap<String, Any>) {
        view?.setConfig(config)
    }
}
