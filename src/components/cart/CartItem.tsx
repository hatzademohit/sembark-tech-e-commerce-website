import { Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatCurrency } from '../../utils/formatCurrency';
import type { CartItem as CartItemType } from '../../types';

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeItem } = useCart();
  const { product, quantity } = item;

  return (
    <div className="flex gap-4 py-4 border-b border-gray-100 last:border-0 animate-fade-in">
      <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
        <img
          src={product.images?.[0] || ''}
          alt={product.title}
          className="w-full h-full object-cover"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src =
              'https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=200';
          }}
        />
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="text-sm font-semibold text-gray-900 truncate">
          {product.title}
        </h3>
        <p className="text-xs text-gray-500 mt-0.5">{product.category.name}</p>
        <div className="mt-2 flex items-center justify-between">
          <span className="text-sm font-bold text-gray-900">
            {formatCurrency(product.price * quantity)}
          </span>
          <span className="text-xs text-gray-400">
            {formatCurrency(product.price)} each
          </span>
        </div>
        <div className="mt-2 flex items-center gap-3">
          <div className="flex items-center border border-gray-200 rounded-lg">
            <button
              onClick={() => updateQuantity(product.id, quantity - 1)}
              className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-emerald-600 transition-colors"
              aria-label={`Decrease quantity of ${product.title}`}
              disabled={quantity <= 1}
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span
              className="w-8 text-center text-sm font-medium text-gray-900"
              aria-label={`Quantity: ${quantity}`}
            >
              {quantity}
            </span>
            <button
              onClick={() => updateQuantity(product.id, quantity + 1)}
              className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-emerald-600 transition-colors"
              aria-label={`Increase quantity of ${product.title}`}
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
          <button
            onClick={() => removeItem(product.id)}
            className="flex items-center gap-1 text-xs text-red-500 hover:text-red-600 transition-colors"
            aria-label={`Remove ${product.title} from cart`}
          >
            <Trash2 className="w-3.5 h-3.5" />
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}
