import React from 'react';
import { type ViewProps } from 'react-native';
import type { InternalCardConfig } from './CardNativeComponent';
import type { DimensionsChangeEvent } from '../types/internal';
interface CardProps extends ViewProps {
    config: InternalCardConfig;
    onDimensionsChanged?: (event: DimensionsChangeEvent) => void;
}
export interface CardPaperRef {
    submit: () => void;
    tokenize: () => void;
}
declare const CardPaper: React.ForwardRefExoticComponent<CardProps & React.RefAttributes<CardPaperRef>>;
export default CardPaper;
//# sourceMappingURL=CardPaper.d.ts.map