const axios = require('axios');
const NodeCache = require('node-cache');

const cache = new NodeCache({ stdTTL: 600 }); // 10 min cache

/**
 * Fetch crypto news from multiple free sources
 */
exports.getCryptoNews = async (params = {}) => {
  const { category = 'cryptocurrency', limit = 20, page = 1, q = '' } = params;
  const cacheKey = `news:${category}:${q}:${page}`;
  const cached = cache.get(cacheKey);
  if (cached) return cached;

  try {
    // Using CoinGecko news (free)
    let newsData;

    if (process.env.CRYPTO_NEWS_API_KEY) {
      const response = await axios.get('https://cryptonews-api.com/api/v1', {
        params: {
          tickers: category !== 'cryptocurrency' ? category.toUpperCase() : '',
          items: limit,
          page,
          token: process.env.CRYPTO_NEWS_API_KEY,
        },
        timeout: 8000,
      });
      newsData = response.data.data?.map(formatCryptonewsArticle) || [];
    } else {
      // Fallback: use free RSS-based news or mock data
      newsData = getMockNewsData(limit);
    }

    const result = { articles: newsData, total: newsData.length, page, limit };
    cache.set(cacheKey, result);
    return result;
  } catch (error) {
    const mockData = getMockNewsData(limit);
    return { articles: mockData, total: mockData.length, page, limit };
  }
};

const formatCryptonewsArticle = (article) => ({
  id: article.news_url,
  title: article.title,
  description: article.text?.substring(0, 200) + '...',
  url: article.news_url,
  image: article.image_url || '',
  source: article.source_name,
  publishedAt: article.date,
  category: 'Crypto',
  tickers: article.tickers || [],
});

const getMockNewsData = (limit = 10) => {
  const articles = [
    {
      id: '1',
      title: 'Bitcoin Surges Past Key Resistance as Institutional Demand Rises',
      description: 'Bitcoin has broken through a critical resistance level as institutional investors continue to accumulate the leading cryptocurrency.',
      url: '#',
      image: 'https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=800',
      source: 'CoinDesk',
      publishedAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
      category: 'Bitcoin',
    },
    {
      id: '2',
      title: 'Ethereum Layer 2 Solutions See Record Transaction Volumes',
      description: 'Ethereum scaling solutions have reached new all-time highs in daily transactions as DeFi activity continues to surge.',
      url: '#',
      image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800',
      source: 'The Block',
      publishedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      category: 'Ethereum',
    },
    {
      id: '3',
      title: 'DeFi Total Value Locked Reaches New Milestone',
      description: 'Decentralized finance protocols have collectively locked a record amount of value as yield farming strategies evolve.',
      url: '#',
      image: 'https://images.unsplash.com/photo-1622630998477-20aa696ecb05?w=800',
      source: 'DeFi Pulse',
      publishedAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
      category: 'DeFi',
    },
    {
      id: '4',
      title: 'NFT Market Shows Signs of Recovery Amid New Collections',
      description: 'The NFT market is showing renewed interest with several high-profile collections driving trading volumes higher.',
      url: '#',
      image: 'https://images.unsplash.com/photo-1644017080028-e6bb8accd8ea?w=800',
      source: 'NFT Evening',
      publishedAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
      category: 'NFT',
    },
    {
      id: '5',
      title: 'Central Banks Explore CBDC Frameworks as Crypto Adoption Grows',
      description: 'Multiple central banks are accelerating their digital currency research programs in response to growing cryptocurrency adoption.',
      url: '#',
      image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800',
      source: 'Reuters',
      publishedAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
      category: 'Regulation',
    },
    {
      id: '6',
      title: 'Solana Ecosystem Expands with New DeFi and Gaming Projects',
      description: 'The Solana blockchain continues to attract developers building innovative DeFi protocols and blockchain games.',
      url: '#',
      image: 'https://images.unsplash.com/photo-1642790551116-304425bddf5c?w=800',
      source: 'CoinTelegraph',
      publishedAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
      category: 'Altcoins',
    },
  ];
  return articles.slice(0, limit);
};
