import { useCart } from '../../context/CartContext';
import { formatCurrency } from '../../utils/formatCurrency';

export default function CartSummary() {
  const { totalItems, totalValue, clearCart } = useCart();

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
      <h3 className="text-lg font-semibold text-gray-900">Order Summary</h3>
      <div className="space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">
            Items ({totalItems})
          </span>
          <span className="font-medium text-gray-900">
            {formatCurrency(totalValue)}
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Shipping</span>
          <span className="font-medium text-emerald-600">Free</span>
        </div>
        <div className="border-t border-gray-200 pt-3 flex justify-between">
          <span className="text-base font-semibold text-gray-900">Total</span>
          <span className="text-base font-bold text-gray-900">
            {formatCurrency(totalValue)}
          </span>
        </div>
      </div>
      <button
        className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold py-3 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        disabled={totalItems === 0}
        aria-label="Proceed to checkout"
      >
        Checkout
      </button>
      {totalItems > 0 && (
        <button
          onClick={clearCart}
          className="w-full text-sm text-red-500 hover:text-red-600 font-medium py-2 transition-colors"
          aria-label="Clear entire cart"
        >
          Clear Cart
        </button>
      )}
    </div>
  );
}
