import { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem('ssrj_cart');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem('ssrj_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product, weightOption, cleaningOption, quantity = 1) => {
    setCartItems(prev => {
      const key = `${product.id}-${weightOption?.id || 'default'}-${cleaningOption?.id || 'none'}`;
      const existing = prev.find(item => item.cartKey === key);
      if (existing) {
        return prev.map(item =>
          item.cartKey === key ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      const surcharge = cleaningOption?.surcharge || 0;
      const basePrice = weightOption?.price || product.weights?.[0]?.price || 0;
      const isBulk = weightOption?.id?.startsWith('bulk-') || false;
      return [...prev, {
        cartKey: key,
        productId: product.id,
        productName: product.englishName || product.localName,
        localName: product.localName,
        image: product.images?.[0]?.url || '',
        weightOption: weightOption || { weightGrams: 1000, price: product.weights?.[0]?.price || 0 },
        weightLabel: weightOption?.label || `${(weightOption?.weightGrams || 1000) >= 1000 ? (weightOption?.weightGrams || 1000) / 1000 + 'kg' : (weightOption?.weightGrams || 1000) + 'g'}`,
        cleaningOption: cleaningOption || null,
        cleaningName: cleaningOption?.name || 'Whole',
        surcharge,
        unitPrice: basePrice + surcharge,
        quantity,
        isBulkItem: isBulk,
        weightKg: (weightOption?.weightGrams || 1000) / 1000,
      }];
    });
  };

  const removeFromCart = (cartKey) => {
    setCartItems(prev => prev.filter(item => item.cartKey !== cartKey));
  };

  const updateQuantity = (cartKey, newQuantity) => {
    if (newQuantity < 1) return removeFromCart(cartKey);
    setCartItems(prev =>
      prev.map(item => item.cartKey === cartKey ? { ...item, quantity: newQuantity } : item)
    );
  };

  const updateCleaningOption = (cartKey, cleaningOption) => {
    setCartItems(prev =>
      prev.map(item => {
        if (item.cartKey !== cartKey) return item;
        const surcharge = cleaningOption?.surcharge || 0;
        const basePrice = item.weightOption?.price || item.unitPrice;
        return {
          ...item,
          cleaningOption,
          cleaningName: cleaningOption?.name || 'Whole',
          surcharge,
          unitPrice: basePrice + surcharge,
        };
      })
    );
  };

  const clearCart = () => setCartItems([]);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cartItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const totalWeightKg = cartItems.reduce((sum, item) => sum + (item.weightKg || 1) * item.quantity, 0);
  const hasBulkItems = cartItems.some(item => item.isBulkItem);

  return (
    <CartContext.Provider value={{
      cartItems, addToCart, removeFromCart, updateQuantity,
      updateCleaningOption, clearCart, cartCount, cartSubtotal,
      totalWeightKg, hasBulkItems, setCartItems,
    }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
