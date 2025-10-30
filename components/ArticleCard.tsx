'use client';

import Link from 'next/link';
import { ClockIcon, UserIcon } from '@heroicons/react/24/solid';
import type { Article } from '@/types';

interface ArticleCardProps {
  article: Article;
}

export function ArticleCard({ article }: ArticleCardProps) {
  return (
    <div className="bg-surface rounded-lg p-6 shadow-card hover:shadow-xl transition-shadow duration-200 border border-gray-800">
      <h3 className="text-xl font-semibold mb-3 text-textLight line-clamp-2">
        {article.title}
      </h3>
      
      <p className="text-gray-400 mb-4 line-clamp-3 text-sm">
        {article.summary}
      </p>

      <div className="flex items-center justify-between mb-4 text-sm text-gray-500">
        <div className="flex items-center space-x-2">
          <UserIcon className="h-4 w-4" />
          <span className="truncate max-w-[120px]">{article.author}</span>
        </div>
        <div className="flex items-center space-x-2">
          <ClockIcon className="h-4 w-4" />
          <span>{article.readTime} min</span>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="text-accent font-bold text-lg">
          {article.price} USD1
        </div>
        <Link
          href={`/article/${article.id}`}
          className="px-4 py-2 bg-accent text-textDark font-semibold rounded-md hover:bg-primary transition-colors duration-200"
        >
          Read More
        </Link>
      </div>
    </div>
  );
}
