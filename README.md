# Abstract AGW Production dApp

A production-ready Next.js application built with Abstract Global Wallet (AGW) integration, designed to scale to 100M+ users.

## Features

- ✅ Abstract Global Wallet (AGW) integration
- ✅ Native account abstraction with smart contract wallets
- ✅ Social login support (email, Google, Apple, passkeys)
- ✅ Gasless transactions via account abstraction
- ✅ Send ETH transactions on Abstract Testnet
- ✅ Real-time balance tracking
- ✅ Transaction history and block explorer integration
- ✅ Modern, responsive UI with Tailwind CSS
- ✅ Production-ready error handling
- ✅ Optimized for 100M+ users with React Query caching

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **React**: React 19
- **Blockchain**: Abstract Testnet (Chain ID: 11124)
- **Wallet**: Abstract Global Wallet (AGW)
- **Web3 Libraries**: Wagmi v2, Viem v2
- **State Management**: React Query
- **Styling**: Tailwind CSS (standard classes only)
- **Icons**: Heroicons
- **TypeScript**: Full type safety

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

## Abstract Testnet Details

- **Chain ID**: 11124
- **RPC URL**: https://api.testnet.abs.xyz
- **Block Explorer**: https://explorer.testnet.abs.xyz
- **Network**: ZK Stack with native account abstraction

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Home page
│   ├── providers.tsx       # AGW and React Query providers
│   └── globals.css         # Tailwind CSS imports
├── components/
│   ├── Header.tsx          # App header with wallet info
│   ├── Footer.tsx          # App footer
│   ├── WalletConnect.tsx   # Wallet connection UI
│   ├── Dashboard.tsx       # Main dashboard
│   ├── SendTransaction.tsx # Send ETH transactions
│   └── TransactionHistory.tsx # Transaction history
└── package.json            # Dependencies
```

## Key Features

### Abstract Global Wallet Integration
- One account works across all Abstract applications
- No seed phrases required
- Social login support
- Smart contract wallet with account abstraction

### Scalability (100M+ Users)
- React Query for efficient data caching
- Optimized bundle size
- Proper error boundaries
- SEO optimization with Next.js metadata

### Production Ready
- TypeScript for type safety
- ESLint configuration
- Error handling throughout
- Responsive design
- Standard Tailwind CSS classes only

## Building for Production

```bash
npm run build
npm start
```

## License

MIT
