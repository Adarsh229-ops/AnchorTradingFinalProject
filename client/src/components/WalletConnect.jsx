import React, { useState, useEffect } from 'react'
import { connectWallet, getWalletBalance } from '../utils/blockchain'

const WalletConnect = ({ walletData, setWalletData }) => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleConnectWallet = async () => {
    setLoading(true)
    setError('')
    
    try {
      const wallet = await connectWallet()
      setWalletData(wallet)
      
      localStorage.setItem('anchortrading_wallet', JSON.stringify({
        address: wallet.address,
        connected: true
      }))
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const refreshBalance = async () => {
    if (!walletData?.address) return
    
    try {
      const balance = await getWalletBalance(walletData.address)
      setWalletData(prev => ({
        ...prev,
        balance
      }))
    } catch (err) {
      setError('Failed to refresh balance')
    }
  }

  useEffect(() => {
    const storedWallet = localStorage.getItem('anchortrading_wallet')
    if (storedWallet) {
      const walletInfo = JSON.parse(storedWallet)
      if (walletInfo.connected) {
        handleConnectWallet()
      }
    }
  }, [])

  return (
    <div className="wallet-connect">
      <h3>Wallet Connection</h3>
      
      {!walletData ? (
        <div className="wallet-disconnected">
          <p>Connect your MetaMask wallet to start using AnchorTrading</p>
          <button 
            onClick={handleConnectWallet}
            disabled={loading}
            className="connect-btn"
          >
            {loading ? 'Connecting...' : 'Connect MetaMask'}
          </button>
          {error && <div className="error-message">{error}</div>}
        </div>
      ) : (
        <div className="wallet-connected">
          <div className="wallet-info">
            <div className="info-item">
              <label>Address:</label>
              <span className="address">{walletData.address}</span>
            </div>
            <div className="info-item">
              <label>Balance:</label>
              <span className="balance">
                {parseFloat(walletData.balance).toFixed(4)} ETH
                <button onClick={refreshBalance} className="refresh-btn">
                  🔄
                </button>
              </span>
            </div>
            <div className="info-item">
              <label>Network:</label>
              <span className="network">Sepolia Testnet</span>
            </div>
          </div>
          
          <div className="wallet-actions">
            <button 
              onClick={() => window.open(`https://sepolia.etherscan.io/address/${walletData.address}`, '_blank')}
              className="action-btn"
            >
              View on Etherscan
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default WalletConnect