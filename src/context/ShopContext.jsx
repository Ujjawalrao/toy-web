import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import apiService from '../utils/api';
import fallbackProducts from '../data/products';
import { useAuth } from './AuthContext';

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

function isVisibleProduct(product) {
  return String(product.status || 'Active').trim().toLowerCase() === 'active';
}

export function ShopProvider({ children }) {
  const { user, isAuthenticated } = useAuth();
  const [products, setProducts] = useState(() =>
    fallbackProducts.map(normalizeProduct).filter(isVisibleProduct),
  );

  const getStorageKey = (type) => {
    const userKey = user?.email || user?.id || 'guest';
    return `tinyjoy_${type}_${userKey}`;
  };

  const getLegacyStorageKey = (type) => {
    const userKey = user?.email || user?.id || 'guest';
    return `tinyjoy_${type}_${userKey}`;
  };

  const [cart, setCart] = useState(() => {
    try {
      const storedCartKey = getStorageKey('cart');
      const storedCart = JSON.parse(localStorage.getItem(storedCartKey) || '[]');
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
      const storedWishlistKey = getStorageKey('wishlist');
      return (JSON.parse(localStorage.getItem(storedWishlistKey) || '[]')).map(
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
    const storedCartKey = getStorageKey('cart');
    const storedWishlistKey = getStorageKey('wishlist');

    try {
      const storedCart = JSON.parse(localStorage.getItem(storedCartKey) || '[]');
      setCart(
        storedCart.map((item) => ({
          ...item,
          id: String(item.id),
          quantity: typeof item.quantity === 'number' ? item.quantity : 1,
        }))
      );

      const storedWishlist = JSON.parse(localStorage.getItem(storedWishlistKey) || '[]');
      setWishlist(
        storedWishlist.map((item) => ({
          ...item,
          id: String(item.id),
        }))
      );
    } catch {
      setCart([]);
      setWishlist([]);
    }
  }, [user?.email, user?.id, isAuthenticated]);

  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await apiService.get('/products');
        const fetchedProducts = response?.data?.products;

        if (response?.success && Array.isArray(fetchedProducts)) {
          setProducts(fetchedProducts.map(normalizeProduct).filter(isVisibleProduct));
        }
      } catch (error) {
        console.warn('Unable to load products from API, using fallback data.', error);
      }
    }

    loadProducts();
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      localStorage.setItem(getStorageKey('cart'), JSON.stringify(cart));
    } else {
      localStorage.removeItem('tinyjoy_cart_guest');
    }
  }, [cart, isAuthenticated, user]);

  useEffect(() => {
    if (isAuthenticated) {
      localStorage.setItem(getStorageKey('wishlist'), JSON.stringify(wishlist));
    } else {
      localStorage.removeItem('tinyjoy_wishlist_guest');
    }
  }, [wishlist, isAuthenticated, user]);

  const persistOrderEntry = (entry) => {
    try {
      const existing = JSON.parse(localStorage.getItem('tinyjoy_admin_orders') || '[]');
      const next = [entry, ...existing].slice(0, 100);
      localStorage.setItem('tinyjoy_admin_orders', JSON.stringify(next));
      window.dispatchEvent(new Event('tinyjoy-orders-updated'));
    } catch (error) {
      console.warn('Unable to save order entry locally.', error);
    }
  };

  const addToCart = async (product) => {
    const normalizedProduct = { ...product, id: String(product.id || product._id) };

    setCart((current) => {
      const existing = current.find((item) => item.id === normalizedProduct.id);
      if (existing) {
        return current.map((item) =>
          item.id === normalizedProduct.id
            ? { ...item, quantity: (item.quantity || 1) + 1 }
            : item,
        );
      }
      return [...current, { ...normalizedProduct, quantity: 1, id: String(normalizedProduct.id) }];
    });

    // Order persistence is handled at checkout confirmation instead of cart addition.
    // This prevents admin orders from appearing before the user confirms their purchase.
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

  const saveOrderEntry = (entry) => persistOrderEntry(entry);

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
      saveOrderEntry,
    }),
    [cart, wishlist, products],
  );

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  return useContext(ShopContext);
}
