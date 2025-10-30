export interface Article {
  id: string;
  title: string;
  summary: string;
  previewContent: string;
  fullContent: string;
  price: string;
  author: string;
  authorAddress: string;
  readTime: number;
  timestamp: number;
}

export interface PaymentResult {
  txHash: string;
}
