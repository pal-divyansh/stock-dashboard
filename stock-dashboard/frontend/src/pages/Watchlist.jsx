import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { watchlistAPI } from '../utils/api';
import { useStock } from '../context/StockContext';
import { Trash2, TrendingUp, TrendingDown, Star } from 'lucide-react';

const Watchlist = () => {
  const { isAuthenticated } = useAuth();
  const { stocks } = useStock();
  const navigate = useNavigate();
  const [watchlist, setWatchlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    fetchWatchlist();
  }, [isAuthenticated]);

  const fetchWatchlist = async () => {
    try {
      setLoading(true);
      const response = await watchlistAPI.getWatchlist();
      setWatchlist(response.data.data);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch watchlist');
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (symbol) => {
    try {
      await watchlistAPI.removeFromWatchlist(symbol);
      setWatchlist(watchlist.filter((s) => s !== symbol));
    } catch (err) {
      console.error('Failed to remove from watchlist:', err);
    }
  };

  const getStockData = (symbol) => {
    return stocks.find((s) => s.symbol === symbol);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
          <p className="text-red-800 dark:text-red-200">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center space-x-3 mb-8">
        <Star className="h-8 w-8 text-yellow-500" />
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          My Watchlist
        </h1>
      </div>

      {watchlist.length === 0 ? (
        <div className="card text-center py-12">
          <Star className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            Your watchlist is empty
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Start adding stocks to track their performance
          </p>
          <button
            onClick={() => navigate('/')}
            className="btn-primary"
          >
            Browse Stocks
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {watchlist.map((symbol) => {
            const stockData = getStockData(symbol);
            if (!stockData) return null;

            const isPositive = stockData.changePercent >= 0;
            const priceClass = isPositive ? 'price-up' : 'price-down';
            const bgClass = isPositive
              ? 'bg-green-50 dark:bg-green-900/20'
              : 'bg-red-50 dark:bg-red-900/20';

            return (
              <div key={symbol} className="card">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                      {stockData.symbol}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {stockData.name}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    {isPositive ? (
                      <TrendingUp className="h-6 w-6 text-green-600 dark:text-green-400" />
                    ) : (
                      <TrendingDown className="h-6 w-6 text-red-600 dark:text-red-400" />
                    )}
                    <button
                      onClick={() => handleRemove(symbol)}
                      className="text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-baseline space-x-2">
                    <span className="text-3xl font-bold text-gray-900 dark:text-white">
                      ${stockData.price.toFixed(2)}
                    </span>
                  </div>

                  <div className={`inline-flex items-center px-3 py-1 rounded-full ${bgClass}`}>
                    <span className={`text-sm font-semibold ${priceClass}`}>
                      {isPositive ? '+' : ''}
                      {stockData.change?.toFixed(2)} ({isPositive ? '+' : ''}
                      {stockData.changePercent?.toFixed(2)}%)
                    </span>
                  </div>

                  <div className="pt-2 border-t border-gray-200 dark:border-gray-700">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Volume</span>
                      <span className="font-medium text-gray-900 dark:text-white">
                        {(stockData.volume || 0).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => navigate(`/stock/${symbol}`)}
                  className="mt-4 w-full btn-primary"
                >
                  View Details
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Watchlist;
