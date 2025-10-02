export const CONFIG = {
  API_BASE_URL: import.meta.env.VITE_API_URL || "http://localhost:3001/api",
  SOLANA_NETWORK: (import.meta.env.VITE_SOLANA_NETWORK || "devnet") as
    | "devnet"
    | "mainnet-beta",
} as const;
