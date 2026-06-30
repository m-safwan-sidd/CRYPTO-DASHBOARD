import { Link } from 'react-router-dom';
import { RiCoinLine, RiTwitterLine, RiGithubLine, RiTelegramLine, RiDiscordLine } from 'react-icons/ri';
import { motion } from 'framer-motion';

const FOOTER_LINKS = {
  Products: [
    { label: 'Markets', to: '/markets' },
    { label: 'Portfolio', to: '/portfolio' },
    { label: 'Watchlist', to: '/watchlist' },
    { label: 'Price Alerts', to: '/settings' },
    { label: 'Exchanges', to: '/exchanges' },
  ],
  Resources: [
    { label: 'Learn Crypto', to: '/learn' },
    { label: 'News', to: '/news' },
    { label: 'Trending', to: '/trending' },
    { label: 'About', to: '/about' },
    { label: 'Contact', to: '/contact' },
  ],
  Legal: [
    { label: 'Privacy Policy', to: '#' },
    { label: 'Terms of Service', to: '#' },
    { label: 'Cookie Policy', to: '#' },
    { label: 'Disclaimer', to: '#' },
  ],
};

function Footer() {
  return (
    <footer className="border-t border-card-border bg-primary-900 mt-20">
      {/* Newsletter */}
      <div className="bg-gradient-to-r from-primary-800/50 to-primary-900 border-b border-card-border">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold text-white mb-1">Stay ahead of the market</h3>
              <p className="text-gray-400 text-sm">Get the latest crypto news and insights delivered to your inbox.</p>
            </div>
            <form
              className="flex gap-3 w-full md:w-auto"
              onSubmit={(e) => { e.preventDefault(); }}
            >
              <input
                type="email"
                placeholder="Enter your email"
                className="input max-w-xs flex-1"
              />
              <button type="submit" className="btn-primary whitespace-nowrap">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent to-blue-500 flex items-center justify-center">
                <RiCoinLine className="text-primary-900 text-xl" />
              </div>
              <span className="text-xl font-black gradient-text">CryptoDash</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-xs">
              Professional cryptocurrency dashboard for traders, investors, and enthusiasts. Track, analyze, and stay ahead.
            </p>
            <div className="flex items-center gap-3">
              {[
                { icon: RiTwitterLine, href: '#', label: 'Twitter' },
                { icon: RiGithubLine, href: '#', label: 'GitHub' },
                { icon: RiTelegramLine, href: '#', label: 'Telegram' },
                { icon: RiDiscordLine, href: '#', label: 'Discord' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-primary-800 border border-card-border flex items-center justify-center text-gray-400 hover:text-accent hover:border-accent/30 hover:bg-accent/5 transition-all"
                >
                  <Icon className="text-base" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(FOOTER_LINKS).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">{category}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-gray-400 text-sm hover:text-accent transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-card-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} CryptoDash. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <div className="live-dot" />
            <span className="text-gray-500 text-xs">Live data powered by CoinGecko API</span>
          </div>
          <p className="text-gray-600 text-xs text-center">
            Not financial advice. Do your own research.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
