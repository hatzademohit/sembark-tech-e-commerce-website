import axiosInstance from './axiosInstance';
import { API_ENDPOINTS } from '../utils/constants';
import type { Product } from '../types';

export interface GetProductsParams {
  categoryId?: number[];
  price_min?: number;
  price_max?: number;
  sort?: string;
  offset?: number;
  limit?: number;
}

export async function getProducts(
  params: GetProductsParams = {},
): Promise<Product[]> {
  const queryParams: Record<string, string> = {};

  if (params.categoryId && params.categoryId.length === 1) {
    queryParams.categoryId = String(params.categoryId[0]);
  }

  if (params.price_min !== undefined) {
    queryParams.price_min = String(params.price_min);
  }
  if (params.price_max !== undefined) {
    queryParams.price_max = String(params.price_max);
  }

  if (params.offset !== undefined) {
    queryParams.offset = String(params.offset);
  }
  if (params.limit !== undefined) {
    queryParams.limit = String(params.limit);
  }

  const response = await axiosInstance.get<Product[]>(API_ENDPOINTS.PRODUCTS, {
    params: queryParams,
  });

  let products = response.data;

  if (params.categoryId && params.categoryId.length > 1) {
    products = products.filter((p) =>
      params.categoryId!.includes(p.category.id),
    );
  }

  if (params.sort) {
    switch (params.sort) {
      case 'price_asc':
        products = [...products].sort((a, b) => a.price - b.price);
        break;
      case 'price_desc':
        products = [...products].sort((a, b) => b.price - a.price);
        break;
      case 'name_asc':
        products = [...products].sort((a, b) =>
          a.title.localeCompare(b.title),
        );
        break;
    }
  }

  return products;
}

export async function getProductById(id: number): Promise<Product> {
  const response = await axiosInstance.get<Product>(
    API_ENDPOINTS.PRODUCT_BY_ID(id),
  );
  return response.data;
}
