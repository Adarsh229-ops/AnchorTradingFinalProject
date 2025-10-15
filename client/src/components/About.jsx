import React from 'react'

const About = () => {
  return (
    <div className="about">
      <div className="about-hero">
        <h1>About AnchorTrading</h1>
        <p className="hero-subtitle">
          Empowering financial privacy through blockchain technology
        </p>
      </div>

      <div className="about-content">
        <section className="about-section">
          <h2>What is Blockchain?</h2>
          <p>
            Blockchain is a decentralized, distributed ledger technology that records 
            transactions across many computers in such a way that the registered 
            transactions cannot be altered retroactively. This creates a permanent 
            and transparent record of all transactions that is secure, tamper-proof, 
            and accessible to all participants in the network.
          </p>
        </section>

        <section className="about-section">
          <h2>How AnchorTrading Ensures Privacy & Security</h2>
          <div className="features-grid">
            <div className="feature-card">
              <h3>🔒 Decentralized Architecture</h3>
              <p>
                Unlike traditional financial systems that rely on central authorities, 
                AnchorTrading operates on a decentralized network. Your financial data 
                is not stored on any single server, eliminating single points of failure 
                and reducing vulnerability to attacks.
              </p>
            </div>
            
            <div className="feature-card">
              <h3>🛡️ Cryptographic Security</h3>
              <p>
                All transactions are secured using advanced cryptographic techniques. 
                Each transaction is digitally signed and verified by the network, 
                ensuring that only you can authorize transfers from your wallet.
              </p>
            </div>
            
            <div className="feature-card">
              <h3>🌐 Transparent Yet Private</h3>
              <p>
                While transaction data is publicly verifiable on the blockchain, 
                your personal identity remains private. Wallet addresses don't 
                inherently reveal identity information, providing pseudonymity 
                while maintaining transparency.
              </p>
            </div>
            
            <div className="feature-card">
              <h3>💾 Local Data Storage</h3>
              <p>
                Your account information and preferences are stored locally in your 
                browser, giving you full control over your data. We don't maintain 
                centralized databases of user information.
              </p>
            </div>
          </div>
        </section>

        <section className="about-section">
          <h2>Why Decentralized Systems Are Safer</h2>
          <div className="comparison">
            <div className="system-type">
              <h3>Traditional Centralized Systems</h3>
              <ul>
                <li>❌ Single point of failure</li>
                <li>❌ Vulnerable to data breaches</li>
                <li>❌ Subject to censorship</li>
                <li>❌ User data controlled by corporations</li>
                <li>❌ Limited transparency</li>
              </ul>
            </div>
            
            <div className="system-type">
              <h3>Decentralized Blockchain Systems</h3>
              <ul>
                <li>✅ No single point of failure</li>
                <li>✅ Tamper-proof records</li>
                <li>✅ Censorship-resistant</li>
                <li>✅ User-controlled data</li>
                <li>✅ Full transparency</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="about-section">
          <h2>Our Vision</h2>
          <p>
            At AnchorTrading, we believe that financial privacy is a fundamental right. 
            Our platform demonstrates how blockchain technology can create a more secure, 
            transparent, and user-empowered financial ecosystem. By leveraging the 
            Ethereum Sepolia testnet, we provide a safe environment to experience the 
            benefits of decentralized finance without risking real assets.
          </p>
          <p>
            Join us in exploring the future of secure, private, and decentralized 
            financial transactions.
          </p>
        </section>
      </div>
    </div>
  )
}

export default About