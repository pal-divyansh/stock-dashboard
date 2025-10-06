import { createContext, useContext, useState, useEffect } from 'react';
import { stockAPI } from '../utils/api';
import socketService from '../utils/socket';

const StockContext = createContext();

export const useStock = () => {
  const context = useContext(StockContext);
  if (!context) {
    throw new Error('useStock must be used within a StockProvider');
  }
  return context;
};

export const StockProvider = ({ children }) => {
  const [stocks, setStocks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    fetchStocks();
    setupSocketListeners();

    return () => {
      socketService.offPriceUpdate();
      socketService.offPriceAlert();
    };
  }, []);

  const fetchStocks = async () => {
    try {
      setLoading(true);
      const response = await stockAPI.getStocks();
      setStocks(response.data.data);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch stocks');
    } finally {
      setLoading(false);
    }
  };

  const setupSocketListeners = () => {
    socketService.connect();

    socketService.onPriceUpdate((data) => {
      setStocks((prevStocks) =>
        prevStocks.map((stock) =>
          stock.symbol === data.symbol
            ? { ...stock, ...data }
            : stock
        )
      );
    });

    socketService.onPriceAlert((alert) => {
      setAlerts((prevAlerts) => [...prevAlerts, alert]);
      
      // Show browser notification if permitted
      if ('Notification' in window && Notification.permission === 'granted') {
        new Notification('Price Alert', {
          body: alert.message,
          icon: '/vite.svg',
        });
      }
    });
  };

  const getStockBySymbol = (symbol) => {
    return stocks.find((stock) => stock.symbol === symbol);
  };

  const dismissAlert = (index) => {
    setAlerts((prevAlerts) => prevAlerts.filter((_, i) => i !== index));
  };

  const requestNotificationPermission = () => {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  };

  const value = {
    stocks,
    loading,
    error,
    alerts,
    fetchStocks,
    getStockBySymbol,
    dismissAlert,
    requestNotificationPermission,
  };

  return <StockContext.Provider value={value}>{children}</StockContext.Provider>;
};
