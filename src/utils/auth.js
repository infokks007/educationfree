const STORAGE_KEY = 'educationfree_user';
const VERIFICATION_KEY = 'educationfree_verification';

export const authService = {
  login: (userData) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(userData));
  },

  logout: () => {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(VERIFICATION_KEY);
  },

  getCurrentUser: () => {
    const user = localStorage.getItem(STORAGE_KEY);
    return user ? JSON.parse(user) : null;
  },

  isAuthenticated: () => {
    return localStorage.getItem(STORAGE_KEY) !== null;
  },

  setVerified: (category) => {
    const verifications = JSON.parse(localStorage.getItem(VERIFICATION_KEY) || '{}');
    verifications[category] = true;
    localStorage.setItem(VERIFICATION_KEY, JSON.stringify(verifications));
  },

  isVerified: (category) => {
    const verifications = JSON.parse(localStorage.getItem(VERIFICATION_KEY) || '{}');
    return verifications[category] === true;
  }
};
