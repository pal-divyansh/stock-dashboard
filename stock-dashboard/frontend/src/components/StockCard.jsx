import { TrendingUp, TrendingDown, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const StockCard = ({ stock }) => {
  const isPositive = stock.changePercent >= 0;
  const priceClass = isPositive ? 'price-up' : 'price-down';
  const bgClass = isPositive ? 'bg-green-50 dark:bg-green-900/20' : 'bg-red-50 dark:bg-red-900/20';

  return (
    <div className="card hover:scale-105 transition-transform">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">
            {stock.symbol}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {stock.name}
          </p>
        </div>
        {isPositive ? (
          <TrendingUp className="h-6 w-6 text-green-600 dark:text-green-400" />
        ) : (
          <TrendingDown className="h-6 w-6 text-red-600 dark:text-red-400" />
        )}
      </div>

      <div className="space-y-2">
        <div className="flex items-baseline space-x-2">
          <span className="text-3xl font-bold text-gray-900 dark:text-white">
            ${stock.price.toFixed(2)}
          </span>
        </div>

        <div className={`inline-flex items-center px-3 py-1 rounded-full ${bgClass}`}>
          <span className={`text-sm font-semibold ${priceClass}`}>
            {isPositive ? '+' : ''}
            {stock.change?.toFixed(2)} ({isPositive ? '+' : ''}
            {stock.changePercent?.toFixed(2)}%)
          </span>
        </div>

        <div className="pt-2 border-t border-gray-200 dark:border-gray-700">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">Volume</span>
            <span className="font-medium text-gray-900 dark:text-white">
              {(stock.volume || 0).toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      <Link
        to={`/stock/${stock.symbol}`}
        className="mt-4 flex items-center justify-center space-x-2 w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
      >
        <span>View Details</span>
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
};

export default StockCard;
