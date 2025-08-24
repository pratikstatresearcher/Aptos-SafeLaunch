**🚀 Aptos SafeLaunch**
Automated ICO Verification with On-Chain Trust Score
🌟 Vision

Aptos SafeLaunch is a decentralized due diligence platform built on the Aptos blockchain.
It enables fully automated ICO verification and assigns a transparent, unbiased Trust Score using smart contracts.

✨ Our Mission:

Build the trust layer for the Aptos DeFi ecosystem.

Prevent scams, rug pulls, and misleading promises.

Empower investors with research-backed, objective scoring.

**❌ Problem Statemen**t

🔴 ICOs lack transparency → investors face scams & fund loss.

Existing Solutions:

Auditing Firms (Certik, Hacken):

Involve manual testing, human intervention, and bias.

DexTools & Trackers:

Provide limited metrics, not fully automated or tamper-proof.

📚 Research evidence:

Academic studies highlight that manual reviews = inconsistency & bias,
increasing the probability of scams.

💡 Proposed Solution – Aptos SafeLaunch

✅ Smart-contract powered, fully automated verification.
✅ No human intervention, no bias.

🔍 Key Checks Performed

1️⃣ Liquidity Lock Verification – Is liquidity locked?
2️⃣ Duration of Locked Liquidity – For how long?
3️⃣ Team Token Vesting – Are team tokens vested?
4️⃣ Vesting Duration – What is the schedule?

**📊 Trust Score Methodology:**

Assigned automatically by smart contracts.

Uses Multivariate Analysis & Regression Analysis (from research papers) to define parameter weights.

Provides objective, statistical, and transparent scoring.
One thing to be noted that the community approval can be subjective.

🏗️ Project Structure
Frontend (React.js)

📂 /components – UI Components (Header, Hero, Features, Projects, WalletConnector, Footer)
📂 /utils – Blockchain interaction logic (contracts, trust score calculation)
📄 App.jsx – Main application entry
📄 config.js – Blockchain configuration

**Smart Contract (Move Language)**

📄 SafeLaunch.move – Core contract implementing verification & Trust Score logic
⚙️ Move.toml & config.yaml – Aptos config files
📂 build/safelaunch – Compiled contract output

⚙️ Installation & Setup
1️⃣ Clone the Repository
git clone https://github.com/your-username/aptos-safelaunch.git
cd aptos-safelaunch

2️⃣ Install Frontend Dependencies
cd SAFE... # frontend folder
npm install
npm start

3️⃣ Deploy Smart Contract
cd SAFE...CONTRACT
aptos move compile
aptos move publish --profile default

4️⃣ Connect Frontend & Contract

Update config.js with your deployed contract address.

Start frontend → fetches Trust Score data from Aptos blockchain.

🔄 How It Works (Flow)

Project submits ICO details

Smart contracts verify liquidity lock & vesting

Automated statistical scoring model runs

Trust Score stored on-chain, visible to all

Investors rely on bias-free, research-backed proof

📌 (Add diagram/screenshot here for clarity)

**🔮 Future Scope**

🌍 Expand beyond ICOs → NFT launches & DeFi protocols
⚡ Even Ethereum lacks a proper ICO verification system → Aptos can fill this global gap
🏆 If fully developed, Aptos can become the global leader in safe ICO launches
🤖 Integrate AI for smart contract audits & deeper analysis
🌐 Position Aptos as the universal trust layer for blockchain fundraising

📚 Research Foundation

This project is supported by academic research on:

ICO risk factors & scam detection

Statistical trust models in decentralized finance

Regression-based scoring methods for financial evaluation

🤝 Contributing

We welcome contributions!

🍴 Fork the repo

🌱 Create a feature branch

🚀 Submit a PR

📜 License

Licensed under the MIT License – free to use and adapt.

Photos: 
<img width="1900" height="976" alt="image" src="https://github.com/user-attachments/assets/be64663b-9d82-4173-bf9a-7ad704be052d" />
<img width="1891" height="958" alt="image" src="https://github.com/user-attachments/assets/f87c8db6-7999-4643-a753-f8e1856c5aaf" />

