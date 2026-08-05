/**
 * tronbox.js - TronBox configuration for TRC20 deployment
 * Uses environment variables:
 *   PRIVATE_KEY - deployer private key (hex, without 0x)
 *   TRONGRID_API_KEY - optional (if using TronGrid service that requires a key)
 *
 * To deploy to Shasta testnet, set PRIVATE_KEY and run: tronbox migrate --network shasta
 */

module.exports = {
  networks: {
    shasta: {
      privateKey: process.env.PRIVATE_KEY,
      fullNode: "https://api.shasta.trongrid.io",
      solidityNode: "https://api.shasta.trongrid.io",
      eventServer: "https://api.shasta.trongrid.io",
      network_id: '*'
    },
    development: {
      privateKey: process.env.PRIVATE_KEY || 'your_private_key_here',
      fullNode: "http://127.0.0.1:9090",
      solidityNode: "http://127.0.0.1:9091",
      eventServer: "http://127.0.0.1:9092",
      network_id: '*'
    }
  },
  compilers: {
    solc: {
      version: "0.5.8"
    }
  }
};
