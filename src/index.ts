export type Address = `0x${string}`;

// 你自己部署的 Factory 地址（按 chainId）
export const V2_FACTORY_ADDRESSES: Record<number, Address> = {
  11155111: "0x256e5CDEB58404886c3E2913fDdeBa8880e3e74b", // sepolia
};

// 你自己 Pair 的 INIT_CODE_HASH（按 chainId）
// 这是 Pair “creation bytecode” 的 keccak256，必须对齐你的编译配置
export const INIT_CODE_HASH: Record<number, `0x${string}`> = {
  11155111: "0x0ef7ca4700ff7e705236379af2cdac62d4fa0bbd010fb163697b63379941118e",
};

// 可选：如果你有 Router / WETH / 常用 Token，也可以统一放这里
export const ROUTER_ADDRESS: Record<number, Address> = {};
export const WETH9_ADDRESS: Record<number, Address> = {};
