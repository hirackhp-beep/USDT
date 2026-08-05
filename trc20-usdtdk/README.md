# TRC-20 USDTDK (Tether)

This project contains a simple TRC-20 token contract (USDTDK) and a TronBox project to deploy it to the Shasta testnet.

Contract details:
- Name: USDTDK
- Symbol: Tether
- Total supply: 1,000,000
- Decimals: 6
- Non-mintable, burnable
- Owner (deployer) receives the initial supply

Files added:
- contracts/USDTDK.sol
- tronbox.js (Shasta and development config)
- migrations/1_deploy_usdtdk.js
- package.json
- test/usdtdk.test.js
- .gitignore

Prerequisites
1. Node.js (12+), npm
2. Install tronbox globally: `npm install -g tronbox`
3. Install project deps: `npm install`

Configuration
1. Set your deployer private key in an environment variable (do NOT check this into git):

   export PRIVATE_KEY=your_private_key_without_0x

2. (Optional) If you use a provider requiring a TRONGRID API key, set TRONGRID_API_KEY.

Deploy to Shasta
1. Get Shasta TRX from the Shasta faucet (https://www.trongrid.io/shasta)
2. Run migrations:

   tronbox migrate --network shasta

Testing
- Run tests with `npm test` (requires a running Tron node or appropriate test configuration).

Notes
- This project references the TronBox build script from the official repo: https://github.com/tronprotocol/tronbox/blob/master/scripts/build.sh
- The deployer is the owner and receives the full initial supply.

Security
- This is a simple sample token. Audit and security review recommended before any mainnet deployment.
