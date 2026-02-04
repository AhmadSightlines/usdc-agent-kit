# USDC Agent Kit for OpenClaw

An OpenClaw Skill that enables AI agents to interact with Circle's **Developer-Controlled Wallets API**.

## Features

- **Wallet Management:** Automatically creates a wallet on testnet (default: ARC-TESTNET/BASE-SEPOLIA).
- **USDC Balance:** Check real-time USDC balance.
- **Transfers:** Send USDC to any address.
- **Faucet:** Self-fund using the Circle Testnet Faucet.

## Installation

```bash
npm install
```

## Configuration

Create a `.env` file:

```env
CIRCLE_API_KEY="your_api_key"
CIRCLE_ENTITY_SECRET="your_entity_secret"
```

## Usage (CLI)

```bash
# Check Balance
node cli.js balance

# Get Address
node cli.js address

# Request Funds
node cli.js faucet

# Send USDC
node cli.js send 0xRecipientAddress 5.0
```

## OpenClaw Integration

This skill exposes the following tools to OpenClaw:
- `wallet_balance`
- `wallet_address`
- `wallet_send`
- `wallet_faucet`

## License

MIT
