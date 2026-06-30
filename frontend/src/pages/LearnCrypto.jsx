import { useState } from 'react';
import { motion } from 'framer-motion';
import { RiBookOpenLine, RiSearchLine, RiTimeLine } from 'react-icons/ri';

const CATEGORIES = ['All', 'Basics', 'Bitcoin', 'Ethereum', 'DeFi', 'NFT', 'Trading', 'Security', 'Wallets'];

const ARTICLES = [
  {
    id: 1, category: 'Basics', title: 'What is Cryptocurrency?',
    description: 'A comprehensive introduction to cryptocurrency, how it works, and why it\'s changing finance.',
    readTime: '5 min', image: 'https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=600',
    author: 'CryptoDash Team', difficulty: 'Beginner',
  },
  {
    id: 2, category: 'Bitcoin', title: 'Bitcoin: The First Cryptocurrency',
    description: 'Learn about Bitcoin\'s history, how mining works, and what makes it revolutionary.',
    readTime: '8 min', image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=600',
    author: 'CryptoDash Team', difficulty: 'Beginner',
  },
  {
    id: 3, category: 'Ethereum', title: 'Understanding Smart Contracts',
    description: 'Smart contracts are self-executing agreements on the blockchain. Here\'s everything you need to know.',
    readTime: '7 min', image: 'https://images.unsplash.com/photo-1622630998477-20aa696ecb05?w=600',
    author: 'CryptoDash Team', difficulty: 'Intermediate',
  },
  {
    id: 4, category: 'DeFi', title: 'DeFi: Decentralized Finance Explained',
    description: 'Discover how DeFi is disrupting traditional banking and enabling financial services without intermediaries.',
    readTime: '10 min', image: 'https://images.unsplash.com/photo-1642790551116-304425bddf5c?w=600',
    author: 'CryptoDash Team', difficulty: 'Intermediate',
  },
  {
    id: 5, category: 'NFT', title: 'NFTs: Non-Fungible Tokens Demystified',
    description: 'What are NFTs, how do they work, and why are they valuable? A complete breakdown.',
    readTime: '6 min', image: 'https://images.unsplash.com/photo-1644017080028-e6bb8accd8ea?w=600',
    author: 'CryptoDash Team', difficulty: 'Beginner',
  },
  {
    id: 6, category: 'Trading', title: 'Crypto Trading Strategies for Beginners',
    description: 'HODL, DCA, swing trading — learn the most popular strategies used by successful crypto investors.',
    readTime: '12 min', image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600',
    author: 'CryptoDash Team', difficulty: 'Intermediate',
  },
  {
    id: 7, category: 'Security', title: 'How to Keep Your Crypto Safe',
    description: 'Essential security practices every crypto holder should follow — from wallets to 2FA.',
    readTime: '9 min', image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600',
    author: 'CryptoDash Team', difficulty: 'Beginner',
  },
  {
    id: 8, category: 'Wallets', title: 'Hot Wallets vs Cold Wallets',
    description: 'Understand the difference between hot and cold storage and which one is right for you.',
    readTime: '6 min', image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=600',
    author: 'CryptoDash Team', difficulty: 'Beginner',
  },
];

const DIFFICULTY_COLORS = {
  Beginner: 'badge-success',
  Intermediate: 'badge-warning',
  Advanced: 'badge-danger',
};

const GLOSSARY = [
  { term: 'Blockchain', definition: 'A distributed, immutable ledger that records all transactions across a network of computers.' },
  { term: 'Altcoin', definition: 'Any cryptocurrency other than Bitcoin. Examples include Ethereum, Solana, and Cardano.' },
  { term: 'DeFi', definition: 'Decentralized Finance — financial services built on blockchain without traditional intermediaries.' },
  { term: 'Gas Fee', definition: 'A fee paid to network validators to process and confirm transactions on a blockchain.' },
  { term: 'HODL', definition: 'Hold On for Dear Life — a strategy of holding crypto long-term regardless of volatility.' },
  { term: 'Staking', definition: 'Locking up crypto to support a blockchain network in exchange for rewards.' },
  { term: 'Liquidity', definition: 'How easily an asset can be bought or sold without affecting its price.' },
  { term: 'Market Cap', definition: 'Total value of all coins in circulation. Price × Circulating Supply.' },
  { term: 'Whale', definition: 'An individual or entity holding a large amount of cryptocurrency.' },
  { term: 'Bull Market', definition: 'A market condition where prices are rising or expected to rise.' },
];

function LearnCrypto() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('articles');

  const filtered = ARTICLES.filter((a) => {
    const matchesCategory = activeCategory === 'All' || a.category === activeCategory;
    const matchesSearch = a.title.toLowerCase().includes(search.toLowerCase()) || 
                          a.description.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="page-container">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <div className="flex items-center gap-3 mb-1">
          <RiBookOpenLine className="text-accent text-3xl" />
          <h1 className="text-3xl font-black text-white">Learn Crypto</h1>
        </div>
        <p className="text-gray-400">Educational resources for beginners and advanced traders</p>
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-2 mb-5">
        {['articles', 'glossary'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-2 rounded-xl text-sm font-medium transition-all capitalize ${
              activeTab === tab ? 'bg-accent text-primary-900' : 'bg-primary-800 text-gray-400 hover:text-white'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 'articles' ? (
        <>
          {/* Search + Filter */}
          <div className="flex flex-col sm:flex-row gap-3 mb-5">
            <div className="relative flex-1 max-w-sm">
              <RiSearchLine className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search articles..."
                className="input pl-9"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-6 no-scrollbar">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                  activeCategory === cat
                    ? 'bg-accent text-primary-900'
                    : 'bg-primary-800 text-gray-400 hover:text-white border border-card-border'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {filtered.map((article, i) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="glass-card overflow-hidden hover:border-accent/30 transition-all cursor-pointer group"
              >
                <div className="relative h-40 overflow-hidden bg-primary-800">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3">
                    <span className={`badge text-xs ${DIFFICULTY_COLORS[article.difficulty] || 'badge-accent'}`}>
                      {article.difficulty}
                    </span>
                  </div>
                </div>

                <div className="p-4">
                  <span className="text-accent text-xs font-medium">{article.category}</span>
                  <h3 className="text-white font-semibold text-sm mt-1 mb-2 group-hover:text-accent transition-colors line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-gray-400 text-xs leading-relaxed mb-3 line-clamp-2">
                    {article.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500 text-xs">{article.author}</span>
                    <div className="flex items-center gap-1 text-gray-500 text-xs">
                      <RiTimeLine />
                      {article.readTime}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </>
      ) : (
        /* Glossary */
        <div className="glass-card overflow-hidden">
          <div className="p-5 border-b border-card-border">
            <h2 className="text-white font-bold text-lg">Crypto Glossary</h2>
            <p className="text-gray-400 text-sm mt-1">Common terms every crypto enthusiast should know</p>
          </div>
          <div className="divide-y divide-card-border">
            {GLOSSARY.map((item, i) => (
              <motion.div
                key={item.term}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.03 }}
                className="px-5 py-4 hover:bg-primary-800/50 transition-colors"
              >
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <span className="badge-accent">{item.term}</span>
                  </div>
                  <p className="text-gray-400 text-sm">{item.definition}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default LearnCrypto;
