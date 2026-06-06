import axiosInstance from './axiosInstance';
import { API_ENDPOINTS } from '../utils/constants';
import type { Category } from '../types';

export async function getCategories(): Promise<Category[]> {
  const response = await axiosInstance.get<Category[]>(
    API_ENDPOINTS.CATEGORIES,
  );
  return response.data;
}
