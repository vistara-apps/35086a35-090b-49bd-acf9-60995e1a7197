'use client';

import { useState } from 'react';
import { XMarkIcon, CheckCircleIcon } from '@heroicons/react/24/solid';
import { useB402Payment } from '@/hooks/useB402Payment';
import type { Article } from '@/types';

interface PaymentModalProps {
  article: Article;
  onClose: () => void;
  onSuccess: () => void;
}

export function PaymentModal({ article, onClose, onSuccess }: PaymentModalProps) {
  const { pay } = useB402Payment();
  const [status, setStatus] = useState<'idle' | 'processing' | 'success' | 'error'>('idle');
  const [txHash, setTxHash] = useState<string>('');
  const [error, setError] = useState<string>('');

  const handlePayment = async () => {
    try {
      setStatus('processing');
      setError('');
      
      const result = await pay({
        amount: article.price,
        recipientAddress: article.authorAddress,
      });

      setTxHash(result.txHash);
      setStatus('success');
      
      setTimeout(() => {
        onSuccess();
      }, 2000);
    } catch (err: any) {
      setStatus('error');
      setError(err.message || 'Payment failed. Please try again.');
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-surface rounded-lg max-w-md w-full p-6 shadow-card border border-gray-800">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-textLight">Unlock Article</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-textLight transition-colors"
          >
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>

        <div className="mb-6">
          <h3 className="font-semibold text-textLight mb-2">{article.title}</h3>
          <p className="text-sm text-gray-400">by {article.author}</p>
        </div>

        <div className="bg-background rounded-lg p-4 mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-400">Article Price</span>
            <span className="text-textLight font-semibold">{article.price} USD1</span>
          </div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-400">Platform Fee (5%)</span>
            <span className="text-textLight font-semibold">
              {(parseFloat(article.price) * 0.05).toFixed(3)} USD1
            </span>
          </div>
          <div className="border-t border-gray-700 pt-2 mt-2">
            <div className="flex justify-between items-center">
              <span className="text-textLight font-bold">Total</span>
              <span className="text-accent font-bold text-lg">{article.price} USD1</span>
            </div>
          </div>
        </div>

        {status === 'success' && (
          <div className="bg-green-900 bg-opacity-20 border border-green-500 rounded-lg p-4 mb-4">
            <div className="flex items-center space-x-2 mb-2">
              <CheckCircleIcon className="h-6 w-6 text-green-400" />
              <span className="text-green-400 font-semibold">Payment Successful!</span>
            </div>
            <p className="text-sm text-gray-300">
              Transaction: {txHash.slice(0, 10)}...{txHash.slice(-8)}
            </p>
          </div>
        )}

        {status === 'error' && (
          <div className="bg-red-900 bg-opacity-20 border border-red-500 rounded-lg p-4 mb-4">
            <p className="text-red-400 text-sm">{error}</p>
          </div>
        )}

        <div className="space-y-3">
          <button
            onClick={handlePayment}
            disabled={status === 'processing' || status === 'success'}
            className="w-full px-6 py-3 bg-accent text-textDark font-semibold rounded-lg hover:bg-primary transition-colors duration-200 shadow-button disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {status === 'processing' ? 'Processing...' : status === 'success' ? 'Unlocking...' : 'Pay with B402'}
          </button>
          
          <p className="text-xs text-gray-500 text-center">
            Powered by B402 • Zero gas fees on BSC
          </p>
        </div>
      </div>
    </div>
  );
}
