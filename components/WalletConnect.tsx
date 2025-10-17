'use client';

import { useConnect } from 'wagmi';
import { useState } from 'react';
import { 
  WalletIcon, 
  ShieldCheckIcon, 
  BoltIcon,
  UserGroupIcon 
} from '@heroicons/react/24/outline';

export function WalletConnect() {
  const { connect, connectors, isPending } = useConnect();
  const [error, setError] = useState<string | null>(null);

  const handleConnect = async () => {
    try {
      setError(null);
      const connector = connectors[0];
      if (connector) {
        await connect({ connector });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to connect wallet');
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-white mb-4">
          Welcome to Abstract AGW
        </h1>
        <p className="text-xl text-gray-400 mb-2">
          Your Global Wallet for the Abstract Ecosystem
        </p>
        <p className="text-gray-500">
          Built on ZK Stack • Designed for 100M+ Users
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-12">
        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-lg">
          <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mb-4 shadow-md">
            <ShieldCheckIcon className="w-7 h-7 text-white" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">
            Native Account Abstraction
          </h3>
          <p className="text-gray-400">
            Smart contract wallet with gasless transactions and seamless UX
          </p>
        </div>

        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-lg">
          <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mb-4 shadow-md">
            <BoltIcon className="w-7 h-7 text-white" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">
            One Account, All Apps
          </h3>
          <p className="text-gray-400">
            Sign up once and use your wallet across all Abstract applications
          </p>
        </div>

        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-lg">
          <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mb-4 shadow-md">
            <WalletIcon className="w-7 h-7 text-white" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">
            Social Login Support
          </h3>
          <p className="text-gray-400">
            Connect with email, Google, Apple, or passkeys - no seed phrases
          </p>
        </div>

        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-lg">
          <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mb-4 shadow-md">
            <UserGroupIcon className="w-7 h-7 text-white" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">
            Massive Scale
          </h3>
          <p className="text-gray-400">
            Built to support 100M+ users with enterprise-grade infrastructure
          </p>
        </div>
      </div>

      <div className="bg-gray-800 p-8 rounded-xl border border-gray-700 shadow-xl text-center">
        <h2 className="text-2xl font-bold text-white mb-4">
          Connect Your Abstract Wallet
        </h2>
        <p className="text-gray-400 mb-6">
          Get started with Abstract Global Wallet in seconds
        </p>
        
        <button
          onClick={handleConnect}
          disabled={isPending}
          className="bg-blue-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-600 disabled:bg-gray-600 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
        >
          {isPending ? 'Connecting...' : 'Connect Abstract Wallet'}
        </button>

        {error && (
          <div className="mt-4 bg-red-500 bg-opacity-10 border border-red-500 text-red-500 px-4 py-3 rounded-lg">
            <p className="text-sm">{error}</p>
          </div>
        )}

        <div className="mt-6 pt-6 border-t border-gray-700">
          <p className="text-gray-500 text-sm">
            Chain ID: 11124 • Abstract Testnet
          </p>
        </div>
      </div>
    </div>
  );
}
