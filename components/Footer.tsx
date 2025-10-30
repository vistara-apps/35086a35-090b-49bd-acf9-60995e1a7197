export function Footer() {
  return (
    <footer className="border-t border-gray-800 bg-surface mt-20">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-bold text-accent mb-4">EthosPress</h3>
            <p className="text-gray-400 text-sm">
              Decentralized content platform powered by B402 micropayments on BSC
            </p>
          </div>
          
          <div>
            <h4 className="text-textLight font-semibold mb-4">Platform</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-accent transition-colors">Explore</a></li>
              <li><a href="/publish" className="hover:text-accent transition-colors">Publish</a></li>
              <li><a href="/dashboard" className="hover:text-accent transition-colors">Dashboard</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-textLight font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-accent transition-colors">Documentation</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">B402 Protocol</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">BSC Network</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-500">
          <p>© 2024 EthosPress. Built on Binance Smart Chain with B402.</p>
        </div>
      </div>
    </footer>
  );
}
