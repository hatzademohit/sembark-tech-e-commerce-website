import { ShoppingCart } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatCurrency } from '../../utils/formatCurrency';

export default function Footer() {
  const { totalItems, totalValue } = useCart();

  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-white">Sembark</span>
            <span className="text-gray-500">|</span>
            <span className="text-sm">E-Commerce Store</span>
          </div>
          <div className="flex items-center gap-2 bg-gray-800 rounded-full px-4 py-2">
            <ShoppingCart className="w-4 h-4 text-emerald-400" />
            <span className="text-sm font-medium">
              {totalItems} {totalItems === 1 ? 'item' : 'items'}
            </span>
            <span className="text-gray-600">|</span>
            <span className="text-sm font-semibold text-emerald-400">
              {formatCurrency(totalValue)}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
