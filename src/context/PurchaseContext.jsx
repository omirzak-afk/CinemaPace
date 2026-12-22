import { createContext, useContext, useState, useEffect } from 'react';

const PurchaseContext = createContext();

export function PurchaseProvider({ children }) {

  const [purchases, setPurchases] = useState(() => {
    try {
      const saved = localStorage.getItem('cinema_purchases');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });


  useEffect(() => {
    localStorage.setItem('cinema_purchases', JSON.stringify(purchases));
  }, [purchases]);


  const addPurchase = (movie, quantity) => {
    const newPurchase = {
      id: globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random()}`, 
      movieId: movie.id,
      title: movie.title,
      price: movie.price,
      quantity,
      total: movie.price * quantity,
      date: new Date().toLocaleDateString('ru-RU'),
    };
    setPurchases((prev) => [newPurchase, ...prev]);
  };


  const clearPurchases = () => setPurchases([]);

  const totalTickets = purchases.reduce((sum, p) => sum + p.quantity, 0);
  const totalSpent = purchases.reduce((sum, p) => sum + p.total, 0);

  return (
    <PurchaseContext.Provider
      value={{
        purchases,
        addPurchase,
        clearPurchases,
        totalTickets,
        totalSpent,
      }}
    >
      {children}
    </PurchaseContext.Provider>
  );
}

export const usePurchases = () => useContext(PurchaseContext);