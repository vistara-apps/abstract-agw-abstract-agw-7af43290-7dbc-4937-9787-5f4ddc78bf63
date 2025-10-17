'use client';

import { useAccount, useDisconnect } from 'wagmi';
import { ArrowRightOnRectangleIcon } from '@heroicons/react/24/outline';

export function Header() {
  const { address, isConnected } = useAccount();
  const { disconnect } = useDisconnect();

  return (
    <header className="bg-gray-800 border-b border-gray-700 shadow-lg">
      <div className="container mx-auto px-4 py-4 max-w-7xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center shadow-md">
              <span className="text-white font-bold text-xl">A</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Abstract AGW</h1>
              <p className="text-gray-400 text-sm">Global Wallet dApp</p>
            </div>
          </div>
          
          {isConnected && address && (
            <div className="flex items-center space-x-4">
              <div className="hidden md:block bg-gray-700 px-4 py-2 rounded-lg border border-gray-600">
                <p className="text-gray-400 text-xs mb-1">Connected Wallet</p>
                <p className="text-white font-mono text-sm">
                  {address.slice(0, 6)}...{address.slice(-4)}
                </p>
              </div>
              <button
                onClick={() => disconnect()}
                className="flex items-center space-x-2 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors shadow-md"
              >
                <ArrowRightOnRectangleIcon className="w-5 h-5" />
                <span className="hidden sm:inline">Disconnect</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
