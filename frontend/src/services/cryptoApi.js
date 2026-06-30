import api from './api';

export const cryptoApi = {
  getGlobalData: () => api.get('/crypto/global'),
  getMarkets: (params) => api.get('/crypto/markets', { params }),
  getCoinDetails: (id) => api.get(`/crypto/coins/${id}`),
  getCoinChart: (id, params) => api.get(`/crypto/coins/${id}/chart`, { params }),
  getCoinOHLC: (id, params) => api.get(`/crypto/coins/${id}/ohlc`, { params }),
  getTrending: () => api.get('/crypto/trending'),
  search: (q) => api.get('/crypto/search', { params: { q } }),
  getFearAndGreed: () => api.get('/crypto/fear-greed'),
  getExchanges: (page) => api.get('/crypto/exchanges', { params: { page } }),
  getPrices: (ids, currencies) => api.get('/crypto/prices', { params: { ids, currencies } }),
};

export const newsApi = {
  getNews: (params) => api.get('/news', { params }),
};

export const portfolioApi = {
  getPortfolio: () => api.get('/portfolio'),
  addAsset: (data) => api.post('/portfolio/assets', data),
  updateAsset: (coinId, data) => api.put(`/portfolio/assets/${coinId}`, data),
  removeAsset: (coinId) => api.delete(`/portfolio/assets/${coinId}`),
  clearPortfolio: () => api.delete('/portfolio'),
};

export const watchlistApi = {
  getWatchlist: () => api.get('/watchlist'),
  addCoin: (data) => api.post('/watchlist', data),
  removeCoin: (coinId) => api.delete(`/watchlist/${coinId}`),
  checkCoin: (coinId) => api.get(`/watchlist/check/${coinId}`),
};

export const alertApi = {
  getAlerts: () => api.get('/alerts'),
  createAlert: (data) => api.post('/alerts', data),
  deleteAlert: (id) => api.delete(`/alerts/${id}`),
  toggleAlert: (id) => api.patch(`/alerts/${id}/toggle`),
};

export const userApi = {
  getProfile: () => api.get('/users/profile'),
  updateProfile: (data) => api.put('/users/profile', data),
  uploadAvatar: (formData) =>
    api.post('/users/avatar', formData, { headers: { 'Content-Type': 'multipart/form-data' } }),
  updatePreferences: (data) => api.put('/users/preferences', data),
  deleteAccount: (data) => api.delete('/users/account', { data }),
  updatePassword: (data) => api.put('/auth/update-password', data),
};

export const feedbackApi = {
  submit: (data) => api.post('/feedback', data),
};

export const adminApi = {
  getStats: () => api.get('/admin/stats'),
  getUsers: (params) => api.get('/users', { params }),
  toggleUser: (id) => api.patch(`/users/${id}/toggle`),
  getFeedback: (params) => api.get('/admin/feedback', { params }),
  updateFeedback: (id, data) => api.patch(`/admin/feedback/${id}`, data),
  getSystem: () => api.get('/admin/system'),
};
