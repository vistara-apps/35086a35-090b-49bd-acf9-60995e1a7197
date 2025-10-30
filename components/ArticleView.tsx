'use client';

import { useState } from 'react';
import { Header } from './Header';
import { PaymentModal } from './PaymentModal';
import { useMockArticles } from '@/hooks/useMockArticles';
import { ClockIcon, UserIcon, LockClosedIcon } from '@heroicons/react/24/solid';

interface ArticleViewProps {
  articleId: string;
}

export function ArticleView({ articleId }: ArticleViewProps) {
  const { articles } = useMockArticles();
  const article = articles.find(a => a.id === articleId);
  const [isPaid, setIsPaid] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  if (!article) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="max-w-4xl mx-auto px-6 py-12 text-center">
          <h1 className="text-3xl font-bold text-textLight">Article not found</h1>
        </div>
      </div>
    );
  }

  const handlePaymentSuccess = () => {
    setIsPaid(true);
    setShowPaymentModal(false);
  };

  return (
    <div className="min-h-screen">
      <Header />
      <article className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-textLight">
          {article.title}
        </h1>

        <div className="flex items-center space-x-6 mb-8 text-gray-400">
          <div className="flex items-center space-x-2">
            <UserIcon className="h-5 w-5" />
            <span>{article.author}</span>
          </div>
          <div className="flex items-center space-x-2">
            <ClockIcon className="h-5 w-5" />
            <span>{article.readTime} min read</span>
          </div>
        </div>

        <div className="prose prose-invert max-w-none mb-8">
          <p className="text-lg text-gray-300 leading-relaxed">
            {article.summary}
          </p>
        </div>

        {!isPaid ? (
          <div className="bg-surface border-2 border-accent rounded-lg p-8 text-center">
            <LockClosedIcon className="h-16 w-16 text-accent mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-4 text-textLight">
              Unlock Full Article
            </h2>
            <p className="text-gray-400 mb-6">
              Pay {article.price} USD1 to access the complete article
            </p>
            <button
              onClick={() => setShowPaymentModal(true)}
              className="px-8 py-3 bg-accent text-textDark font-semibold rounded-lg hover:bg-primary transition-colors duration-200 shadow-button"
            >
              Unlock for {article.price} USD1
            </button>
          </div>
        ) : (
          <div className="prose prose-invert max-w-none">
            <div className="bg-surface rounded-lg p-6 mb-6">
              <p className="text-green-400 font-semibold mb-2">✓ Article Unlocked</p>
            </div>
            <p className="text-gray-300 leading-relaxed mb-4">
              {article.fullContent}
            </p>
            <p className="text-gray-300 leading-relaxed mb-4">
              This is the full premium content that has been unlocked through B402 micropayment. 
              The author receives the payment directly to their wallet, minus a small platform fee.
            </p>
            <p className="text-gray-300 leading-relaxed">
              Thank you for supporting independent content creators on the blockchain!
            </p>
          </div>
        )}
      </article>

      {showPaymentModal && (
        <PaymentModal
          article={article}
          onClose={() => setShowPaymentModal(false)}
          onSuccess={handlePaymentSuccess}
        />
      )}
    </div>
  );
}
