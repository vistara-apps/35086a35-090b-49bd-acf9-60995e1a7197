'use client';

import { useAccount } from 'wagmi';
import { useState } from 'react';
import { 
  DocumentTextIcon, 
  CurrencyDollarIcon, 
  ChartBarIcon,
  CheckCircleIcon 
} from '@heroicons/react/24/solid';

export function AuthorDashboard() {
  const { address, isConnected } = useAccount();
  const [claiming, setClaiming] = useState(false);
  const [claimed, setClaimed] = useState(false);

  // Mock data
  const stats = {
    totalArticles: 12,
    totalEarnings: '45.678',
    pendingEarnings: '12.345',
    totalReads: 1234,
  };

  const handleClaim = async () => {
    setClaiming(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setClaiming(false);
    setClaimed(true);
    setTimeout(() => setClaimed(false), 3000);
  };

  if (!isConnected) {
    return (
      <div className="bg-surface rounded-lg p-8 text-center border border-gray-800">
        <h2 className="text-2xl font-bold mb-4 text-textLight">Connect Your Wallet</h2>
        <p className="text-gray-400">Please connect your wallet to view your dashboard</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-surface rounded-lg p-6 border border-gray-800">
          <div className="flex items-center justify-between mb-2">
            <DocumentTextIcon className="h-8 w-8 text-accent" />
          </div>
          <p className="text-gray-400 text-sm">Total Articles</p>
          <p className="text-3xl font-bold text-textLight">{stats.totalArticles}</p>
        </div>

        <div className="bg-surface rounded-lg p-6 border border-gray-800">
          <div className="flex items-center justify-between mb-2">
            <CurrencyDollarIcon className="h-8 w-8 text-green-400" />
          </div>
          <p className="text-gray-400 text-sm">Total Earnings</p>
          <p className="text-3xl font-bold text-textLight">{stats.totalEarnings} USD1</p>
        </div>

        <div className="bg-surface rounded-lg p-6 border border-gray-800">
          <div className="flex items-center justify-between mb-2">
            <CurrencyDollarIcon className="h-8 w-8 text-accent" />
          </div>
          <p className="text-gray-400 text-sm">Pending Earnings</p>
          <p className="text-3xl font-bold text-accent">{stats.pendingEarnings} USD1</p>
        </div>

        <div className="bg-surface rounded-lg p-6 border border-gray-800">
          <div className="flex items-center justify-between mb-2">
            <ChartBarIcon className="h-8 w-8 text-blue-400" />
          </div>
          <p className="text-gray-400 text-sm">Total Reads</p>
          <p className="text-3xl font-bold text-textLight">{stats.totalReads}</p>
        </div>
      </div>

      {/* Earnings Section */}
      <div className="bg-surface rounded-lg p-8 border border-gray-800">
        <h2 className="text-2xl font-bold mb-6 text-textLight">Claim Earnings</h2>
        
        <div className="bg-background rounded-lg p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <span className="text-gray-400">Available to Claim</span>
            <span className="text-accent font-bold text-2xl">{stats.pendingEarnings} USD1</span>
          </div>
          <p className="text-sm text-gray-500">
            Earnings are automatically available after each article purchase
          </p>
        </div>

        {claimed && (
          <div className="bg-green-900 bg-opacity-20 border border-green-500 rounded-lg p-4 mb-4">
            <div className="flex items-center space-x-2">
              <CheckCircleIcon className="h-6 w-6 text-green-400" />
              <span className="text-green-400 font-semibold">Earnings claimed successfully!</span>
            </div>
          </div>
        )}

        <button
          onClick={handleClaim}
          disabled={claiming || claimed}
          className="w-full px-6 py-3 bg-accent text-textDark font-semibold rounded-lg hover:bg-primary transition-colors duration-200 shadow-button disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {claiming ? 'Claiming...' : claimed ? 'Claimed!' : 'Claim Earnings'}
        </button>
      </div>

      {/* Recent Articles */}
      <div className="bg-surface rounded-lg p-8 border border-gray-800">
        <h2 className="text-2xl font-bold mb-6 text-textLight">Your Articles</h2>
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-background rounded-lg p-4 flex justify-between items-center">
              <div>
                <h3 className="font-semibold text-textLight mb-1">Sample Article Title {i}</h3>
                <p className="text-sm text-gray-400">Published 2 days ago • 45 reads</p>
              </div>
              <div className="text-right">
                <p className="text-accent font-bold">2.5 USD1</p>
                <p className="text-xs text-gray-500">earned</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
