'use client';

import { useState } from 'react';
import { useAccount } from 'wagmi';
import { CheckCircleIcon } from '@heroicons/react/24/solid';

export function PublishForm() {
  const { address, isConnected } = useAccount();
  const [formData, setFormData] = useState({
    title: '',
    summary: '',
    previewContent: '',
    fullContent: '',
    price: '',
  });
  const [status, setStatus] = useState<'idle' | 'publishing' | 'success'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isConnected) {
      alert('Please connect your wallet first');
      return;
    }

    setStatus('publishing');
    
    // Simulate publishing to IPFS and blockchain
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setStatus('success');
    setTimeout(() => {
      setStatus('idle');
      setFormData({
        title: '',
        summary: '',
        previewContent: '',
        fullContent: '',
        price: '',
      });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  if (!isConnected) {
    return (
      <div className="bg-surface rounded-lg p-8 text-center border border-gray-800">
        <h2 className="text-2xl font-bold mb-4 text-textLight">Connect Your Wallet</h2>
        <p className="text-gray-400">Please connect your wallet to publish articles</p>
      </div>
    );
  }

  if (status === 'success') {
    return (
      <div className="bg-surface rounded-lg p-8 text-center border border-green-500">
        <CheckCircleIcon className="h-16 w-16 text-green-400 mx-auto mb-4" />
        <h2 className="text-2xl font-bold mb-2 text-textLight">Article Published!</h2>
        <p className="text-gray-400">Your article is now live on EthosPress</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-surface rounded-lg p-8 border border-gray-800">
      <div className="space-y-6">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-textLight mb-2">
            Article Title *
          </label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 bg-background border border-gray-700 rounded-md text-textLight focus:outline-none focus:ring-2 focus:ring-accent"
            placeholder="Enter article title"
          />
        </div>

        <div>
          <label htmlFor="summary" className="block text-sm font-medium text-textLight mb-2">
            Summary *
          </label>
          <textarea
            id="summary"
            name="summary"
            value={formData.summary}
            onChange={handleChange}
            required
            rows={3}
            className="w-full px-4 py-2 bg-background border border-gray-700 rounded-md text-textLight focus:outline-none focus:ring-2 focus:ring-accent"
            placeholder="Brief summary of your article"
          />
        </div>

        <div>
          <label htmlFor="previewContent" className="block text-sm font-medium text-textLight mb-2">
            Preview Content (Free)
          </label>
          <textarea
            id="previewContent"
            name="previewContent"
            value={formData.previewContent}
            onChange={handleChange}
            rows={4}
            className="w-full px-4 py-2 bg-background border border-gray-700 rounded-md text-textLight focus:outline-none focus:ring-2 focus:ring-accent"
            placeholder="First few paragraphs visible to everyone"
          />
        </div>

        <div>
          <label htmlFor="fullContent" className="block text-sm font-medium text-textLight mb-2">
            Full Content (Paid) *
          </label>
          <textarea
            id="fullContent"
            name="fullContent"
            value={formData.fullContent}
            onChange={handleChange}
            required
            rows={8}
            className="w-full px-4 py-2 bg-background border border-gray-700 rounded-md text-textLight focus:outline-none focus:ring-2 focus:ring-accent"
            placeholder="Complete article content (will be encrypted and stored on IPFS)"
          />
        </div>

        <div>
          <label htmlFor="price" className="block text-sm font-medium text-textLight mb-2">
            Price (USD1) *
          </label>
          <input
            type="number"
            id="price"
            name="price"
            value={formData.price}
            onChange={handleChange}
            required
            step="0.001"
            min="0.001"
            className="w-full px-4 py-2 bg-background border border-gray-700 rounded-md text-textLight focus:outline-none focus:ring-2 focus:ring-accent"
            placeholder="0.001"
          />
          <p className="text-xs text-gray-500 mt-1">
            Platform fee: 5% • You receive: {formData.price ? (parseFloat(formData.price) * 0.95).toFixed(3) : '0'} USD1
          </p>
        </div>

        <button
          type="submit"
          disabled={status === 'publishing'}
          className="w-full px-6 py-3 bg-accent text-textDark font-semibold rounded-lg hover:bg-primary transition-colors duration-200 shadow-button disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {status === 'publishing' ? 'Publishing...' : 'Publish Article'}
        </button>
      </div>
    </form>
  );
}
