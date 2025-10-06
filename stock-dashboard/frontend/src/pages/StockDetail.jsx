import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useStock } from '../context/StockContext';
import { useAuth } from '../context/AuthContext';
import { watchlistAPI } from '../utils/api';
import StockChart from '../components/StockChart';
import { ArrowLeft, Star, Bell, TrendingUp, TrendingDown } from 'lucide-react';

const StockDetail = () => {
  const { symbol } = useParams();
  const navigate = useNavigate();
  const { getStockBySymbol } = useStock();
  const { isAuthenticated } = useAuth();
  const [stock, setStock] = useState(null);
  const [targetPrice, setTargetPrice] = useState('');
  const [alertMessage, setAlertMessage] = useState('');
  const [watchlistMessage, setWatchlistMessage] = useState('');

  useEffect(() => {
    const stockData = getStockBySymbol(symbol);
    if (stockData) {
      setStock(stockData);
    }
  }, [symbol, getStockBySymbol]);

  const handleAddToWatchlist = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    try {
      await watchlistAPI.addToWatchlist(symbol);
      setWatchlistMessage('Added to watchlist successfully!');
      setTimeout(() => setWatchlistMessage(''), 3000);
    } catch (err) {
      setWatchlistMessage(err.response?.data?.error || 'Failed to add to watchlist');
      setTimeout(() => setWatchlistMessage(''), 3000);
    }
  };

  const handleSetAlert = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    try {
      await watchlistAPI.addPriceAlert(symbol, parseFloat(targetPrice));
      setAlertMessage('Price alert set successfully!');
      setTargetPrice('');
      setTimeout(() => setAlertMessage(''), 3000);
    } catch (err) {
      setAlertMessage(err.response?.data?.error || 'Failed to set alert');
      setTimeout(() => setAlertMessage(''), 3000);
    }
  };

  if (!stock) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const isPositive = stock.changePercent >= 0;
  const priceClass = isPositive ? 'price-up' : 'price-down';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-6"
      >
        <ArrowLeft className="h-5 w-5" />
        <span>Back</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Stock Info */}
        <div className="lg:col-span-1">
          <div className="card">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                  {stock.symbol}
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mt-1">
                  {stock.name}
                </p>
              </div>
              {isPositive ? (
                <TrendingUp className="h-8 w-8 text-green-600 dark:text-green-400" />
              ) : (
                <TrendingDown className="h-8 w-8 text-red-600 dark:text-red-400" />
              )}
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-4xl font-bold text-gray-900 dark:text-white">
                  ${stock.price.toFixed(2)}
                </p>
                <p className={`text-lg font-semibold ${priceClass} mt-2`}>
                  {isPositive ? '+' : ''}
                  {stock.change?.toFixed(2)} ({isPositive ? '+' : ''}
                  {stock.changePercent?.toFixed(2)}%)
                </p>
              </div>

              <div className="pt-4 border-t border-gray-200 dark:border-gray-700 space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Volume</span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {(stock.volume || 0).toLocaleString()}
                  </span>
                </div>
              </div>

              {isAuthenticated && (
                <div className="pt-4 space-y-3">
                  <button
                    onClick={handleAddToWatchlist}
                    className="w-full flex items-center justify-center space-x-2 btn-secondary"
                  >
                    <Star className="h-4 w-4" />
                    <span>Add to Watchlist</span>
                  </button>
                  {watchlistMessage && (
                    <p className="text-sm text-center text-green-600 dark:text-green-400">
                      {watchlistMessage}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Price Alert */}
          {isAuthenticated && (
            <div className="card mt-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Set Price Alert
              </h3>
              <form onSubmit={handleSetAlert} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Target Price
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={targetPrice}
                    onChange={(e) => setTargetPrice(e.target.value)}
                    placeholder="Enter target price"
                    className="input-field"
                    required
                  />
                </div>
                <button type="submit" className="w-full btn-primary flex items-center justify-center space-x-2">
                  <Bell className="h-4 w-4" />
                  <span>Set Alert</span>
                </button>
                {alertMessage && (
                  <p className="text-sm text-center text-green-600 dark:text-green-400">
                    {alertMessage}
                  </p>
                )}
              </form>
            </div>
          )}
        </div>

        {/* Chart */}
        <div className="lg:col-span-2">
          <StockChart symbol={symbol} />
        </div>
      </div>
    </div>
  );
};

export default StockDetail;
