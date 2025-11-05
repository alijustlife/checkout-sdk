import React from 'react';
import { type ViewProps } from 'react-native';
import type { InternalFlowConfig } from './FlowNativeComponent';
import type { DimensionsChangeEvent } from '../types/internal';
interface FlowProps extends ViewProps {
    config: InternalFlowConfig;
    onDimensionsChanged?: (event: DimensionsChangeEvent) => void;
}
export interface FlowPaperRef {
    submit: () => void;
    tokenize: () => void;
}
declare const FlowPaper: React.ForwardRefExoticComponent<FlowProps & React.RefAttributes<FlowPaperRef>>;
export default FlowPaper;
//# sourceMappingURL=FlowPaper.d.ts.map