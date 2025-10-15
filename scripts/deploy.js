const { ethers } = require("hardhat");

async function main() {
  console.log("Deploying AnchorTrading contract...");

  const AnchorTrading = await ethers.getContractFactory("AnchorTrading");
  const anchorTrading = await AnchorTrading.deploy();

  await anchorTrading.waitForDeployment();
  const address = await anchorTrading.getAddress();

  console.log("AnchorTrading deployed to:", address);
  
  // Save the contract address to a file for frontend use
  const fs = require('fs');
  fs.writeFileSync('./client/src/contract-address.json', JSON.stringify({ address }));
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });