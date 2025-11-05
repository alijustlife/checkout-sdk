"use strict";

import { NativeEventEmitter, NativeModules } from 'react-native';
import CheckoutTurboModule from "../native/NativeCheckoutModule.js";
// @ts-expect-error Silence
const uiManager = global?.nativeFabricUIManager ? 'Fabric' : 'Paper';
export const isNewArchEnabled = uiManager === 'Fabric';
export const CheckoutModule = isNewArchEnabled ? CheckoutTurboModule : NativeModules.CheckoutModule;
const EventEmitter = NativeModules.EventEmitter;
export const CheckoutEventEmitter = new NativeEventEmitter(EventEmitter);