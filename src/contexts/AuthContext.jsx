import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('aquatic_user');
      return saved ? JSON.parse(saved) : null;
    } catch { return null; }
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      localStorage.setItem('aquatic_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('aquatic_user');
    }
  }, [user]);

  const login = (userData) => {
    setUser({
      id: userData.id || 'user-' + Date.now(),
      name: userData.name || '',
      email: userData.email || '',
      phone: userData.phone || '',
      userType: userData.userType || 'retail',
      loyaltyPoints: userData.loyaltyPoints || 0,
      referralCode: userData.referralCode || 'AQ' + Math.random().toString(36).substring(2, 8).toUpperCase(),
      isAdmin: userData.isAdmin || false,
      createdAt: userData.createdAt || new Date().toISOString(),
    });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('aquatic_user');
  };

  const updateProfile = (updates) => {
    setUser(prev => prev ? { ...prev, ...updates } : null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, updateProfile, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
