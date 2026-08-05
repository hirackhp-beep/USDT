const USDTDK = artifacts.require("USDTDK");

module.exports = function(deployer) {
  deployer.deploy(USDTDK);
};
