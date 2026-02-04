#!/usr/bin/env node
require('dotenv').config();
const { initiateDeveloperControlledWalletsClient } = require('@circle-fin/developer-controlled-wallets');

// Token IDs from circle-wallet skill
const SUPPORTED_CHAINS = {
  'ARC-TESTNET': '15dc2b5d-0994-58b0-bf8c-3a0501148ee8',
  'BASE-SEPOLIA': 'bdf128b4-827b-5267-8f9e-243694989b5f',
  'ETH-SEPOLIA': '5797fbd6-3795-519d-84ca-ec4c5f80c3b1',
  'ARB-SEPOLIA': '4b8daacc-5f47-5909-a3ba-30d171ebad98',
  'AVAX-FUJI': 'ff47a560-9795-5b7c-adfc-8f47dad9e06a',
  'MATIC-AMOY': '36b6931a-873a-56a8-8a27-b706b17104ee'
};

const client = initiateDeveloperControlledWalletsClient({
  apiKey: process.env.CIRCLE_API_KEY,
  entitySecret: process.env.CIRCLE_ENTITY_SECRET
});

async function getWallet() {
    const res = await client.listWallets({});
    return res.data?.wallets?.[0]; // Use first wallet for now
}

async function balance() {
    const w = await getWallet();
    if (!w) { console.log("No wallet found."); return; }
    
    const res = await client.getWalletTokenBalance({ id: w.id });
    const bals = res.data?.tokenBalances || [];
    const usdc = bals.find(t => t.token.symbol === 'USDC' || t.token.name.includes('USDC'));
    
    if (usdc) {
        console.log(`Wallet: ${w.address} (${w.blockchain})`);
        console.log(`Balance: ${usdc.amount} USDC`);
    } else {
        console.log(`Wallet: ${w.address} (${w.blockchain})`);
        console.log("Balance: 0 USDC");
    }
}

async function address() {
    const w = await getWallet();
    console.log(w ? w.address : "No wallet found");
}

async function faucet() {
    const w = await getWallet();
    if (!w) return;
    try {
        const res = await client.requestTestnetTokens({
            address: w.address,
            blockchain: w.blockchain,
            usdc: true
        });
        console.log("Requested faucet drip. Check balance in a few seconds.");
    } catch (e) {
        console.error("Faucet failed:", e.response?.data?.message || e.message);
    }
}

async function send(to, amount) {
    const w = await getWallet();
    if (!w) return;
    try {
        const tokenId = SUPPORTED_CHAINS[w.blockchain];
        if (!tokenId) {
            console.error(`USDC Token ID not found for chain ${w.blockchain}`);
            return;
        }

        console.log(`Sending ${amount} USDC to ${to} on ${w.blockchain}...`);
        const res = await client.createTransaction({
            walletId: w.id,
            tokenId: tokenId,
            destinationAddress: to,
            amount: [amount],
            fee: { type: 'level', config: { feeLevel: 'MEDIUM' } }
        });
        
        console.log("Tx Initiated!");
        console.log("ID:", res.data?.id);
        console.log("Status:", res.data?.state);
        
    } catch (e) {
        console.error("Send failed:", e.response?.data?.message || e.message);
    }
}

const args = process.argv.slice(2);
const command = args[0];

(async () => {
    switch(command) {
        case 'balance': await balance(); break;
        case 'address': await address(); break;
        case 'faucet': await faucet(); break;
        case 'send': await send(args[1], args[2]); break;
        default: console.log("Usage: balance | address | faucet | send <to> <amount>");
    }
})();
