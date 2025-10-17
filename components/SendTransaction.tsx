'use client';

import { useState } from 'react';
import { useSendTransaction, useWaitForTransactionReceipt } from 'wagmi';
import { parseEther } from 'viem';
import { PaperAirplaneIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

export function SendTransaction() {
  const [to, setTo] = useState('');
  const [amount, setAmount] = useState('');
  const [error, setError] = useState<string | null>(null);

  const { data: hash, sendTransaction, isPending } = useSendTransaction();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    try {
      if (!to || !amount) {
        setError('Please fill in all fields');
        return;
      }

      sendTransaction({
        to: to as `0x${string}`,
        value: parseEther(amount),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Transaction failed');
    }
  };

  const resetForm = () => {
    setTo('');
    setAmount('');
    setError(null);
  };

  return (
    <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-lg">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center shadow-md">
          <PaperAirplaneIcon className="w-6 h-6 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-white">Send Transaction</h2>
      </div>

      {isSuccess ? (
        <div className="bg-green-500 bg-opacity-10 border border-green-500 rounded-lg p-6 text-center">
          <CheckCircleIcon className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-green-500 mb-2">Transaction Sent!</h3>
          <p className="text-gray-400 text-sm mb-4">Your transaction has been confirmed</p>
          <a
            href={`https://explorer.testnet.abs.xyz/tx/${hash}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 hover:text-blue-400 text-sm break-all"
          >
            View on Explorer
          </a>
          <button
            onClick={resetForm}
            className="mt-4 w-full bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
          >
            Send Another
          </button>
        </div>
      ) : (
        <form onSubmit={handleSend} className="space-y-4">
          <div>
            <label className="block text-gray-400 text-sm mb-2">
              Recipient Address
            </label>
            <input
              type="text"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              placeholder="0x..."
              className="w-full bg-gray-700 text-white px-4 py-3 rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-gray-400 text-sm mb-2">
              Amount (ETH)
            </label>
            <input
              type="text"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.0"
              className="w-full bg-gray-700 text-white px-4 py-3 rounded-lg border border-gray-600 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {error && (
            <div className="bg-red-500 bg-opacity-10 border border-red-500 text-red-500 px-4 py-3 rounded-lg">
              <p className="text-sm">{error}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={isPending || isConfirming}
            className="w-full bg-blue-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-600 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors shadow-md"
          >
            {isPending || isConfirming ? 'Processing...' : 'Send Transaction'}
          </button>

          {hash && isConfirming && (
            <div className="bg-blue-500 bg-opacity-10 border border-blue-500 text-blue-500 px-4 py-3 rounded-lg">
              <p className="text-sm">Waiting for confirmation...</p>
            </div>
          )}
        </form>
      )}
    </div>
  );
}
