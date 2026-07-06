import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import apiService from '../utils/api';
import fallbackProducts from '../data/products';

const ShopContext = createContext(null);

function normalizeProduct(product) {
  return {
    ...product,
    id: String(product.id || product._id),
    category: product.category || 'toys',
    section: product.section || '',
    path: product.path || '',
    tag: product.tag || '',
    price: product.price || '₹0',
    oldPrice: product.oldPrice || product.price || '₹0',
    image: product.image || '',
    description: product.description || '',
    stock: typeof product.stock === 'number' ? product.stock : 0,
    status: product.status || 'Active',
    isNewArrival: Boolean(product.isNewArrival),
  };
}

export function ShopProvider({ children }) {
  const [products, setProducts] = useState(() =>
    fallbackProducts.map(normalizeProduct),
  );

  const [cart, setCart] = useState(() => {
    try {
      const storedCart = JSON.parse(localStorage.getItem('tinyjoy_cart')) || [];
      return storedCart.map((item) => ({
        ...item,
        id: String(item.id),
        quantity: typeof item.quantity === 'number' ? item.quantity : 1,
      }));
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState(() => {
    try {
      return (JSON.parse(localStorage.getItem('tinyjoy_wishlist')) || []).map(
        (item) => ({
          ...item,
          id: String(item.id),
        }),
      );
    } catch {
      return [];
    }
  });

  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await apiService.get('/products');
        const fetchedProducts = response?.data?.products;

        if (response?.success && Array.isArray(fetchedProducts)) {
          setProducts(fetchedProducts.map(normalizeProduct));
        }
      } catch (error) {
        console.warn('Unable to load products from API, using fallback data.', error);
      }
    }

    loadProducts();
  }, []);

  useEffect(() => {
    localStorage.setItem('tinyjoy_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('tinyjoy_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const addToCart = (product) => {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id);
      if (existing) {
        return current.map((item) =>
          item.id === product.id
            ? { ...item, quantity: (item.quantity || 1) + 1 }
            : item,
        );
      }
      return [...current, { ...product, quantity: 1, id: String(product.id) }];
    });
  };

  const removeFromCart = (productId) => {
    setCart((current) => current.filter((item) => item.id !== String(productId)));
  };

  const updateCartQuantity = (productId, quantity) => {
    setCart((current) =>
      current
        .map((item) =>
          item.id === String(productId)
            ? { ...item, quantity: Math.max(1, quantity) }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const increaseQuantity = (productId) => {
    setCart((current) =>
      current.map((item) =>
        item.id === String(productId)
          ? { ...item, quantity: (item.quantity || 1) + 1 }
          : item,
      ),
    );
  };

  const decreaseQuantity = (productId) => {
    setCart((current) =>
      current
        .map((item) =>
          item.id === String(productId)
            ? { ...item, quantity: Math.max(0, (item.quantity || 1) - 1) }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const addToWishlist = (product) => {
    setWishlist((current) => {
      if (current.some((item) => item.id === String(product.id))) {
        return current;
      }
      return [...current, { ...product, id: String(product.id) }];
    });
  };

  const removeFromWishlist = (productId) => {
    setWishlist((current) => current.filter((item) => item.id !== String(productId)));
  };

  const isInCart = (productId) => cart.some((item) => item.id === String(productId));
  const isInWishlist = (productId) => wishlist.some((item) => item.id === String(productId));

  const value = useMemo(
    () => ({
      products,
      cart,
      wishlist,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      increaseQuantity,
      decreaseQuantity,
      addToWishlist,
      removeFromWishlist,
      isInCart,
      isInWishlist,
    }),
    [cart, wishlist, products],
  );

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  return useContext(ShopContext);
}
