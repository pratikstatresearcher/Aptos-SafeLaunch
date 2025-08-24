import { AptosClient } from 'aptos';
import { NETWORK } from '../config';

const client = new AptosClient(NETWORK);

// Main trust score calculation function
export const calculateTrustScore = async (contractAddress) => {
  try {
    let score = 0;
    let factors = [];
    
    // Get contract resources from blockchain
    const resources = await client.getAccountResources(contractAddress);
    
    // 1. Liquidity Analysis (35 points)
    const liquidityScore = analyzeLiquidity(resources);
    score += liquidityScore.score;
    factors.push(...liquidityScore.factors);
    
    // 2. Security Analysis (30 points)
    const securityScore = analyzeSecurity(resources);
    score += securityScore.score;
    factors.push(...securityScore.factors);
    
    // 3. Team & Tokenomics (25 points)
    const tokenomicsScore = analyzeTokenomics(resources);
    score += tokenomicsScore.score;
    factors.push(...tokenomicsScore.factors);
    
    // 4. Activity & Age (10 points)
    const activityScore = analyzeActivity(contractAddress, resources);
    score += activityScore.score;
    factors.push(...activityScore.factors);
    
    return {
      score: Math.min(Math.max(score, 0), 100),
      factors,
      riskLevel: getRiskLevel(score),
      maxScore: 100
    };
    
  } catch (error) {
    return {
      score: 0,
      factors: ['Unable to analyze contract: ' + error.message],
      riskLevel: 'Very High Risk',
      maxScore: 100
    };
  }
};

// Liquidity Analysis (35 points)
const analyzeLiquidity = (resources) => {
  let score = 0;
  let factors = [];
  
  const hasLiquidityPool = resources.some(r => 
    r.type.includes('liquidity') || r.type.includes('pool') || r.type.includes('swap')
  );
  
  if (hasLiquidityPool) {
    score += 25;
    factors.push('Liquidity pool detected: +25');
    
    // Check if liquidity is locked
    const hasLock = resources.some(r => 
      r.type.includes('lock') || r.type.includes('time') || r.type.includes('vesting')
    );
    
    if (hasLock) {
      score += 10;
      factors.push('Liquidity lock mechanism: +10');
    }
  } else {
    factors.push('No liquidity pool found: -35');
  }
  
  return { score, factors };
};

// Security Analysis (30 points)
const analyzeSecurity = (resources) => {
  let score = 0;
  let factors = [];
  
  // Check for admin controls
  const hasAdmin = resources.some(r => 
    r.type.includes('admin') || r.type.includes('owner') || r.type.includes('capability')
  );
  
  if (hasAdmin) {
    score += 15;
    factors.push('Proper admin controls: +15');
  }
  
  // Check for pause functionality
  const hasPause = resources.some(r => r.type.includes('pause'));
  if (hasPause) {
    score += 10;
    factors.push('Emergency pause function: +10');
  }
  
  // Check for multi-sig or governance
  const hasGovernance = resources.some(r => 
    r.type.includes('governance') || r.type.includes('multisig') || r.type.includes('vote')
  );
  
  if (hasGovernance) {
    score += 5;
    factors.push('Governance mechanisms: +5');
  }
  
  return { score, factors };
};

// Tokenomics Analysis (25 points)
const analyzeTokenomics = (resources) => {
  let score = 0;
  let factors = [];
  
  // Check for vesting schedules
  const hasVesting = resources.some(r => 
    r.type.includes('vesting') || r.type.includes('schedule') || r.type.includes('linear')
  );
  
  if (hasVesting) {
    score += 15;
    factors.push('Team token vesting: +15');
  }
  
  // Check for token allocations
  const hasAllocation = resources.some(r => 
    r.type.includes('allocation') || r.type.includes('distribution') || r.type.includes('reward')
  );
  
  if (hasAllocation) {
    score += 10;
    factors.push('Clear token allocation: +10');
  }
  
  return { score, factors };
};

// Activity Analysis (10 points)
const analyzeActivity = async (contractAddress, resources) => {
  let score = 0;
  let factors = [];
  
  try {
    // Check if contract has been active
    const accountData = await client.getAccount(contractAddress);
    const accountAge = Date.now() / 1000 - parseInt(accountData.sequence_number);
    
    if (accountAge > 30 * 24 * 60 * 60) { // 30 days
      score += 10;
      factors.push('Contract active >30 days: +10');
    } else if (accountAge > 7 * 24 * 60 * 60) { // 7 days
      score += 5;
      factors.push('Contract active >7 days: +5');
    }
  } catch (error) {
    factors.push('New contract: +0');
  }
  
  return { score, factors };
};

// Determine risk level based on score
const getRiskLevel = (score) => {
  if (score >= 90) return 'Very Low Risk';
  if (score >= 75) return 'Low Risk';
  if (score >= 60) return 'Medium Risk';
  if (score >= 40) return 'High Risk';
  return 'Very High Risk';
};

// Mock project registration for demo
export const registerProject = async (name, contractAddress) => {
  return { 
    success: true, 
    message: `Project "${name}" analyzed successfully! Trust score calculated based on on-chain data.` 
  };
};