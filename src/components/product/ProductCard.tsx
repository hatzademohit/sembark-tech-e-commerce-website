import { Link } from 'react-router-dom';
import { formatCurrency } from '../../utils/formatCurrency';
import type { Product } from '../../types';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  return (
    <article
      className="group bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg hover:border-emerald-200 transition-all duration-300 animate-fade-in-up"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <Link
        to={`/product/${product.id}/details`}
        className="block no-underline"
        aria-label={`View details for ${product.title}`}
      >
        <div className="aspect-square overflow-hidden bg-gray-100">
          <img
            src={product.images?.[0] || ''}
            alt={product.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src =
                'https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=400';
            }}
          />
        </div>
      </Link>
      <div className="p-4">
        <span className="text-[11px] font-medium text-emerald-600 bg-emerald-50 rounded-full px-2 py-0.5 uppercase tracking-wide">
          {product.category.name}
        </span>
        <Link
          to={`/product/${product.id}/details`}
          className="no-underline"
        >
          <h3 className="mt-2 text-sm font-semibold text-gray-900 line-clamp-2 group-hover:text-emerald-600 transition-colors">
            {product.title}
          </h3>
        </Link>
        <div className="mt-2 flex items-center justify-between">
          <span className="text-lg font-bold text-gray-900">
            {formatCurrency(product.price)}
          </span>
          <Link
            to={`/product/${product.id}/details`}
            className="text-xs font-medium text-emerald-600 hover:text-emerald-700 transition-colors no-underline"
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}
