package com.checkoutreactnativecomponents.utils

public object Arch {
    public val isNewArch: Boolean = try {
        com.facebook.react.defaults.DefaultNewArchitectureEntryPoint.fabricEnabled
    } catch (_: ClassNotFoundException) {
        false
    }

    public val arch: String = if (isNewArch) "Fabric" else "Paper"
}
