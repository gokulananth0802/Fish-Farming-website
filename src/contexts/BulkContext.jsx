import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const BulkContext = createContext();

// ── Bulk price calculator ──────────────────────────────────────
function computeBulkPrice(product, quantityKg) {
  if (!product?.bulkPricingTiers?.length || !product.bulkEligible) {
    return { pricePerKg: product?.pricePerKg || 0, discount: 0, tier: null };
  }

  // Sort tiers descending by minKg so we match the highest qualifying tier
  const sorted = [...product.bulkPricingTiers].sort((a, b) => b.minKg - a.minKg);
  const matched = sorted.find(t => quantityKg >= t.minKg);

  if (!matched) {
    return { pricePerKg: product.pricePerKg, discount: 0, tier: null };
  }

  const discountPct = matched.discount;
  const discountedPrice = Math.round(product.pricePerKg * (1 - discountPct / 100));
  return { pricePerKg: discountedPrice, discount: discountPct, tier: matched };
}

// ── Bulk weight options ────────────────────────────────────────
const BULK_WEIGHT_OPTIONS = [
  { id: 'b5',  kg: 5,   label: '5 kg' },
  { id: 'b10', kg: 10,  label: '10 kg' },
  { id: 'b25', kg: 25,  label: '25 kg' },
  { id: 'b50', kg: 50,  label: '50 kg' },
  { id: 'b100',kg: 100, label: '100 kg' },
];

// ── Provider ───────────────────────────────────────────────────
export function BulkProvider({ children }) {
  // Bulk mode toggle — session-scoped
  const [isBulkMode, setIsBulkMode] = useState(() => {
    try { return sessionStorage.getItem('ssrj_bulk_mode') === 'true'; }
    catch { return false; }
  });

  useEffect(() => {
    sessionStorage.setItem('ssrj_bulk_mode', String(isBulkMode));
  }, [isBulkMode]);

  const toggleBulkMode = useCallback(() => setIsBulkMode(prev => !prev), []);

  // ── Order Templates ──────────────────────────────────────────
  const [orderTemplates, setOrderTemplates] = useState(() => {
    try {
      const saved = localStorage.getItem('ssrj_order_templates');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem('ssrj_order_templates', JSON.stringify(orderTemplates));
  }, [orderTemplates]);

  const saveTemplate = useCallback((template) => {
    setOrderTemplates(prev => {
      const exists = prev.findIndex(t => t.id === template.id);
      if (exists >= 0) {
        const updated = [...prev];
        updated[exists] = { ...template, updatedAt: new Date().toISOString() };
        return updated;
      }
      return [...prev, {
        ...template,
        id: 'tpl-' + Date.now(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        lastUsedAt: null,
        isRecurring: false,
        recurrenceFrequency: null,
      }];
    });
  }, []);

  const deleteTemplate = useCallback((templateId) => {
    setOrderTemplates(prev => prev.filter(t => t.id !== templateId));
  }, []);

  const markTemplateUsed = useCallback((templateId) => {
    setOrderTemplates(prev =>
      prev.map(t => t.id === templateId ? { ...t, lastUsedAt: new Date().toISOString() } : t)
    );
  }, []);

  const updateTemplateRecurrence = useCallback((templateId, isRecurring, frequency) => {
    setOrderTemplates(prev =>
      prev.map(t => t.id === templateId ? { ...t, isRecurring, recurrenceFrequency: frequency } : t)
    );
  }, []);

  // ── Business account data ────────────────────────────────────
  const [businessAccount, setBusinessAccount] = useState(() => {
    try {
      const saved = localStorage.getItem('ssrj_business_account');
      return saved ? JSON.parse(saved) : null;
    } catch { return null; }
  });

  useEffect(() => {
    if (businessAccount) {
      localStorage.setItem('ssrj_business_account', JSON.stringify(businessAccount));
    } else {
      localStorage.removeItem('ssrj_business_account');
    }
  }, [businessAccount]);

  const registerBusiness = useCallback((data) => {
    const account = {
      ...data,
      businessId: 'biz-' + Date.now(),
      status: 'pending', // pending → verified → rejected
      registeredAt: new Date().toISOString(),
      accountManager: {
        name: 'Rajesh Kumar',
        phone: '+91 98765 43210',
        whatsapp: '919876543210',
      },
    };
    setBusinessAccount(account);

    // Auto-verify after 3 seconds (simulated)
    setTimeout(() => {
      setBusinessAccount(prev => prev ? { ...prev, status: 'verified' } : null);
    }, 3000);

    return account;
  }, []);

  const isBusinessVerified = businessAccount?.status === 'verified';

  return (
    <BulkContext.Provider value={{
      // Bulk mode
      isBulkMode, toggleBulkMode, setIsBulkMode,
      // Pricing
      getBulkPrice: computeBulkPrice,
      BULK_WEIGHT_OPTIONS,
      // Templates
      orderTemplates, saveTemplate, deleteTemplate,
      markTemplateUsed, updateTemplateRecurrence,
      // Business
      businessAccount, registerBusiness, isBusinessVerified,
      setBusinessAccount,
    }}>
      {children}
    </BulkContext.Provider>
  );
}

export const useBulk = () => useContext(BulkContext);
