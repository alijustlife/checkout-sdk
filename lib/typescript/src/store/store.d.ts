type Listener = () => void;
export declare function createStore<T>(initialState: T): {
    getState: () => T;
    setState: (update: Partial<T> | ((prev: T) => Partial<T>)) => void;
    subscribe: (listener: Listener) => () => boolean;
    useStore: <U>(selector: (state: T) => U) => U;
};
export {};
//# sourceMappingURL=store.d.ts.map