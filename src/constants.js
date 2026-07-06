// API Configuration
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Routes
export const ROUTES = {
  HOME: '/',
  ABOUT: '/about',
  CONTACT: '/contact',
  CART: '/cart',
  WISHLIST: '/wishlist',
  LOGIN: '/login',
  SIGNIN: '/signin',
  NEW_ARRIVALS: '/new-arrivals',
};

// App Configuration
export const APP_NAME = 'TinyJoy';
export const APP_DESCRIPTION = 'Your trusted kids toy and baby care store';

// Pagination
export const ITEMS_PER_PAGE = 12;

// Toast Messages
export const MESSAGES = {
  SUCCESS: 'Operation successful!',
  ERROR: 'Something went wrong. Please try again.',
  LOADING: 'Loading...',
  ADDED_TO_CART: 'Item added to cart!',
  REMOVED_FROM_CART: 'Item removed from cart.',
  ADDED_TO_WISHLIST: 'Item added to wishlist!',
  REMOVED_FROM_WISHLIST: 'Item removed from wishlist.',
};
