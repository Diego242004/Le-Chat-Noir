import { createContext, useContext, useState, useMemo } from 'react';

const QuoteContext = createContext(null);

export function QuoteProvider({ children }) {
  const [quoteItems, setQuoteItems] = useState([]);
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);

  const addToQuote = (service) => {
    setQuoteItems((prev) => {
      if (prev.some((item) => item.id === service.id)) return prev;
      return [...prev, service];
    });
  };

  const removeFromQuote = (serviceId) => {
    setQuoteItems((prev) => prev.filter((item) => item.id !== serviceId));
  };

  const toggleQuoteItem = (service) => {
    setQuoteItems((prev) => {
      const exists = prev.some((item) => item.id === service.id);
      if (exists) {
        return prev.filter((item) => item.id !== service.id);
      }
      return [...prev, service];
    });
  };

  const isInQuote = (serviceId) =>
    quoteItems.some((item) => item.id === serviceId);

  const clearQuote = () => setQuoteItems([]);

  const totalServices = quoteItems.length;

  const estimatedTotal = useMemo(
    () => quoteItems.reduce((acc, item) => acc + item.priceFrom, 0),
    [quoteItems]
  );

  const value = {
    quoteItems,
    isQuoteOpen,
    openQuote: () => setIsQuoteOpen(true),
    closeQuote: () => setIsQuoteOpen(false),
    addToQuote,
    removeFromQuote,
    toggleQuoteItem,
    isInQuote,
    clearQuote,
    totalServices,
    estimatedTotal,
  };

  return (
    <QuoteContext.Provider value={value}>{children}</QuoteContext.Provider>
  );
}

export function useQuote() {
  const context = useContext(QuoteContext);
  if (!context) {
    throw new Error('useQuote debe utilizarse dentro de un QuoteProvider');
  }
  return context;
}
