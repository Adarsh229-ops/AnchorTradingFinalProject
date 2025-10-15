import React, { useState } from 'react'
import WalletConnect from './WalletConnect'
import SendTokens from './SendTokens'
import Analytics from './Analytics'

const Dashboard = ({ user }) => {
  const [walletData, setWalletData] = useState(null)
  const [activeTab, setActiveTab] = useState('wallet')

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <p>Welcome back, {user?.username}! Manage your decentralized transactions.</p>
      </div>

      <div className="dashboard-tabs">
        <button 
          className={activeTab === 'wallet' ? 'tab-active' : ''}
          onClick={() => setActiveTab('wallet')}
        >
          💼 Wallet
        </button>
        <button 
          className={activeTab === 'send' ? 'tab-active' : ''}
          onClick={() => setActiveTab('send')}
        >
          🔄 Send Tokens
        </button>
        <button 
          className={activeTab === 'analytics' ? 'tab-active' : ''}
          onClick={() => setActiveTab('analytics')}
        >
          📊 Analytics
        </button>
      </div>

      <div className="dashboard-content">
        {activeTab === 'wallet' && (
          <WalletConnect 
            walletData={walletData} 
            setWalletData={setWalletData} 
          />
        )}
        
        {activeTab === 'send' && (
          <SendTokens 
            walletData={walletData}
          />
        )}
        
        {activeTab === 'analytics' && (
          <Analytics 
            walletData={walletData}
          />
        )}
      </div>
    </div>
  )
}

export default Dashboard