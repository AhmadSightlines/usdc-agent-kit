---
name: usdc-agent-kit
description: "A toolkit for AI agents to interact with USDC on testnet (Balance, Transfer, Bridge)."
version: "1.0.0"
---

# USDC Agent Kit 💵

This skill provides tools for AI agents to manage USDC on testnet.
It uses Circle's Developer-Controlled Wallets SDK.

## Features
- Check USDC Balance (Testnet)
- Transfer USDC (Testnet)
- Request Testnet Tokens (Faucet)

## Configuration
Requires `CIRCLE_API_KEY` and `CIRCLE_ENTITY_SECRET` in `.env`.

## Tools

### wallet_balance
Check the USDC balance of the configured wallet.
```bash
node cli.js balance
```

### wallet_address
Get the blockchain address of the configured wallet.
```bash
node cli.js address
```

### wallet_faucet
Request 10 USDC from the Circle Testnet Faucet.
```bash
node cli.js faucet
```

### wallet_send
Send USDC to another address.
- `to`: Destination address (0x...)
- `amount`: Amount to send (e.g. "1.0")
```bash
node cli.js send <to> <amount>
```
