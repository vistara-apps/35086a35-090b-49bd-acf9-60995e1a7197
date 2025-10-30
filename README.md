# EthosPress - Decentralized Content Platform

A modern Web3 content publishing platform built on Binance Smart Chain with B402 gasless micropayments.

## Features

- 🔐 **Decentralized Publishing**: Authors maintain full control of their content
- 💰 **B402 Micropayments**: Zero gas fees for readers using B402 standard
- 🌐 **BSC Network**: Low-cost transactions on Binance Smart Chain
- 📝 **Content Gating**: Smart contract-based access control
- 💎 **Fair Monetization**: Direct payments to authors with transparent fees
- 🎨 **Modern UI**: Sleek, responsive design with Tailwind CSS

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Web3**: Wagmi, Viem, Ethers.js v6
- **Wallet**: RainbowKit
- **Blockchain**: Binance Smart Chain (BSC)
- **Payments**: B402 Standard (gasless micropayments)
- **Styling**: Tailwind CSS

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

4. Connect your wallet (MetaMask, Trust Wallet, etc.) to BSC Mainnet

## How It Works

### For Authors
1. Connect your BSC wallet
2. Navigate to "Publish" and create your article
3. Set your price in USD1 tokens
4. Content is stored on IPFS, metadata on BSC
5. Earn directly from readers with 95% revenue share

### For Readers
1. Browse available articles
2. Click "Unlock Article" to pay with B402
3. Zero gas fees - facilitator covers all costs
4. Instant access to premium content
5. Payment goes directly to the author

## B402 Micropayments

EthosPress uses the B402 standard for gasless payments:
- **Zero gas fees** for users
- **Instant transactions** on BSC
- **Secure** EIP-712 signed messages
- **Efficient** facilitator-based settlement

## Smart Contracts

The platform uses several smart contracts:
- **ArticleRegistry**: Stores article metadata and pricing
- **PaymentGateway**: Handles B402 payment verification
- **AuthorEarnings**: Manages royalty distribution

## License

MIT
