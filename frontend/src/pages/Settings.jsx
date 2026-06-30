import { motion } from 'framer-motion';
import { RiPaletteLine, RiBellLine, RiGlobalLine, RiCurrencyLine, RiShieldLine } from 'react-icons/ri';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useCurrency } from '../context/CurrencyContext';
import { userApi } from '../services/cryptoApi';
import { toast } from 'react-toastify';
import { useState } from 'react';

function SettingSection({ icon: Icon, title, children }) {
  return (
    <div className="glass-card p-6 mb-4">
      <h2 className="text-white font-bold mb-4 flex items-center gap-2">
        <Icon className="text-accent" /> {title}
      </h2>
      {children}
    </div>
  );
}

function Toggle({ checked, onChange, label, description }) {
  return (
    <div className="flex items-center justify-between py-3">
      <div>
        <p className="text-white text-sm font-medium">{label}</p>
        {description && <p className="text-gray-500 text-xs mt-0.5">{description}</p>}
      </div>
      <button
        onClick={onChange}
        className={`relative w-11 h-6 rounded-full transition-all ${checked ? 'bg-accent' : 'bg-primary-700'}`}
      >
        <div
          className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-all ${checked ? 'left-6' : 'left-1'}`}
        />
      </button>
    </div>
  );
}

function Settings() {
  const { user, updateUser } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { currency, currencies, changeCurrency } = useCurrency();
  const [isSaving, setIsSaving] = useState(false);
  const [prefs, setPrefs] = useState(user?.preferences || {});

  const updatePref = async (key, value) => {
    const newPrefs = { ...prefs, [key]: value };
    if (typeof key === 'string' && key.includes('.')) {
      const [parent, child] = key.split('.');
      newPrefs[parent] = { ...prefs[parent], [child]: value };
    }
    setPrefs(newPrefs);

    try {
      const { data } = await userApi.updatePreferences(newPrefs);
      updateUser({ preferences: data.preferences });
    } catch {
      toast.error('Failed to save settings');
    }
  };

  const handleNotifToggle = async (key) => {
    const newNotifs = { ...prefs.notifications, [key]: !prefs.notifications?.[key] };
    await updatePref('notifications', newNotifs);
  };

  return (
    <div className="page-container max-w-2xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <h1 className="text-3xl font-black text-white">Settings</h1>
        <p className="text-gray-400 mt-1">Customize your CryptoDash experience</p>
      </motion.div>

      {/* Theme */}
      <SettingSection icon={RiPaletteLine} title="Appearance">
        <div className="flex items-center gap-3">
          {['dark', 'light'].map((t) => (
            <button
              key={t}
              onClick={t !== theme ? toggleTheme : undefined}
              className={`flex-1 py-3 rounded-xl border text-sm font-medium transition-all capitalize ${
                theme === t
                  ? 'border-accent bg-accent/10 text-accent'
                  : 'border-card-border text-gray-400 hover:border-gray-500'
              }`}
            >
              {t === 'dark' ? '🌙' : '☀️'} {t} Mode
            </button>
          ))}
        </div>
      </SettingSection>

      {/* Currency */}
      <SettingSection icon={RiCurrencyLine} title="Currency">
        <div className="grid grid-cols-3 gap-2">
          {currencies.map((c) => (
            <button
              key={c.code}
              onClick={() => changeCurrency(c.code)}
              className={`py-2.5 px-3 rounded-xl border text-sm font-medium transition-all ${
                currency === c.code
                  ? 'border-accent bg-accent/10 text-accent'
                  : 'border-card-border text-gray-400 hover:border-gray-500'
              }`}
            >
              {c.symbol} {c.code}
            </button>
          ))}
        </div>
      </SettingSection>

      {/* Notifications */}
      <SettingSection icon={RiBellLine} title="Notifications">
        <div className="divide-y divide-card-border/50">
          <Toggle
            checked={prefs.notifications?.email ?? true}
            onChange={() => handleNotifToggle('email')}
            label="Email Notifications"
            description="Receive important updates via email"
          />
          <Toggle
            checked={prefs.notifications?.priceAlerts ?? true}
            onChange={() => handleNotifToggle('priceAlerts')}
            label="Price Alerts"
            description="Get notified when your price alerts are triggered"
          />
          <Toggle
            checked={prefs.notifications?.news ?? false}
            onChange={() => handleNotifToggle('news')}
            label="News Digest"
            description="Weekly digest of top crypto news"
          />
        </div>
      </SettingSection>

      {/* Privacy */}
      <SettingSection icon={RiShieldLine} title="Privacy">
        <div className="divide-y divide-card-border/50">
          <Toggle
            checked={prefs.privacy?.showPortfolio ?? false}
            onChange={() => updatePref('privacy', { ...prefs.privacy, showPortfolio: !prefs.privacy?.showPortfolio })}
            label="Public Portfolio"
            description="Allow others to see your portfolio"
          />
          <Toggle
            checked={prefs.privacy?.showWatchlist ?? false}
            onChange={() => updatePref('privacy', { ...prefs.privacy, showWatchlist: !prefs.privacy?.showWatchlist })}
            label="Public Watchlist"
            description="Allow others to see your watchlist"
          />
        </div>
      </SettingSection>
    </div>
  );
}

export default Settings;
