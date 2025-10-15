import React, { useState, useEffect, useCallback } from 'react'
import { getTransactionHistory } from '../utils/blockchain'

const Analytics = ({ walletData }) => {
  const [transactions, setTransactions] = useState([])
  const [loading, setLoading] = useState(false)
  const [stats, setStats] = useState({
    totalSent: 0,
    totalReceived: 0,
    transactionCount: 0
  })

  // Wrap loadTransactions in useCallback to prevent infinite re-renders
  const loadTransactions = useCallback(async () => {
    if (!walletData?.address) return
    
    setLoading(true)
    try {
      const txHistory = await getTransactionHistory(walletData.address)
      setTransactions(txHistory)

      const sent = txHistory
        .filter(tx => tx.from.toLowerCase() === walletData.address.toLowerCase())
        .reduce((sum, tx) => sum + parseFloat(tx.amount), 0)
      
      const received = txHistory
        .filter(tx => tx.to.toLowerCase() === walletData.address.toLowerCase())
        .reduce((sum, tx) => sum + parseFloat(tx.amount), 0)

      setStats({
        totalSent: sent,
        totalReceived: received,
        transactionCount: txHistory.length
      })
    } catch (error) {
      console.error('Error loading transactions:', error)
    } finally {
      setLoading(false)
    }
  }, [walletData]) // Add walletData as dependency

  useEffect(() => {
    loadTransactions()
  }, [loadTransactions]) // Now useCallback makes this safe

  if (!walletData) {
    return (
      <div className="analytics">
        <h3>Transaction Analytics</h3>
        <p>Connect your wallet to view transaction history.</p>
      </div>
    )
  }

  return (
    <div className="analytics">
      <h3>Transaction Analytics</h3>
      
      <div className="stats-grid">
        <div className="stat-card">
          <h4>Total Transactions</h4>
          <p className="stat-number">{stats.transactionCount}</p>
        </div>
        <div className="stat-card">
          <h4>Total Sent</h4>
          <p className="stat-number">{stats.totalSent.toFixed(4)} ETH</p>
        </div>
        <div className="stat-card">
          <h4>Total Received</h4>
          <p className="stat-number">{stats.totalReceived.toFixed(4)} ETH</p>
        </div>
      </div>

      <div className="transaction-history">
        <div className="section-header">
          <h4>Transaction History</h4>
          <button onClick={loadTransactions} disabled={loading}>
            {loading ? 'Refreshing...' : 'Refresh'}
          </button>
        </div>

        {loading ? (
          <p>Loading transactions...</p>
        ) : transactions.length === 0 ? (
          <p>No transactions found</p>
        ) : (
          <div className="transactions-list">
            {transactions.map((tx, index) => (
              <div key={index} className="transaction-item">
                <div className="tx-main">
                  <div className="tx-direction">
                    {tx.from.toLowerCase() === walletData.address.toLowerCase() ? 
                      'Sent' : 'Received'
                    }
                  </div>
                  <div className="tx-amount">
                    {parseFloat(tx.amount).toFixed(4)} ETH
                  </div>
                </div>
                <div className="tx-details">
                  <div className="tx-address">
                    {tx.from.toLowerCase() === walletData.address.toLowerCase() ? 
                      `To: ${tx.to.substring(0, 8)}...${tx.to.substring(tx.to.length - 6)}` : 
                      `From: ${tx.from.substring(0, 8)}...${tx.from.substring(tx.from.length - 6)}`
                    }
                  </div>
                  <div className="tx-description">
                    {tx.description || 'No description'}
                  </div>
                  <div className="tx-time">
                    {tx.timestamp.toLocaleString()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Analytics