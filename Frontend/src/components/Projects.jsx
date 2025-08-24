import React, { useState } from 'react';
import { FaUsers, FaMoneyBillWave, FaClock } from 'react-icons/fa';

const Projects = () => {
  const [activeTab, setActiveTab] = useState('live');

  const projects = {
    live: [
      {
        id: 1,
        name: "Ocean Protocol",
        description: "Decentralized data exchange protocol",
        raised: 350000,
        goal: 500000,
        investors: 1245,
        daysLeft: 12,
        verified: true
      },
      {
        id: 2,
        name: "Aptos NFTs",
        description: "Curated NFT marketplace on Aptos",
        raised: 220000,
        goal: 300000,
        investors: 876,
        daysLeft: 8,
        verified: true
      }
    ],
    upcoming: [
      {
        id: 3,
        name: "DeFi Yield",
        description: "Next-gen yield farming platform",
        goal: 750000,
        startDate: "2023-12-15",
        verified: false
      },
      {
        id: 4,
        name: "Web3 Social",
        description: "Decentralized social media platform",
        goal: 400000,
        startDate: "2023-12-20",
        verified: true
      }
    ],
    completed: [
      {
        id: 5,
        name: "Crypto Wallet",
        description: "Multi-chain wallet solution",
        raised: 500000,
        goal: 500000,
        investors: 2100,
        status: "Successful",
        roi: "42%"
      },
      {
        id: 6,
        name: "Blockchain Game",
        description: "Play-to-earn gaming platform",
        raised: 280000,
        goal: 300000,
        investors: 950,
        status: "Successful",
        roi: "28%"
      }
    ]
  };

  return (
    <section id="projects" className="projects">
      <div className="container">
        <div className="section-header">
          <h2>Featured Projects</h2>
          <p>Discover innovative projects launching on SafeLaunch</p>
        </div>
        
        <div className="projects-tabs">
          <button 
            className={activeTab === 'live' ? 'tab-active' : ''} 
            onClick={() => setActiveTab('live')}
          >
            Live Projects
          </button>
          <button 
            className={activeTab === 'upcoming' ? 'tab-active' : ''} 
            onClick={() => setActiveTab('upcoming')}
          >
            Upcoming
          </button>
          <button 
            className={activeTab === 'completed' ? 'tab-active' : ''} 
            onClick={() => setActiveTab('completed')}
          >
            Completed
          </button>
        </div>
        
        <div className="projects-grid">
          {projects[activeTab].map(project => (
            <div key={project.id} className="project-card">
              <div className="project-header">
                <h3>{project.name}</h3>
                {project.verified && <span className="verified-badge">Verified</span>}
              </div>
              <p className="project-description">{project.description}</p>
              
              {activeTab === 'live' && (
                <>
                  <div className="progress-container">
                    <div className="progress-bar">
                      <div 
                        className="progress-fill" 
                        style={{ width: `${(project.raised / project.goal) * 100}%` }}
                      ></div>
                    </div>
                    <div className="progress-stats">
                      <span>${project.raised.toLocaleString()}</span>
                      <span>${project.goal.toLocaleString()}</span>
                    </div>
                  </div>
                  
                  <div className="project-details">
                    <div className="detail">
                      <FaUsers />
                      <span>{project.investors} investors</span>
                    </div>
                    <div className="detail">
                      <FaClock />
                      <span>{project.daysLeft} days left</span>
                    </div>
                  </div>
                  
                  <button className="invest-button">View Details</button>
                </>
              )}
              
              {activeTab === 'upcoming' && (
                <>
                  <div className="project-details">
                    <div className="detail">
                      <FaMoneyBillWave />
                      <span>Goal: ${project.goal.toLocaleString()}</span>
                    </div>
                    <div className="detail">
                      <FaClock />
                      <span>Starts: {project.startDate}</span>
                    </div>
                  </div>
                  <button className="invest-button">Notify Me</button>
                </>
              )}
              
              {activeTab === 'completed' && (
                <>
                  <div className="progress-container">
                    <div className="progress-bar">
                      <div 
                        className="progress-fill" 
                        style={{ width: `${(project.raised / project.goal) * 100}%` }}
                      ></div>
                    </div>
                    <div className="progress-stats">
                      <span>${project.raised.toLocaleString()}</span>
                      <span>${project.goal.toLocaleString()}</span>
                    </div>
                  </div>
                  
                  <div className="project-details">
                    <div className="detail">
                      <span>Status: {project.status}</span>
                    </div>
                    <div className="detail">
                      <span>ROI: {project.roi}</span>
                    </div>
                  </div>
                  
                  <button className="invest-button">View Results</button>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;