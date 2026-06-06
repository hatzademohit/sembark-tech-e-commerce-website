export const API_BASE_URL = 'https://api.escuelajs.co/api/v1';

export const API_ENDPOINTS = {
  PRODUCTS: '/products',
  PRODUCT_BY_ID: (id: number) => `/products/${id}`,
  CATEGORIES: '/categories',
} as const;

export const CART_STORAGE_KEY = 'cart_items';

export const RECENTLY_VIEWED_KEY = 'recently_viewed';

export const MAX_RECENTLY_VIEWED = 5;
