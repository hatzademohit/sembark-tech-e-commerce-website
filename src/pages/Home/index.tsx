import { useSearchParams } from 'react-router-dom';
import { useMemo } from 'react';
import ProductGrid from '../../components/product/ProductGrid';
import CategoryFilter from '../../components/filters/CategoryFilter';
import SortDropdown from '../../components/filters/SortDropdown';
import { useProducts } from '../../hooks/useProducts';
import { useCategories } from '../../hooks/useCategories';
import type { SortOption } from '../../components/filters/SortDropdown';
import { Filter, X } from 'lucide-react';

export default function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { data: categories, loading: categoriesLoading } = useCategories();

  const selectedCategories = useMemo(() => {
    const catParam = searchParams.get('categoryId');
    if (!catParam) return [];
    return catParam.split(',').map(Number).filter((n) => !isNaN(n));
  }, [searchParams]);

  const sort = (searchParams.get('sort') || '') as SortOption;

  const { data: products, loading, error, refetch } = useProducts({
    categoryId: selectedCategories.length > 0 ? selectedCategories : undefined,
    sort: sort || undefined,
    limit: 50,
  });

  const handleCategoryChange = (ids: number[]) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (ids.length > 0) {
        next.set('categoryId', ids.join(','));
      } else {
        next.delete('categoryId');
      }
      return next;
    });
  };

  const handleSortChange = (value: SortOption) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (value) {
        next.set('sort', value);
      } else {
        next.delete('sort');
      }
      return next;
    });
  };

  const hasFilters = selectedCategories.length > 0 || sort !== '';

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
          Our Products
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Discover our curated collection of premium products
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <aside className="lg:w-64 flex-shrink-0" aria-label="Product filters">
          <CategoryFilter
            categories={categories}
            selected={selectedCategories}
            onChange={handleCategoryChange}
            loading={categoriesLoading}
          />
        </aside>

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-gray-400" />
              <span className="text-sm text-gray-500">
                {products.length} product{products.length !== 1 ? 's' : ''}
              </span>
              {selectedCategories.length > 0 && (
                <span className="text-sm text-gray-400">
                  in {selectedCategories.length} categor{selectedCategories.length !== 1 ? 'ies' : 'y'}
                </span>
              )}
            </div>
            <div className="flex items-center gap-3">
              {hasFilters && (
                <button
                  onClick={() => setSearchParams({})}
                  className="flex items-center gap-1 text-xs text-red-500 hover:text-red-600 font-medium transition-colors"
                  aria-label="Clear all filters"
                >
                  <X className="w-3 h-3" />
                  Clear filters
                </button>
              )}
              <SortDropdown value={sort} onChange={handleSortChange} />
            </div>
          </div>

          <ProductGrid
            products={products}
            loading={loading}
            error={error}
            onRetry={refetch}
          />
        </div>
      </div>
    </main>
  );
}
