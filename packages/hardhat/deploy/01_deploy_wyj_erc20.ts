import { HardhatRuntimeEnvironment } from "hardhat/types";
import { DeployFunction } from "hardhat-deploy/types";
import { ethers } from "ethers";

/**
 * Deploys the WYJToken contract
 */
const deployWYJToken: DeployFunction = async function (hre: HardhatRuntimeEnvironment) {
  const { deployer } = await hre.getNamedAccounts();
  const { deploy } = hre.deployments;

  await deploy("WYJToken", {
    from: deployer,
    // Contract constructor arguments
    args: [
      ethers.parseUnits("100", 18)
    ],
    log: true,
    autoMine: true,
  });

  const wyjToken: any = await hre.ethers.getContract("WYJToken");
  const tokenAddress = await wyjToken.getAddress();

  console.log("🎉 WYJToken deployed to:", tokenAddress);
  console.log("💰 Total supply:", await wyjToken.totalSupply());
  console.log("📛 Token name:", await wyjToken.name());
  console.log("🔤 Token symbol:", await wyjToken.symbol());
  console.log("🔢 Token decimals:", await wyjToken.decimals());
  console.log("👤 Deployer balance:", await wyjToken.balanceOf(deployer));
};

export default deployWYJToken;

// Tags are useful if you have multiple deploy files and only want to run one of them.
// e.g. yarn deploy --tags YourContract
deployWYJToken.tags = ["ERC20WWY202330551541"];
