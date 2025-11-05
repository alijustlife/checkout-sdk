package com.checkoutreactnativecomponents.components

import androidx.compose.foundation.layout.Box
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.layout.onGloballyPositioned
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.unit.DpSize
import androidx.compose.ui.unit.toSize

@Composable
public fun MeasuringBox(
    onSizeChanged: (DpSize) -> Unit,
    content: @Composable () -> Unit,
) {
    var lastSize by remember { mutableStateOf<DpSize?>(null) }
    val density = LocalDensity.current

    Box(
        modifier = Modifier
            .onGloballyPositioned { layoutCoordinates ->
                val sizeInPx: Size = layoutCoordinates.size.toSize()

                val sizeInDp = with(density) {
                    DpSize(sizeInPx.width.toDp(), sizeInPx.height.toDp())
                }

                if (lastSize != sizeInDp) {
                    lastSize = sizeInDp
                    onSizeChanged(sizeInDp)
                }
            },
    ) {
        content()
    }
}
