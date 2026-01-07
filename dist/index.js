"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  INIT_CODE_HASH: () => INIT_CODE_HASH,
  ROUTER_ADDRESS: () => ROUTER_ADDRESS,
  V2_FACTORY_ADDRESSES: () => V2_FACTORY_ADDRESSES,
  WETH9_ADDRESS: () => WETH9_ADDRESS
});
module.exports = __toCommonJS(index_exports);
var V2_FACTORY_ADDRESSES = {
  11155111: "0x256e5CDEB58404886c3E2913fDdeBa8880e3e74b"
  // sepolia
};
var INIT_CODE_HASH = {
  11155111: "0x0ef7ca4700ff7e705236379af2cdac62d4fa0bbd010fb163697b63379941118e"
};
var ROUTER_ADDRESS = {};
var WETH9_ADDRESS = {};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  INIT_CODE_HASH,
  ROUTER_ADDRESS,
  V2_FACTORY_ADDRESSES,
  WETH9_ADDRESS
});
