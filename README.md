## Scoreboard

## Description

Scoreboard is a blockchain-powered dApp for tracking scores and game statistics. Add points, subtract points, record games, and maintain permanent score records all on the IOTA blockchain.

**Smart Contract**: [View on IOTA Explorer](https://explorer.iota.org/object/0x0ff1520c941ad97d0dcca52ea9aa2b90b2d8389c4223fdea10334cbe9f40d55d?network=testnet)

Scoreboard is designed as a **real-world, production-quality reference**: it combines a clean contract architecture with a modern React 19 UI, robust error handling, and wallet-native flows powered by the IOTA dApp Kit.

---

## Screenshot

![Contract Explorer Screenshot](image/screenshot/explorer.png)

---

## Explorer Link & Contract Address

- **Network**: Testnet
- **Package ID**: `0x0ff1520c941ad97d0dcca52ea9aa2b90b2d8389c4223fdea10334cbe9f40d55d`
- **Explorer**: [View on IOTA Explorer](https://explorer.iota.org/object/0x0ff1520c941ad97d0dcca52ea9aa2b90b2d8389c4223fdea10334cbe9f40d55d?network=testnet)


---

## How It Works

1. **Create Scoreboard**: Deploy the smart contract to create your score tracking system
2. **Add Points**: Use `add_points()` to increase your score
3. **Subtract Points**: Use `subtract_points()` to decrease your score
4. **Record Games**: Use `record_game()` to track games played

The scoreboard tracks:
- **Score**: Current total score
- **Games Played**: Number of games recorded

---

## Features

- 🏆 **Score Tracking**: Track points and scores
- 🎮 **Game Recording**: Record games played
- 🔒 **Secure Records**: Permanent score records on blockchain
- 📊 **Statistics**: Track performance over time
- ⚡ **Quick Updates**: Fast score updates
- 💰 **Low Cost**: Minimal transaction fees
- 🔍 **Transparent**: All scores are verifiable
- 🎯 **Competition**: Fair and transparent scoring

---

## Why Built on IOTA

- **Feeless or ultra-low fees**: frequent interactions remain affordable, even for granular user actions.
- **High throughput and scalability**: IOTA is engineered for high-volume transaction flows, ideal for interactive dApps.
- **Energy-efficient and future-proof**: sustainable consensus design makes it a strong foundation for long-lived applications.
- **Move-based safety model**: resource-oriented programming reduces entire classes of bugs and enforces strict ownership semantics.
- **Mature tooling**: IOTA dApp Kit, TypeScript SDKs, and modern RPCs make full-stack development fast and reliable.


MIT License – Built with ❤️ on IOTA

## 🚀 Quick Start

```bash
# Install dependencies
npm install --legacy-peer-deps

# Deploy the smart contract
npm run iota-deploy

# Start development server
npm run dev
```

## 🛠️ Technical Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **Blockchain**: IOTA Smart Contracts (Move)
- **Wallet**: IOTA dApp Kit
- **UI**: Radix UI, Tailwind CSS
- **State Management**: TanStack Query

## 🌐 Learn More

- [IOTA Documentation](https://wiki.iota.org/)
- [IOTA dApp Kit](https://github.com/iotaledger/dapp-kit)
- [Next.js Documentation](https://nextjs.org/docs)
- [Move Language](https://move-language.github.io/move/)
