import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  RiCoinLine, RiSearchLine, RiSunLine, RiMoonLine, RiBellLine,
  RiUserLine, RiLogoutBoxLine, RiDashboardLine, RiMenuLine, RiCloseLine,
  RiSettingsLine, RiBriefcaseLine, RiBookmarkLine, RiShieldUserLine,
} from 'react-icons/ri';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { cryptoApi } from '../../services/cryptoApi';
import useDebounce from '../../hooks/useDebounce';

const NAV_LINKS = [
  { path: '/', label: 'Home' },
  { path: '/markets', label: 'Markets' },
  { path: '/trending', label: 'Trending' },
  { path: '/news', label: 'News' },
  { path: '/exchanges', label: 'Exchanges' },
  { path: '/learn', label: 'Learn' },
];

function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const { toggleTheme, isDark } = useTheme();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const searchRef = useRef(null);
  const profileRef = useRef(null);
  const debouncedSearch = useDebounce(searchQuery, 400);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setIsSearchOpen(false);
        setSearchResults([]);
      }
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Search
  useEffect(() => {
    if (debouncedSearch.length < 2) {
      setSearchResults([]);
      return;
    }

    const doSearch = async () => {
      setIsSearching(true);
      try {
        const { data } = await cryptoApi.search(debouncedSearch);
        setSearchResults(data.data?.coins?.slice(0, 8) || []);
      } catch {
        setSearchResults([]);
      } finally {
        setIsSearching(false);
      }
    };

    doSearch();
  }, [debouncedSearch]);

  const handleCoinClick = (coinId) => {
    navigate(`/coins/${coinId}`);
    setSearchQuery('');
    setSearchResults([]);
    setIsSearchOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-primary-900/95 backdrop-blur-xl border-b border-card-border shadow-lg'
          : 'bg-primary-900/80 backdrop-blur-md'
      }`}
    >
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 flex-shrink-0">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent to-blue-500 flex items-center justify-center shadow-glow">
              <RiCoinLine className="text-primary-900 text-lg font-bold" />
            </div>
            <span className="text-lg font-black gradient-text tracking-tight hidden sm:block">
              CryptoDash
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) =>
                  `px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'text-accent bg-accent/10'
                      : 'text-gray-400 hover:text-white hover:bg-primary-700'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            {isAuthenticated && (
              <>
                <NavLink
                  to="/portfolio"
                  className={({ isActive }) =>
                    `px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                      isActive ? 'text-accent bg-accent/10' : 'text-gray-400 hover:text-white hover:bg-primary-700'
                    }`
                  }
                >
                  Portfolio
                </NavLink>
                <NavLink
                  to="/watchlist"
                  className={({ isActive }) =>
                    `px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                      isActive ? 'text-accent bg-accent/10' : 'text-gray-400 hover:text-white hover:bg-primary-700'
                    }`
                  }
                >
                  Watchlist
                </NavLink>
              </>
            )}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            {/* Search */}
            <div ref={searchRef} className="relative">
              <button
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-primary-700 transition-all"
                aria-label="Search"
              >
                <RiSearchLine className="text-lg" />
              </button>

              <AnimatePresence>
                {isSearchOpen && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: -5 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -5 }}
                    className="absolute right-0 mt-2 w-80 glass-card overflow-hidden"
                  >
                    <div className="p-3 border-b border-card-border">
                      <div className="flex items-center gap-2 bg-primary-800 rounded-lg px-3 py-2">
                        <RiSearchLine className="text-gray-400 flex-shrink-0" />
                        <input
                          autoFocus
                          type="text"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Search coins..."
                          className="bg-transparent text-white placeholder-gray-500 text-sm w-full outline-none"
                        />
                        {isSearching && (
                          <div className="w-4 h-4 border-2 border-accent/30 border-t-accent rounded-full animate-spin" />
                        )}
                      </div>
                    </div>

                    <div className="max-h-72 overflow-y-auto">
                      {searchResults.length > 0 ? (
                        searchResults.map((coin) => (
                          <button
                            key={coin.id}
                            onClick={() => handleCoinClick(coin.id)}
                            className="w-full flex items-center gap-3 px-4 py-3 hover:bg-primary-700 transition-colors text-left"
                          >
                            <img
                              src={coin.thumb}
                              alt={coin.name}
                              className="w-7 h-7 rounded-full"
                              onError={(e) => { e.target.src = `https://via.placeholder.com/28`; }}
                            />
                            <div className="flex-1 min-w-0">
                              <p className="text-white text-sm font-medium truncate">{coin.name}</p>
                              <p className="text-gray-500 text-xs uppercase">{coin.symbol}</p>
                            </div>
                            <span className="text-gray-500 text-xs">#{coin.market_cap_rank}</span>
                          </button>
                        ))
                      ) : searchQuery.length >= 2 && !isSearching ? (
                        <div className="px-4 py-8 text-center text-gray-500 text-sm">
                          No results for "{searchQuery}"
                        </div>
                      ) : searchQuery.length < 2 && (
                        <div className="px-4 py-8 text-center text-gray-500 text-sm">
                          Type at least 2 characters to search
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-primary-700 transition-all"
              aria-label="Toggle theme"
            >
              {isDark ? <RiSunLine className="text-lg" /> : <RiMoonLine className="text-lg" />}
            </button>

            {/* Auth section */}
            {isAuthenticated ? (
              <>
                {/* Notifications */}
                <button className="relative p-2 rounded-lg text-gray-400 hover:text-white hover:bg-primary-700 transition-all hidden sm:flex">
                  <RiBellLine className="text-lg" />
                  <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-accent rounded-full" />
                </button>

                {/* Profile dropdown */}
                <div ref={profileRef} className="relative">
                  <button
                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                    className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-primary-700 transition-all"
                  >
                    {user?.avatar ? (
                      <img
                        src={user.avatar}
                        alt={user.username}
                        className="w-7 h-7 rounded-lg object-cover"
                      />
                    ) : (
                      <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-accent to-blue-500 flex items-center justify-center">
                        <span className="text-primary-900 text-xs font-bold">
                          {user?.username?.[0]?.toUpperCase()}
                        </span>
                      </div>
                    )}
                    <span className="text-sm text-gray-300 hidden md:block max-w-24 truncate">
                      {user?.username}
                    </span>
                  </button>

                  <AnimatePresence>
                    {isProfileOpen && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: -5 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -5 }}
                        className="absolute right-0 mt-2 w-56 glass-card overflow-hidden"
                      >
                        <div className="px-4 py-3 border-b border-card-border">
                          <p className="text-white font-semibold text-sm">{user?.username}</p>
                          <p className="text-gray-500 text-xs truncate">{user?.email}</p>
                          {user?.role === 'admin' && (
                            <span className="badge-accent mt-1">Admin</span>
                          )}
                        </div>

                        <div className="py-1">
                          {[
                            { to: '/profile', icon: RiUserLine, label: 'Profile' },
                            { to: '/portfolio', icon: RiBriefcaseLine, label: 'Portfolio' },
                            { to: '/watchlist', icon: RiBookmarkLine, label: 'Watchlist' },
                            { to: '/settings', icon: RiSettingsLine, label: 'Settings' },
                            ...(user?.role === 'admin' ? [{ to: '/admin', icon: RiShieldUserLine, label: 'Admin Panel' }] : []),
                          ].map(({ to, icon: Icon, label }) => (
                            <Link
                              key={to}
                              to={to}
                              onClick={() => setIsProfileOpen(false)}
                              className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-300 hover:text-white hover:bg-primary-700 transition-colors"
                            >
                              <Icon className="text-base text-gray-500" />
                              {label}
                            </Link>
                          ))}
                        </div>

                        <div className="border-t border-card-border py-1">
                          <button
                            onClick={() => { logout(); setIsProfileOpen(false); }}
                            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-danger hover:bg-danger/10 transition-colors"
                          >
                            <RiLogoutBoxLine className="text-base" />
                            Logout
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </>
            ) : (
              <div className="hidden sm:flex items-center gap-2">
                <Link to="/login" className="btn-ghost text-sm py-1.5 px-3">
                  Sign in
                </Link>
                <Link to="/register" className="btn-primary text-sm py-1.5 px-4">
                  Get Started
                </Link>
              </div>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-gray-400 hover:text-white hover:bg-primary-700 transition-all"
            >
              {isMenuOpen ? <RiCloseLine className="text-xl" /> : <RiMenuLine className="text-xl" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-card-border bg-primary-900/95 backdrop-blur-xl"
          >
            <div className="px-4 py-4 space-y-1">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === '/'}
                  onClick={() => setIsMenuOpen(false)}
                  className={({ isActive }) =>
                    `block px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                      isActive ? 'text-accent bg-accent/10' : 'text-gray-400 hover:text-white hover:bg-primary-700'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}

              {isAuthenticated ? (
                <>
                  <NavLink
                    to="/portfolio"
                    onClick={() => setIsMenuOpen(false)}
                    className={({ isActive }) =>
                      `block px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                        isActive ? 'text-accent bg-accent/10' : 'text-gray-400 hover:text-white hover:bg-primary-700'
                      }`
                    }
                  >
                    Portfolio
                  </NavLink>
                  <NavLink
                    to="/watchlist"
                    onClick={() => setIsMenuOpen(false)}
                    className={({ isActive }) =>
                      `block px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                        isActive ? 'text-accent bg-accent/10' : 'text-gray-400 hover:text-white hover:bg-primary-700'
                      }`
                    }
                  >
                    Watchlist
                  </NavLink>
                  <button
                    onClick={() => { logout(); setIsMenuOpen(false); }}
                    className="w-full text-left block px-4 py-2.5 rounded-xl text-sm font-medium text-danger hover:bg-danger/10 transition-all"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <div className="flex gap-2 pt-2">
                  <Link
                    to="/login"
                    onClick={() => setIsMenuOpen(false)}
                    className="btn-secondary flex-1 text-center py-2"
                  >
                    Sign in
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setIsMenuOpen(false)}
                    className="btn-primary flex-1 text-center py-2"
                  >
                    Get Started
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export default Navbar;
