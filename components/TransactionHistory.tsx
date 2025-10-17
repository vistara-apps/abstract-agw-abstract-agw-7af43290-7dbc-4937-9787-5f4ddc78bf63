'use client';

import { ClockIcon } from '@heroicons/react/24/outline';

export function TransactionHistory() {
  return (
    <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-lg">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center shadow-md">
          <ClockIcon className="w-6 h-6 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-white">Recent Activity</h2>
      </div>

      <div className="space-y-4">
        <div className="text-center py-12">
          <ClockIcon className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <p className="text-gray-400">No transactions yet</p>
          <p className="text-gray-500 text-sm mt-2">
            Your transaction history will appear here
          </p>
        </div>
      </div>

      <div className="mt-6 pt-6 border-t border-gray-700">
        <a
          href="https://explorer.testnet.abs.xyz"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-500 hover:text-blue-400 text-sm transition-colors"
        >
          View all transactions on Explorer →
        </a>
      </div>
    </div>
  );
}
