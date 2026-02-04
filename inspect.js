const sdk = require('@circle-fin/developer-controlled-wallets');

async function test() {
    try {
        console.log("Trying constructor...");
        const client = new sdk.CircleDeveloperControlledWalletsClient({
            apiKey: process.env.CIRCLE_API_KEY,
             baseUrl: 'https://api-sandbox.circle.com' // Explicit sandbox URL for testnet
        });
        
        console.log("Client created.");
        console.log("Client keys:", Object.keys(client));
        
        // Try to access a property that might exist
        if (client.createWallet) console.log("Has createWallet");
        if (client.listWallets) console.log("Has listWallets");
        if (client.getWallet) console.log("Has getWallet");
        
        // Try a simple call if possible
        // Note: Without entity secret, some writes fail, but reads might work.
        // client.listWallets({}) might work?
        
    } catch (e) {
        console.error("Constructor failed:", e.message);
    }
}

test();
