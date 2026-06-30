import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { RiCoinLine, RiTeamLine, RiRocketLine, RiShieldLine } from 'react-icons/ri';

const FEATURES = [
  { icon: '📊', title: 'Real-Time Data', description: 'Live prices and market data for 10,000+ cryptocurrencies powered by CoinGecko API.' },
  { icon: '💼', title: 'Portfolio Tracking', description: 'Track your investments, calculate P&L, and visualize your portfolio allocation.' },
  { icon: '🔔', title: 'Price Alerts', description: 'Set custom price alerts and get notified when your targets are hit.' },
  { icon: '📰', title: 'Crypto News', description: 'Stay updated with the latest news and developments from the crypto world.' },
  { icon: '📈', title: 'Advanced Charts', description: 'Interactive charts with multiple time periods and technical overlays.' },
  { icon: '🔒', title: 'Bank-Grade Security', description: 'JWT authentication, encrypted passwords, and rate limiting keep your data safe.' },
];

const STATS = [
  { value: '10K+', label: 'Cryptocurrencies' },
  { value: '500+', label: 'Exchanges' },
  { value: 'Real-Time', label: 'Market Data' },
  { value: 'Free', label: 'To Use' },
];

function About() {
  return (
    <div className="page-container">
      {/* Hero */}
      <section className="text-center py-16 max-w-3xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent to-blue-500 flex items-center justify-center mx-auto mb-6">
            <RiCoinLine className="text-primary-900 text-3xl" />
          </div>
          <h1 className="text-4xl font-black text-white mb-4">About CryptoDash</h1>
          <p className="text-gray-400 text-lg leading-relaxed">
            CryptoDash is a professional-grade cryptocurrency dashboard built for traders, investors, and enthusiasts. Track markets, manage portfolios, and stay informed with real-time data.
          </p>
        </motion.div>
      </section>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
        {STATS.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-6 text-center"
          >
            <p className="text-3xl font-black gradient-text mb-1">{stat.value}</p>
            <p className="text-gray-400 text-sm">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Features */}
      <section className="mb-16">
        <h2 className="text-2xl font-black text-white text-center mb-8">Everything you need</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="glass-card p-6"
            >
              <div className="text-3xl mb-3">{feature.icon}</div>
              <h3 className="text-white font-bold mb-2">{feature.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Tech stack */}
      <section className="glass-card p-8 mb-8 text-center">
        <h2 className="text-xl font-bold text-white mb-4">Built with modern technology</h2>
        <div className="flex flex-wrap items-center justify-center gap-3">
          {['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Vite', 'Tailwind CSS', 'Framer Motion', 'TanStack Query', 'Recharts', 'JWT', 'Mongoose'].map((tech) => (
            <span key={tech} className="badge-accent">{tech}</span>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="text-center py-8">
        <h2 className="text-2xl font-black text-white mb-4">Ready to start?</h2>
        <div className="flex items-center justify-center gap-4">
          <Link to="/register" className="btn-primary px-8 py-3">Get Started Free</Link>
          <Link to="/markets" className="btn-secondary px-8 py-3">Explore Markets</Link>
        </div>
      </section>
    </div>
  );
}

export default About;
