"use strict";

import { flowStore } from "../../store/flow/flowStore.js";
import { Fragment as _Fragment, jsx as _jsx } from "react/jsx-runtime";
const Initializer = ({
  children
}) => {
  const initialized = flowStore.useStore(state => state.initialized);
  return initialized ? /*#__PURE__*/_jsx(_Fragment, {
    children: children
  }) : null;
};
export default Initializer;