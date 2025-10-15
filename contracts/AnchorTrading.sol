// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract AnchorTrading {
    // Event emitted when a transaction occurs
    event Transaction(
        address indexed from,
        address indexed to,
        uint256 amount,
        uint256 timestamp,
        string description
    );

    // Structure to store transaction details
    struct TransactionRecord {
        address from;
        address to;
        uint256 amount;
        uint256 timestamp;
        string description;
    }

    // Mapping to store user transactions
    mapping(address => TransactionRecord[]) public userTransactions;

    // Send ETH to another address
    function sendETH(address payable _to, string memory _description) external payable {
        require(msg.value > 0, "Amount must be greater than 0");
        require(_to != address(0), "Invalid recipient address");
        require(_to != msg.sender, "Cannot send to yourself");

        // Transfer ETH
        (bool success, ) = _to.call{value: msg.value}("");
        require(success, "Transfer failed");

        // Create transaction record
        TransactionRecord memory newTransaction = TransactionRecord({
            from: msg.sender,
            to: _to,
            amount: msg.value,
            timestamp: block.timestamp,
            description: _description
        });

        // Store transaction for both sender and receiver
        userTransactions[msg.sender].push(newTransaction);
        userTransactions[_to].push(newTransaction);

        // Emit event
        emit Transaction(
            msg.sender,
            _to,
            msg.value,
            block.timestamp,
            _description
        );
    }

    // Get user transaction count
    function getTransactionCount(address _user) external view returns (uint256) {
        return userTransactions[_user].length;
    }

    // Get user transactions
    function getUserTransactions(address _user) external view returns (TransactionRecord[] memory) {
        return userTransactions[_user];
    }

    // Get contract balance
    function getContractBalance() external view returns (uint256) {
        return address(this).balance;
    }

    // Fallback function to receive ETH
    receive() external payable {}
}