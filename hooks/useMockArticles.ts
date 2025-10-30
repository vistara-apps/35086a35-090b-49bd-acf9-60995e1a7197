import { useState, useEffect } from 'react';
import type { Article } from '@/types';

export function useMockArticles() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading articles
    setTimeout(() => {
      setArticles([
        {
          id: '1',
          title: 'The Future of Decentralized Publishing',
          summary: 'Exploring how blockchain technology is revolutionizing content creation and monetization for independent authors.',
          previewContent: 'In the digital age, content creators face unprecedented challenges...',
          fullContent: 'In the digital age, content creators face unprecedented challenges in monetizing their work fairly. Traditional platforms take significant cuts, impose arbitrary rules, and control distribution. Blockchain technology offers a revolutionary alternative through decentralized publishing platforms like EthosPress. By leveraging B402 micropayments on BSC, authors can receive direct payments from readers without intermediaries. This creates a more equitable ecosystem where quality content is rewarded directly by those who value it most.',
          price: '0.5',
          author: '0xa23b...897d7',
          authorAddress: '0xa23beff60ad1b91f35e91476475f9e3eba0897d7',
          readTime: 5,
          timestamp: Date.now() - 86400000,
        },
        {
          id: '2',
          title: 'Understanding B402 Protocol',
          summary: 'A deep dive into the B402 standard and how it enables efficient micropayments on Binance Smart Chain.',
          previewContent: 'The B402 protocol represents a breakthrough in blockchain micropayments...',
          fullContent: 'The B402 protocol represents a breakthrough in blockchain micropayments, specifically designed for the Binance Smart Chain ecosystem. Unlike traditional payment methods that incur high gas fees, B402 leverages off-chain signatures and batch settlements to enable cost-effective microtransactions. This makes it perfect for content monetization, where readers pay small amounts for individual articles. The protocol ensures security through cryptographic signatures while maintaining the efficiency needed for mass adoption.',
          price: '0.3',
          author: '0xb45c...123f8',
          authorAddress: '0xb45ceff60ad1b91f35e91476475f9e3eba0123f8',
          readTime: 7,
          timestamp: Date.now() - 172800000,
        },
        {
          id: '3',
          title: 'Building on BSC: A Developer Guide',
          summary: 'Comprehensive guide for developers looking to build decentralized applications on Binance Smart Chain.',
          previewContent: 'Binance Smart Chain has emerged as a leading platform for dApp development...',
          fullContent: 'Binance Smart Chain has emerged as a leading platform for dApp development, offering EVM compatibility with significantly lower transaction costs than Ethereum. This guide covers everything from setting up your development environment to deploying smart contracts and integrating with popular wallets. We explore best practices for gas optimization, security considerations, and how to leverage BSC-specific features like the B402 protocol for micropayments.',
          price: '0.8',
          author: '0xc67d...456a9',
          authorAddress: '0xc67deff60ad1b91f35e91476475f9e3eba0456a9',
          readTime: 12,
          timestamp: Date.now() - 259200000,
        },
        {
          id: '4',
          title: 'Web3 Content Monetization Strategies',
          summary: 'Innovative approaches to monetizing digital content in the Web3 era using blockchain technology.',
          previewContent: 'The shift to Web3 opens new possibilities for content creators...',
          fullContent: 'The shift to Web3 opens new possibilities for content creators to monetize their work directly. From NFT-based access passes to micropayment-gated articles, blockchain enables novel business models that put creators first. This article explores various strategies including subscription DAOs, token-gated communities, and pay-per-view content. We analyze the pros and cons of each approach and provide real-world examples of successful implementations.',
          price: '0.6',
          author: '0xd89e...789b0',
          authorAddress: '0xd89eeff60ad1b91f35e91476475f9e3eba0789b0',
          readTime: 8,
          timestamp: Date.now() - 345600000,
        },
        {
          id: '5',
          title: 'Smart Contract Security Best Practices',
          summary: 'Essential security considerations when developing and deploying smart contracts on BSC.',
          previewContent: 'Security is paramount in smart contract development...',
          fullContent: 'Security is paramount in smart contract development, especially when handling user funds. This comprehensive guide covers common vulnerabilities like reentrancy attacks, integer overflow, and access control issues. We provide code examples of secure patterns, discuss audit processes, and share tools for automated security testing. Learn how to protect your dApp and users from potential exploits.',
          price: '0.7',
          author: '0xe90f...012c1',
          authorAddress: '0xe90feff60ad1b91f35e91476475f9e3eba0012c1',
          readTime: 10,
          timestamp: Date.now() - 432000000,
        },
        {
          id: '6',
          title: 'The Economics of Micropayments',
          summary: 'Analyzing the economic models that make micropayments viable for digital content.',
          previewContent: 'Micropayments have long been considered the holy grail of online content...',
          fullContent: 'Micropayments have long been considered the holy grail of online content monetization, but traditional payment systems made them economically unfeasible due to high transaction fees. Blockchain technology, particularly on low-fee networks like BSC, finally makes micropayments practical. This article examines the economics behind successful micropayment systems, including pricing strategies, user psychology, and platform sustainability. We also explore how B402 protocol reduces friction and enables true pay-per-use models.',
          price: '0.4',
          author: '0xf01g...345d2',
          authorAddress: '0xf01geff60ad1b91f35e91476475f9e3eba0345d2',
          readTime: 6,
          timestamp: Date.now() - 518400000,
        },
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  return { articles, loading };
}
