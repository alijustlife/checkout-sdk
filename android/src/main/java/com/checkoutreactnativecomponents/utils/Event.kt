package com.checkoutreactnativecomponents.utils

public enum class Event(public val value: String) {
    OnReady("onReady"),
    OnChange("onChange"),
    OnSubmit("onSubmit"),
    OnTokenized("onTokenized"),
    OnSuccess("onSuccess"),
    OnError("onError");

    override fun toString(): String = value
}
