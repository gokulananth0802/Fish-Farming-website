import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('ssrj_user');
      return saved ? JSON.parse(saved) : null;
    } catch { return null; }
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      localStorage.setItem('ssrj_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('ssrj_user');
    }
  }, [user]);

  const login = (userData) => {
    setUser({
      id: userData.id || 'user-' + Date.now(),
      name: userData.name || '',
      email: userData.email || '',
      phone: userData.phone || '',
      userType: userData.userType || 'retail', // 'retail' | 'business'
      businessStatus: userData.businessStatus || null, // 'pending' | 'verified' | 'rejected'
      businessName: userData.businessName || '',
      businessType: userData.businessType || '',
      gstNumber: userData.gstNumber || '',
      monthlyVolume: userData.monthlyVolume || '',
      businessAddress: userData.businessAddress || '',
      productsOfInterest: userData.productsOfInterest || [],
      loyaltyPoints: userData.loyaltyPoints || 0,
      referralCode: userData.referralCode || 'SSRJ' + Math.random().toString(36).substring(2, 8).toUpperCase(),
      isAdmin: userData.isAdmin || false,
      createdAt: userData.createdAt || new Date().toISOString(),
    });
  };

  const loginBusiness = (userData) => {
    const businessUser = {
      id: 'biz-user-' + Date.now(),
      name: userData.contactName || '',
      email: userData.email || '',
      phone: userData.phone || '',
      userType: 'business',
      businessStatus: 'pending',
      businessName: userData.businessName || '',
      businessType: userData.businessType || '',
      gstNumber: userData.gstNumber || '',
      monthlyVolume: userData.monthlyVolume || '',
      businessAddress: userData.businessAddress || '',
      productsOfInterest: userData.productsOfInterest || [],
      loyaltyPoints: 0,
      referralCode: 'SSRJ' + Math.random().toString(36).substring(2, 8).toUpperCase(),
      isAdmin: false,
      createdAt: new Date().toISOString(),
    };
    setUser(businessUser);

    // Auto-verify after 3 seconds (simulated backend approval)
    setTimeout(() => {
      setUser(prev => prev ? { ...prev, businessStatus: 'verified' } : null);
    }, 3000);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('ssrj_user');
  };

  const updateProfile = (updates) => {
    setUser(prev => prev ? { ...prev, ...updates } : null);
  };

  const isBusiness = user?.userType === 'business';
  const isBusinessVerified = isBusiness && user?.businessStatus === 'verified';
  const isBusinessPending = isBusiness && user?.businessStatus === 'pending';

  return (
    <AuthContext.Provider value={{
      user, loading, login, loginBusiness, logout, updateProfile,
      isAuthenticated: !!user, isBusiness, isBusinessVerified, isBusinessPending,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
