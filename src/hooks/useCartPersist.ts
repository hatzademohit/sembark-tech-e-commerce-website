import { useCart } from '../context/CartContext';

export function useCartPersist() {
  const cart = useCart();
  return cart;
}
