export function Hero() {
  return (
    <section className="bg-gradient-to-b from-surface to-background py-20">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 text-textLight">
          Decentralized Content,
          <span className="text-accent"> Fair Rewards</span>
        </h1>
        <p className="text-xl text-gray-400 mb-8 max-w-3xl mx-auto">
          Unlock exclusive articles with B402 micropayments on BSC. 
          Authors earn directly, readers pay only for what they read.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#articles"
            className="px-8 py-3 bg-accent text-textDark font-semibold rounded-lg hover:bg-primary transition-colors duration-200 shadow-button"
          >
            Explore Articles
          </a>
          <a
            href="/publish"
            className="px-8 py-3 bg-transparent border-2 border-accent text-accent font-semibold rounded-lg hover:bg-accent hover:text-textDark transition-colors duration-200"
          >
            Start Publishing
          </a>
        </div>
      </div>
    </section>
  );
}
