import React from 'react';
import { FaShieldAlt, FaChartLine, FaLock, FaCheckCircle } from 'react-icons/fa';

const Features = () => {
  const features = [
    {
      icon: <FaShieldAlt />,
      title: "Project Verification",
      description: "Every project undergoes rigorous verification with on-chain proof of legitimacy."
    },
    {
      icon: <FaChartLine />,
      title: "Transparent Tracking",
      description: "Monitor fund allocation and project progress in real-time through our dashboard."
    },
    {
      icon: <FaLock />,
      title: "Secure Escrow",
      description: "Funds are held in secure smart contracts until project milestones are achieved."
    },
    {
      icon: <FaCheckCircle />,
      title: "Community Governance",
      description: "Token holders participate in project approvals and key platform decisions."
    }
  ];

  return (
    <section id="features" className="features">
      <div className="container">
        <div className="section-header">
          <h2>Why Choose SafeLaunch</h2>
          <p>We provide a comprehensive trust layer for Web 3.0 project launches</p>
        </div>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;