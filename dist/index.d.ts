type Address = `0x${string}`;
declare const V2_FACTORY_ADDRESSES: Record<number, Address>;
declare const INIT_CODE_HASH: Record<number, `0x${string}`>;
declare const ROUTER_ADDRESS: Record<number, Address>;
declare const WETH9_ADDRESS: Record<number, Address>;

export { type Address, INIT_CODE_HASH, ROUTER_ADDRESS, V2_FACTORY_ADDRESSES, WETH9_ADDRESS };
