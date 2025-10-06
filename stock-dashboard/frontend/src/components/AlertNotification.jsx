import { X, Bell } from 'lucide-react';
import { useStock } from '../context/StockContext';

const AlertNotification = () => {
  const { alerts, dismissAlert } = useStock();

  if (alerts.length === 0) return null;

  return (
    <div className="fixed top-20 right-4 z-50 space-y-2 max-w-sm">
      {alerts.map((alert, index) => (
        <div
          key={index}
          className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4 border-l-4 border-blue-600 animate-slide-in"
        >
          <div className="flex items-start justify-between">
            <div className="flex items-start space-x-3">
              <Bell className="h-5 w-5 text-blue-600 mt-0.5" />
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white">
                  Price Alert: {alert.symbol}
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  {alert.message}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                  Current: ${alert.currentPrice.toFixed(2)} | Target: $
                  {alert.targetPrice.toFixed(2)}
                </p>
              </div>
            </div>
            <button
              onClick={() => dismissAlert(index)}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AlertNotification;
