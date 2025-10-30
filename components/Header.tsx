'use client';

import Link from 'next/link';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { BookOpenIcon, PencilSquareIcon, ChartBarIcon } from '@heroicons/react/24/solid';

export function Header() {
  return (
    <header className="border-b border-gray-800 bg-surface">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <BookOpenIcon className="h-8 w-8 text-accent" />
            <span className="text-2xl font-bold text-accent">EthosPress</span>
          </Link>
          
          <nav className="hidden md:flex items-center space-x-8">
            <Link 
              href="/" 
              className="text-textLight hover:text-accent transition-colors duration-200"
            >
              Explore
            </Link>
            <Link 
              href="/publish" 
              className="flex items-center space-x-2 text-textLight hover:text-accent transition-colors duration-200"
            >
              <PencilSquareIcon className="h-5 w-5" />
              <span>Publish</span>
            </Link>
            <Link 
              href="/dashboard" 
              className="flex items-center space-x-2 text-textLight hover:text-accent transition-colors duration-200"
            >
              <ChartBarIcon className="h-5 w-5" />
              <span>Dashboard</span>
            </Link>
          </nav>

          <ConnectButton />
        </div>
      </div>
    </header>
  );
}
