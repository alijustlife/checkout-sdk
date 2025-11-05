"use strict";

import { createStore } from "../store.js";
export const initialFlowStoreState = {
  initialized: false
};
export const flowStore = createStore(initialFlowStoreState);

// Actions

export function setInitialized(value) {
  flowStore.setState({
    initialized: value
  });
}