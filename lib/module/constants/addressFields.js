"use strict";

import { AddressField } from "../types/misc/addressField.js";
export const billing = [AddressField.Country, AddressField.AddressLine1, AddressField.AddressLine2, AddressField.Zip, AddressField.State, AddressField.City];
export const shipping = [AddressField.FirstName, AddressField.LastName, AddressField.Phone, AddressField.Email, AddressField.Country, AddressField.AddressLine1, AddressField.AddressLine2, AddressField.Zip, AddressField.State, AddressField.City];