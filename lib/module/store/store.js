"use strict";

import { useSyncExternalStore } from 'react';
export function createStore(initialState) {
  let state = initialState;
  const listeners = new Set();
  const getState = () => state;
  const setState = update => {
    const nextPartial = typeof update === 'function' ? update(state) : update;
    const nextState = {
      ...state,
      ...nextPartial
    };
    const changed = Object.keys(nextPartial).some(key => state[key] !== nextPartial[key]);
    if (!changed) return;
    state = nextState;
    listeners.forEach(l => l());
  };
  const subscribe = listener => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  };
  const useStore = selector => {
    return useSyncExternalStore(subscribe, () => selector(state));
  };
  return {
    getState,
    setState,
    subscribe,
    useStore
  };
}