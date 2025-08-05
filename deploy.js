const hre = require("hardhat");

async function main() {
  const LiquidityPool = await hre.ethers.getContractFactory("LiquidityPool");
  const pool = await LiquidityPool.deploy();
  await pool.deployed();
  console.log(`Contract deployed to: ${pool.address}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
