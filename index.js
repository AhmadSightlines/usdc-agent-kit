require('dotenv').config();
const { initiateDeveloperControlledWalletsClient } = require('@circle-fin/developer-controlled-wallets');

// Note: initiateDeveloperControlledWalletsClient returns the client instance directly.
const client = initiateDeveloperControlledWalletsClient({
  apiKey: process.env.CIRCLE_API_KEY,
  entitySecret: process.env.CIRCLE_ENTITY_SECRET
  // baseUrl is typically inferred or defaults to prod, but let's try WITHOUT explicit baseUrl first,
  // as the SDK documentation might suggest. Or if 'TEST_API_KEY' implies sandbox.
});

async function main() {
  console.log("⚡ USDC Agent Kit Initialized (Using factory function)");
  try {
    const response = await client.listWallets({});
    const wallets = response.data?.wallets || [];
    console.log(`✅ Success! Found ${wallets.length} wallets.`);
    
    if (wallets.length > 0) {
        console.log("Wallet[0]:", wallets[0].id, wallets[0].blockchain);
        
        // Get Balance
        const bal = await client.getWalletTokenBalance({ id: wallets[0].id });
        console.log("Balances:", bal.data?.tokenBalances);
    }
    
  } catch (error) {
    console.error("❌ API Error:", error.response ? JSON.stringify(error.response.data) : error.message);
  }
}

main();
