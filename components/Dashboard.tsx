'use client';

import { useAccount, useBalance } from 'wagmi';
import { SendTransaction } from './SendTransaction';
import { TransactionHistory } from './TransactionHistory';
import { 
  WalletIcon, 
  CurrencyDollarIcon,
  ClockIcon 
} from '@heroicons/react/24/outline';

export function Dashboard() {
  const { address } = useAccount();
  const { data: balance } = useBalance({
    address: address,
  });

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">Dashboard</h1>
        <p className="text-gray-400">Manage your Abstract wallet and transactions</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center shadow-md">
              <WalletIcon className="w-6 h-6 text-white" />
            </div>
          </div>
          <p className="text-gray-400 text-sm mb-1">Wallet Address</p>
          <p className="text-white font-mono text-sm break-all">
            {address}
          </p>
        </div>

        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center shadow-md">
              <CurrencyDollarIcon className="w-6 h-6 text-white" />
            </div>
          </div>
          <p className="text-gray-400 text-sm mb-1">Balance</p>
          <p className="text-white text-2xl font-bold">
            {balance ? `${parseFloat(balance.formatted).toFixed(4)} ${balance.symbol}` : '0.0000 ETH'}
          </p>
        </div>

        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center shadow-md">
              <ClockIcon className="w-6 h-6 text-white" />
            </div>
          </div>
          <p className="text-gray-400 text-sm mb-1">Network</p>
          <p className="text-white text-lg font-semibold">Abstract Testnet</p>
          <p className="text-gray-500 text-sm">Chain ID: 11124</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <SendTransaction />
        <TransactionHistory />
      </div>
    </div>
  );
}
