import { ethers } from "hardhat";

async function main() {
  const Vote = await ethers.getContractFactory("Vote");
  const vote = await Vote.deploy();

  await vote.waitForDeployment(); // ⛳ thay vì deployed()

  const address = await vote.getAddress(); // Lấy địa chỉ
  console.log("✅ Contract deployed to:", address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
