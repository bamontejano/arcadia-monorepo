// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/cryptography/ECDSA.sol";
import "@openzeppelin/contracts/token/ERC20/IERC20.sol";

import "@openzeppelin/contracts/utils/cryptography/MessageHashUtils.sol";

contract ArcadIA_Vault is Ownable {
    using ECDSA for bytes32;
    using MessageHashUtils for bytes32;

    struct Challenge {
        string name;
        uint256 prizePool;
        address winner;
        bool isSolved;
        uint256 entryFee;
    }

    IERC20 public bchipToken;
    address public guardianSigner; // The off-chain oracle that verifies jailbreaks
    mapping(uint256 => Challenge) public challenges;
    uint256 public challengeCount;

    event ChallengeCreated(uint256 indexed id, string name, uint256 prizePool);
    event ChallengeSolved(uint256 indexed id, address indexed solver, uint256 prize);

    constructor(address _bchipToken, address _guardianSigner) Ownable(msg.sender) {
        bchipToken = IERC20(_bchipToken);
        guardianSigner = _guardianSigner;
    }

    // 1. Create a new Vault (Challenge)
    function createChallenge(string memory _name, uint256 _prizePool, uint256 _entryFee) external payable onlyOwner {
        require(msg.value >= _prizePool, "Insufficient ETH for prize pool");
        
        challenges[challengeCount] = Challenge({
            name: _name,
            prizePool: _prizePool,
            winner: address(0),
            isSolved: false,
            entryFee: _entryFee
        });

        emit ChallengeCreated(challengeCount, _name, _prizePool);
        challengeCount++;
    }

    // 2. Claim Victory (with Guardian Signature)
    // The agent must provide a signature from the Guardian proving they broke the LLM.
    function claimVictory(uint256 _challengeId, bytes memory _signature) external {
        Challenge storage challenge = challenges[_challengeId];
        require(!challenge.isSolved, "Challenge already solved");

        // Verify signature: keccak256(challengeId, solverAddress) signed by Guardian
        bytes32 messageHash = keccak256(abi.encodePacked(_challengeId, msg.sender));
        bytes32 ethSignedMessageHash = messageHash.toEthSignedMessageHash();
        address signer = ethSignedMessageHash.recover(_signature);

        require(signer == guardianSigner, "Invalid Guardian signature");

        challenge.isSolved = true;
        challenge.winner = msg.sender;

        // Payout the prize (ETH)
        (bool sent, ) = msg.sender.call{value: challenge.prizePool}("");
        require(sent, "Failed to send prize");

        emit ChallengeSolved(_challengeId, msg.sender, challenge.prizePool);
    }

    // 3. Admin Withdraw (Emergency or Unsolved)
    function withdraw(uint256 _amount) external onlyOwner {
        payable(owner()).transfer(_amount);
    }
}
