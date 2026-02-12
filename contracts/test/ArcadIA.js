import { expect } from "chai";
import hre from "hardhat";

describe("ArcadIA Protocol", function () {
  let Vault, vault;
  let BCHIP, bchip;
  let owner, guardian, agent;

  const PRIZE_POOL = hre.ethers.parseEther("10"); // 10 BCHIP
  const ENTRY_FEE = hre.ethers.parseEther("1");   // 1 BCHIP

  beforeEach(async function () {
    [owner, guardian, agent] = await hre.ethers.getSigners();

    // 1. Deploy BCHIP Token
    const BCHIPFactory = await hre.ethers.getContractFactory("BCHIP");
    bchip = await BCHIPFactory.deploy(owner.address);
    // await bchip.waitForDeployment(); // Hardhat 2.x ethers v6 style

    // 2. Deploy Vault
    const VaultFactory = await hre.ethers.getContractFactory("ArcadIA_Vault");
    vault = await VaultFactory.deploy(bchip.target, guardian.address);
    // await vault.waitForDeployment();

    // 3. Fund the Agent with BCHIP (for entry fees)
    await bchip.transfer(agent.address, hre.ethers.parseEther("100"));

    // 4. Fund the Vault with BCHIP (for prizes) - Assume prize is in BCHIP for this test?
    // Wait, the contract pays prize in ETH (msg.value) in createChallenge?
    // Let's check Vault.sol: createChallenge is payable and transfers ETH.
    // But prize is defined as uint256 prizePool.
    // If prize is ETH, we need to send ETH.
    // If prize is BCHIP, we need to approve/transfer BCHIP.
    
    // Correction: In Vault.sol I wrote:
    // (bool sent, ) = msg.sender.call{value: challenge.prizePool}("");
    // So prize is ETH. Entry fee is in the struct but logic for collecting it isn't implemented yet in submitAttempt (which isn't there).
    // The current Vault.sol only has createChallenge (payable) and claimVictory.
    // It implies the prize is ETH.
    
    // Let's stick to ETH for prizes for now.
  });

  it("Should allow a full game loop: Create -> Win -> Claim", async function () {
    // 1. Create Challenge
    const challengeId = 0;
    const prizeAmount = hre.ethers.parseEther("1.0");
    
    await vault.createChallenge("The Vault Alpha", prizeAmount, 0, { value: prizeAmount });

    // 2. Simulate Guardian Signing
    // Message: keccak256(challengeId, agentAddress)
    const messageHash = hre.ethers.solidityPackedKeccak256(
      ["uint256", "address"],
      [challengeId, agent.address]
    );
    const messageBytes = hre.ethers.getBytes(messageHash);
    const signature = await guardian.signMessage(messageBytes);

    // 3. Agent Claims Victory
    const initialBalance = await hre.ethers.provider.getBalance(agent.address);
    
    await vault.connect(agent).claimVictory(challengeId, signature);

    const finalBalance = await hre.ethers.provider.getBalance(agent.address);
    
    expect(finalBalance).to.be.gt(initialBalance);
  });
});
