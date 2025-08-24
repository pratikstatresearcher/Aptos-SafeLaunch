import React, { useState, useEffect } from 'react';
import { AptosClient } from 'aptos';
import { CONTRACT_ADDRESS, NETWORK, WALLET_CONFIG } from '../config';
import { calculateTrustScore, registerProject } from '../utils/trustScore';

const WalletConnector = () => {
  const [account, setAccount] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(false);
  const [projectName, setProjectName] = useState('');
  const [projectAddress, setProjectAddress] = useState('');
  const [trustScore, setTrustScore] = useState(null);
  const [calculatingScore, setCalculatingScore] = useState(false);

  const client = new AptosClient(NETWORK);

  // Check if Petra wallet is installed
  const isPetraInstalled = () => {
    return typeof window.aptos !== 'undefined';
  };

  // Connect to Petra wallet
  const connectWallet = async () => {
    if (typeof window === 'undefined') {
      alert('Please open in a browser');
      return;
    }

    if (typeof window.aptos === 'undefined') {
      alert('Please install Petra wallet first!');
      window.open('https://petra.app/', '_blank');
      return;
    }

    try {
      const connected = await window.aptos.isConnected();
      
      if (connected) {
        const account = await window.aptos.account();
        setAccount(account.address);
        setIsConnected(true);
      } else {
        const response = await window.aptos.connect();
        setAccount(response.address);
        setIsConnected(true);
        localStorage.setItem('walletConnected', 'true');
      }
    } catch (error) {
      console.error('Connection failed:', error);
      alert('Failed to connect wallet. Please make sure Petra is unlocked.');
    }
  };

  // Disconnect wallet
  const disconnectWallet = async () => {
    try {
      await window.aptos.disconnect();
      setAccount(null);
      setIsConnected(false);
      localStorage.removeItem('walletConnected');
    } catch (error) {
      console.error('Disconnection failed:', error);
    }
  };

  // Fetch account resources
  const fetchResources = async () => {
    if (!account) return;
    
    setLoading(true);
    try {
      const accountResources = await client.getAccountResources(account);
      setResources(accountResources);
      console.log('Account resources:', accountResources);
    } catch (error) {
      console.error('Error fetching resources:', error);
    }
    setLoading(false);
  };

  // Register project
  const handleRegisterProject = async () => {
    if (!isConnected) {
      alert('Please connect your wallet first!');
      return;
    }

    if (!projectName || !projectAddress) {
      alert('Please enter both project name and contract address');
      return;
    }

    setLoading(true);
    try {
      const result = await registerProject(projectName, projectAddress);
      alert(result.message);
      
      if (result.success) {
        setProjectName('');
        setProjectAddress('');
      }
    } catch (error) {
      console.error('Error registering project:', error);
      alert('Failed to register project: ' + error.message);
    }
    setLoading(false);
  };

  // Check if project exists
  const checkProjectExists = async () => {
    if (!projectAddress) {
      alert('Please enter a contract address');
      return;
    }

    try {
      const response = await client.view({
        function: `${CONTRACT_ADDRESS}::safelaunch::project_exists`,
        arguments: [projectAddress],
        type_arguments: [],
      });
      
      if (response[0]) {
        alert('Project is registered on SafeLaunch!');
      } else {
        alert('Project is NOT registered yet');
      }
    } catch (error) {
      console.error('Error checking project:', error);
      alert('Error checking project existence');
    }
  };

  // Calculate trust score
  const calculateTrustScoreForProject = async () => {
    if (!projectAddress) {
      alert('Please enter a contract address first');
      return;
    }

    setCalculatingScore(true);
    try {
      const scoreData = await calculateTrustScore(projectAddress);
      setTrustScore(scoreData);
    } catch (error) {
      alert('Error calculating trust score: ' + error.message);
    }
    setCalculatingScore(false);
  };

  // Check if wallet was previously connected
  useEffect(() => {
    const previouslyConnected = localStorage.getItem('walletConnected');
    if (previouslyConnected && isPetraInstalled()) {
      connectWallet();
    }
  }, []);

  return (
    <div className="wallet-connector">
      <div className="container">
        <div className="connector-card">
          <h3>Wallet Connection</h3>
          
          {!isConnected ? (
            <div className="connect-section">
              <p>Connect your wallet to interact with SafeLaunch projects</p>
              <button onClick={connectWallet} className="connect-button">
                Connect Petra Wallet
              </button>
              <p className="wallet-help">
                Don't have Petra? <a href="https://petra.app/" target="_blank" rel="noopener noreferrer">Download here</a>
              </p>
            </div>
          ) : (
            <div className="wallet-info">
              <div className="wallet-header">
                <h4>Connected Wallet</h4>
                <button onClick={disconnectWallet} className="disconnect-button">Disconnect</button>
              </div>
              
              <div className="account-details">
                <p>
                  <strong>Address:</strong> 
                  <span className="address">{account.slice(0, 8)}...{account.slice(-6)}</span>
                </p>
                
                <button onClick={fetchResources} disabled={loading} className="fetch-button">
                  {loading ? 'Loading...' : 'Fetch My Resources'}
                </button>
                
                {resources.length > 0 && (
                  <div className="resources-list">
                    <h5>Your Resources:</h5>
                    <div className="resources-container">
                      {resources.slice(0, 5).map((resource, index) => (
                        <div key={index} className="resource-item">
                          <code>{resource.type}</code>
                        </div>
                      ))}
                      {resources.length > 5 && <p>...and {resources.length - 5} more</p>}
                    </div>
                  </div>
                )}

                {/* Project Registration Section */}
                <div className="project-registration">
                  <h4>Register & Analyze Project</h4>
                  <div className="form-group">
                    <input
                      type="text"
                      placeholder="Project Name"
                      value={projectName}
                      onChange={(e) => setProjectName(e.target.value)}
                      disabled={loading || calculatingScore}
                    />
                  </div>
                  <div className="form-group">
                    <input
                      type="text"
                      placeholder="Contract Address (0x...)"
                      value={projectAddress}
                      onChange={(e) => setProjectAddress(e.target.value)}
                      disabled={loading || calculatingScore}
                    />
                  </div>
                  <div className="button-group">
                    <button onClick={handleRegisterProject} disabled={loading || calculatingScore} className="register-btn">
                      {loading ? 'Registering...' : 'Register Project'}
                    </button>
                    <button onClick={checkProjectExists} disabled={loading || calculatingScore} className="check-btn">
                      Check Project
                    </button>
                    <button onClick={calculateTrustScoreForProject} disabled={calculatingScore || !projectAddress} className="score-btn">
                      {calculatingScore ? 'Analyzing...' : 'Trust Score'}
                    </button>
                  </div>

                  {/* Trust Score Display */}
                  {trustScore && (
                    <div className="trust-score-result">
                      <div className="score-header">
                        <h4>Trust Score: {trustScore.score}/100</h4>
                        <span className={`risk-badge ${trustScore.riskLevel.toLowerCase().replace(' ', '-')}`}>
                          {trustScore.riskLevel}
                        </span>
                      </div>
                      
                      <div className="score-breakdown">
                        <h5>Score Breakdown:</h5>
                        {trustScore.factors.map((factor, index) => (
                          <div key={index} className="factor-item">
                            <span className="factor-icon">•</span>
                            <span className="factor-text">{factor}</span>
                          </div>
                        ))}
                      </div>
                      
                      <div className="score-summary">
                        <p><strong>Overall Risk:</strong> {trustScore.riskLevel}</p>
                        {trustScore.score >= 70 ? (
                          <p className="positive">✅ This project appears trustworthy</p>
                        ) : trustScore.score >= 40 ? (
                          <p className="warning">⚠️ Exercise caution with this project</p>
                        ) : (
                          <p className="negative">❌ High risk detected</p>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WalletConnector;