import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { ArrowLeft, ShoppingCart, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { useProductDetail } from '../../hooks/useProductDetail';
import { useCart } from '../../context/CartContext';
import Breadcrumb from '../../components/common/Breadcrumb';
import { ProductDetailSkeleton } from '../../components/product/ProductSkeleton';
import { formatCurrency } from '../../utils/formatCurrency';
import { RECENTLY_VIEWED_KEY, MAX_RECENTLY_VIEWED } from '../../utils/constants';
import type { Product } from '../../types';

function addRecentlyViewed(product: Product) {
  try {
    const raw = localStorage.getItem(RECENTLY_VIEWED_KEY);
    const items: Product[] = raw ? JSON.parse(raw) : [];
    const filtered = items.filter((i) => i.id !== product.id);
    filtered.unshift(product);
    localStorage.setItem(
      RECENTLY_VIEWED_KEY,
      JSON.stringify(filtered.slice(0, MAX_RECENTLY_VIEWED)),
    );
  } catch {
    // ignore storage errors
  }
}

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addItem, items } = useCart();
  const numericId = id ? parseInt(id, 10) : undefined;
  const { data: product, loading, error } = useProductDetail(numericId);
  const [addedToCart, setAddedToCart] = useState(false);
  const [currentImageIdx, setCurrentImageIdx] = useState(0);

  const isInCart = product
    ? items.some((i) => i.product.id === product.id)
    : false;

  useEffect(() => {
    if (product) {
      addRecentlyViewed(product);
    }
  }, [product]);

  useEffect(() => {
    setCurrentImageIdx(0);
    setAddedToCart(false);
  }, [id]);

  const handleAddToCart = () => {
    if (product) {
      addItem(product);
      setAddedToCart(true);
    }
  };

  if (loading) {
    return (
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ProductDetailSkeleton />
      </main>
    );
  }

  if (error || !product) {
    return (
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mb-4">
            <svg className="w-8 h-8 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-1">
            Product not found
          </h3>
          <p className="text-sm text-gray-500 mb-4">
            {error || 'The product you are looking for does not exist.'}
          </p>
          <button
            onClick={() => navigate('/')}
            className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium px-5 py-2.5 rounded-lg transition-colors"
          >
            Browse Products
          </button>
        </div>
      </main>
    );
  }

  const images =
    product.images && product.images.length > 0
      ? product.images
      : ['https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=600'];

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-emerald-600 transition-colors mb-4 group"
        aria-label="Back to products"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
        Back to Products
      </button>

      <Breadcrumb
        items={[
          { label: product.category.name, to: `/?categoryId=${product.category.id}` },
          { label: product.title },
        ]}
      />

      <div className="grid md:grid-cols-2 gap-8 mt-6 animate-fade-in">
        <div className="space-y-4">
          <div className="aspect-square rounded-xl overflow-hidden bg-gray-100">
            <img
              src={images[currentImageIdx]}
              alt={product.title}
              className="w-full h-full object-cover"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src =
                  'https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=600';
              }}
            />
          </div>
          {images.length > 1 && (
            <div className="flex items-center gap-2">
              <button
                onClick={() =>
                  setCurrentImageIdx((prev) =>
                    prev === 0 ? images.length - 1 : prev - 1,
                  )
                }
                className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div className="flex gap-2 flex-1 justify-center">
                {images.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentImageIdx(idx)}
                    className={`w-2.5 h-2.5 rounded-full transition-colors ${
                      idx === currentImageIdx
                        ? 'bg-emerald-600'
                        : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                    aria-label={`View image ${idx + 1}`}
                  />
                ))}
              </div>
              <button
                onClick={() =>
                  setCurrentImageIdx((prev) =>
                    prev === images.length - 1 ? 0 : prev + 1,
                  )
                }
                className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors"
                aria-label="Next image"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div>
            <span className="text-xs font-medium text-emerald-600 bg-emerald-50 rounded-full px-2.5 py-1 uppercase tracking-wide">
              {product.category.name}
            </span>
            <h1 className="mt-3 text-2xl sm:text-3xl font-bold text-gray-900">
              {product.title}
            </h1>
          </div>

          <p className="text-3xl font-bold text-gray-900">
            {formatCurrency(product.price)}
          </p>

          <div className="prose prose-sm text-gray-600">
            <p>{product.description}</p>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={addedToCart}
            className={`inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold transition-all ${
              addedToCart
                ? 'bg-emerald-100 text-emerald-700 cursor-default'
                : 'bg-emerald-600 hover:bg-emerald-700 text-white hover:shadow-lg hover:shadow-emerald-200 active:scale-[0.98]'
            }`}
            aria-label={
              addedToCart ? 'Already in cart' : `Add ${product.title} to cart`
            }
          >
            {addedToCart || isInCart ? (
              <>
                <Check className="w-5 h-5" />
                Added to Cart
              </>
            ) : (
              <>
                <ShoppingCart className="w-5 h-5" />
                Add to Cart
              </>
            )}
          </button>
        </div>
      </div>
    </main>
  );
}
