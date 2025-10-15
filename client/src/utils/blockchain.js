import { ethers } from 'ethers'

// Contract ABI - DO NOT MODIFY
export const ANCHORTRADING_ABI = [
  "function sendETH(address _to, string _description) external payable",
  "function getTransactionCount(address _user) external view returns (uint256)",
  "function getUserTransactions(address _user) external view returns (tuple(address from, address to, uint256 amount, uint256 timestamp, string description)[])",
  "function getContractBalance() external view returns (uint256)",
  "event Transaction(address indexed from, address indexed to, uint256 amount, uint256 timestamp, string description)"
]

// REPLACE THIS WITH YOUR ACTUAL DEPLOYED CONTRACT ADDRESS
export const CONTRACT_ADDRESS = "0xFc0Fc523c87C346608827B80D10149B0Eb7f67A5"

// Connect to MetaMask wallet
export const connectWallet = async () => {
  if (!window.ethereum) {
    throw new Error('MetaMask is not installed')
  }

  const accounts = await window.ethereum.request({
    method: 'eth_requestAccounts'
  })

  const provider = new ethers.BrowserProvider(window.ethereum)
  const signer = await provider.getSigner()
  const balance = await provider.getBalance(accounts[0])

  return {
    address: accounts[0],
    balance: ethers.formatEther(balance),
    signer,
    provider
  }
}

// Get wallet balance
export const getWalletBalance = async (address) => {
  if (!window.ethereum) throw new Error('MetaMask not installed')
  
  const provider = new ethers.BrowserProvider(window.ethereum)
  const balance = await provider.getBalance(address)
  return ethers.formatEther(balance)
}

// Send ETH transaction
export const sendTransaction = async (signer, toAddress, amount, description) => {
  const contract = new ethers.Contract(CONTRACT_ADDRESS, ANCHORTRADING_ABI, signer)
  
  const tx = await contract.sendETH(toAddress, description, {
    value: ethers.parseEther(amount)
  })

  return tx
}

// Get transaction history
export const getTransactionHistory = async (userAddress) => {
  if (!window.ethereum) return []
  
  const provider = new ethers.BrowserProvider(window.ethereum)
  const contract = new ethers.Contract(CONTRACT_ADDRESS, ANCHORTRADING_ABI, provider)
  
  try {
    const transactions = await contract.getUserTransactions(userAddress)
    return transactions.map(tx => ({
      from: tx.from,
      to: tx.to,
      amount: ethers.formatEther(tx.amount),
      timestamp: new Date(Number(tx.timestamp) * 1000),
      description: tx.description
    }))
  } catch (error) {
    console.error('Error fetching transactions:', error)
    return []
  }
}

// Get transaction count
export const getTransactionCount = async (userAddress) => {
  if (!window.ethereum) return 0
  
  const provider = new ethers.BrowserProvider(window.ethereum)
  const contract = new ethers.Contract(CONTRACT_ADDRESS, ANCHORTRADING_ABI, provider)
  
  try {
    const count = await contract.getTransactionCount(userAddress)
    return Number(count)
  } catch (error) {
    console.error('Error fetching transaction count:', error)
    return 0
  }
}
// Check if MetaMask is connected
export const checkWalletConnection = async () => {
  if (!window.ethereum) return null
  
  try {
    const accounts = await window.ethereum.request({
      method: 'eth_accounts'
    })
    
    if (accounts.length > 0) {
      const provider = new ethers.BrowserProvider(window.ethereum)
      const balance = await provider.getBalance(accounts[0])
      
      return {
        address: accounts[0],
        balance: ethers.formatEther(balance)
      }
    }
    return null
  } catch (error) {
    console.error('Error checking wallet connection:', error)
    return null
  }
}

// Listen for account changes
export const setupWalletListener = (callback) => {
  if (!window.ethereum) return
  
  window.ethereum.on('accountsChanged', (accounts) => {
    if (accounts.length > 0) {
      callback(accounts[0])
    } else {
      callback(null)
    }
  })
}