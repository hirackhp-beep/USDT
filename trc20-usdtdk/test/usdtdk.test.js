const USDTDK = artifacts.require("USDTDK");

contract("USDTDK", (accounts) => {
  it("has correct name, symbol, decimals and initial total supply assigned to deployer", async () => {
    const instance = await USDTDK.deployed();
    const name = await instance.name();
    assert.equal(name, "USDTDK");

    const symbol = await instance.symbol();
    assert.equal(symbol, "Tether");

    const decimals = (await instance.decimals()).toString();
    assert.equal(decimals, "6");

    const total = (await instance.totalSupply()).toString();
    // total supply should be 1,000,000 * 10^6 = 1,000,000,000,000
    assert.equal(total, "1000000000000");

    const deployerBal = (await instance.balanceOf(accounts[0])).toString();
    assert.equal(deployerBal, total);
  });

  it("allows transfers between accounts", async () => {
    const instance = await USDTDK.deployed();
    const amount = 100 * (10 ** 6); // 100 tokens with 6 decimals
    await instance.transfer(accounts[1], amount, { from: accounts[0] });
    const bal1 = (await instance.balanceOf(accounts[1])).toString();
    assert.equal(bal1, amount.toString());
  });
});
