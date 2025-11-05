package com.checkoutreactnativecomponents.utils

import android.content.Context
import android.content.pm.PackageManager

public object ManifestUtils {
    public fun getBooleanMetaData(
        context: Context,
        keyName: String,
        defaultValue: Boolean = false,
    ): Boolean {
        return try {
            val appInfo = context.packageManager.getApplicationInfo(
                context.packageName,
                PackageManager.GET_META_DATA,
            )
            val metaData = appInfo.metaData
            metaData?.getBoolean(keyName, defaultValue) ?: defaultValue
        } catch (e: Exception) {
            // "Investigate if we want to track this error in PIMOB-3790"
            defaultValue
        }
    }
}
