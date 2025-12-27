import { USERS } from './mockData';

const TOKEN_KEY = 'pulse_token';
const USER_KEY = 'pulse_user';

export const AuthService = {
  login: async (email, password) => {
    // Mock network delay
    await new Promise(resolve => setTimeout(resolve, 800));

    const user = USERS.find(u => u.email === email);
    
    // Quick password check (mock: password = 'password')
    if (user && password === 'password') {
      const token = `mock-jwt-${user.id}-${Date.now()}`;
      if (typeof window !== 'undefined') {
        localStorage.setItem(TOKEN_KEY, token);
        localStorage.setItem(USER_KEY, JSON.stringify(user));
      }
      return { user, token };
    }
    
    throw new Error('Invalid credentials');
  },

  logout: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
    }
    // Force reload or redirect loop handled by caller
    window.location.href = '/login'; 
  },

  getUser: () => {
    if (typeof window !== 'undefined') {
       const u = localStorage.getItem(USER_KEY);
       return u ? JSON.parse(u) : null;
    }
    return null;
  },

  isAuthenticated: () => {
    if (typeof window !== 'undefined') {
      return !!localStorage.getItem(TOKEN_KEY);
    }
    return false;
  }
};
