import React, { useState } from 'react'
import { sendTransaction } from '../utils/blockchain'

const SendTokens = ({ walletData }) => {
  const [formData, setFormData] = useState({
    toAddress: '',
    amount: '',
    description: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [txHash, setTxHash] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')
    setTxHash('')

    if (!walletData) {
      setError('Please connect your wallet first')
      setLoading(false)
      return
    }

    try {
      const tx = await sendTransaction(
        walletData.signer,
        formData.toAddress,
        formData.amount,
        formData.description
      )

      setSuccess('Transaction sent! Waiting for confirmation...')
      setTxHash(tx.hash)

      const receipt = await tx.wait()
      setSuccess(`Transaction confirmed! Block: ${receipt.blockNumber}`)
      
      setFormData({
        toAddress: '',
        amount: '',
        description: ''
      })

    } catch (err) {
      setError(err.message || 'Transaction failed')
    } finally {
      setLoading(false)
    }
  }

  if (!walletData) {
    return (
      <div className="send-tokens">
        <h3>Send Tokens</h3>
        <p>Please connect your wallet first to send tokens.</p>
      </div>
    )
  }

  return (
    <div className="send-tokens">
      <h3>Send ETH</h3>
      <p>Send Sepolia ETH to any Ethereum address securely</p>

      <div className="current-balance">
        Current Balance: <strong>{parseFloat(walletData.balance).toFixed(4)} ETH</strong>
      </div>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      <form onSubmit={handleSubmit} className="send-form">
        <div className="form-group">
          <label>Recipient Address</label>
          <input
            type="text"
            name="toAddress"
            value={formData.toAddress}
            onChange={handleChange}
            required
            placeholder="0x..."
            pattern="^0x[a-fA-F0-9]{40}$"
            title="Enter a valid Ethereum address"
          />
        </div>

        <div className="form-group">
          <label>Amount (ETH)</label>
          <input
            type="number"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            required
            step="0.001"
            min="0.001"
            max={walletData.balance}
            placeholder="0.00"
          />
          <small>Max: {parseFloat(walletData.balance).toFixed(4)} ETH</small>
        </div>

        <div className="form-group">
          <label>Description (Optional)</label>
          <input
            type="text"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Payment for services"
          />
        </div>

        <button 
          type="submit" 
          className="send-btn"
          disabled={loading}
        >
          {loading ? 'Sending...' : 'Send ETH'}
        </button>
      </form>

      {txHash && (
        <div className="transaction-link">
          <a 
            href={`https://sepolia.etherscan.io/tx/${txHash}`} 
            target="_blank" 
            rel="noopener noreferrer"
          >
            View transaction on Etherscan
          </a>
        </div>
      )}
    </div>
  )
}

export default SendTokens