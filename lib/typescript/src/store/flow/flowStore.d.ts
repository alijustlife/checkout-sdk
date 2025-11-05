type FlowStoreState = {
    initialized: boolean;
};
export declare const initialFlowStoreState: FlowStoreState;
export declare const flowStore: {
    getState: () => FlowStoreState;
    setState: (update: Partial<FlowStoreState> | ((prev: FlowStoreState) => Partial<FlowStoreState>)) => void;
    subscribe: (listener: () => void) => () => boolean;
    useStore: <U>(selector: (state: FlowStoreState) => U) => U;
};
export declare function setInitialized(value: boolean): void;
export {};
//# sourceMappingURL=flowStore.d.ts.map