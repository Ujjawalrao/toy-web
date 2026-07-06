# 🎯 Quick Developer Reference Guide

## Project Structure
```
tinyjoy-frontend/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── ErrorBoundary.jsx
│   │   └── ...
│   ├── pages/               # Route pages
│   │   ├── Home.jsx
│   │   ├── Cart.jsx
│   │   ├── Signin.jsx
│   │   ├── NotFound.jsx
│   │   └── ...
│   ├── routes/              # Route configuration
│   │   └── routes.jsx
│   ├── utils/               # Helper functions
│   │   ├── helpers.js       # General utilities
│   │   └── api.js           # API service
│   ├── context/             # State management (future)
│   ├── constants.js         # App constants
│   ├── App.jsx              # Main component
│   └── main.jsx             # Entry point
├── public/                  # Static assets
├── .env.example             # Environment template
├── .env.production          # Production config
├── vite.config.js           # Build config
└── package.json
```

## Development Commands

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run both build and preview
npm run prod

# Run linter
npm run lint
```

## API Usage

```javascript
import apiService from '@/utils/api';

// GET request
const { success, data, error } = await apiService.get('/products');

// POST request
const result = await apiService.post('/orders', {
  items: [],
  total: 100
});

// PUT request
const updated = await apiService.put('/products/1', { name: 'New Name' });

// DELETE request
const deleted = await apiService.delete('/products/1');
```

## Helper Functions

```javascript
import { 
  formatCurrency,
  formatDate,
  validateEmail,
  validatePhone,
  storage,
  debounce,
  throttle
} from '@/utils/helpers';

// Format currency
formatCurrency(1000);  // ₹1,000.00

// Format date
formatDate(new Date());  // May 13, 2026

// Validation
validateEmail('user@example.com');  // true
validatePhone('9876543210');  // true

// Local storage
storage.set('key', { value: 123 });
storage.get('key');  // { value: 123 }
storage.remove('key');
storage.clear();

// Debounce (delay function execution)
const handleSearch = debounce((query) => {
  // Search logic
}, 300);

// Throttle (limit function execution rate)
const handleScroll = throttle(() => {
  // Scroll logic
}, 1000);
```

## Routing

```javascript
import { Link } from 'react-router-dom';

// Navigation link
<Link to="/cart" className="...">
  Go to Cart
</Link>

// Routes are defined in src/routes/routes.jsx
// Add new routes there following the existing pattern
```

## Adding New Page

1. Create file in `src/pages/PageName.jsx`
2. Add route in `src/routes/routes.jsx`:
   ```javascript
   import PageName from '../pages/PageName';
   
   <Route path="/page-name" element={<PageName />} />
   ```
3. Add navigation link in components (e.g., Navbar)

## Adding New Component

1. Create file in `src/components/ComponentName.jsx`
2. Export as default
3. Import and use in pages/components

## Environment Variables

Create `.env` file:
```env
VITE_API_URL=http://localhost:5000/api
VITE_ENV=development
```

Access in code:
```javascript
const apiUrl = import.meta.env.VITE_API_URL;
const env = import.meta.env.VITE_ENV;
```

## Form Validation Example

```javascript
import { validateEmail } from '@/utils/helpers';

const [errors, setErrors] = useState({});

const handleSubmit = (e) => {
  e.preventDefault();
  const newErrors = {};

  if (!email) {
    newErrors.email = 'Email required';
  } else if (!validateEmail(email)) {
    newErrors.email = 'Invalid email';
  }

  setErrors(newErrors);
  if (Object.keys(newErrors).length === 0) {
    // Form valid, submit
  }
};
```

## Styling

- **Framework**: Tailwind CSS
- **Animations**: Framer Motion (motion/react)
- **Icons**: Remixicon
- **Approach**: Utility-first CSS

```jsx
// Tailwind classes
<div className="flex items-center justify-between px-4 py-2 bg-white rounded-lg shadow">
  <h1 className="text-2xl font-bold text-gray-900">Title</h1>
</div>

// Framer Motion
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.3 }}
>
  Content
</motion.div>

// Remixicon
<i className="ri-home-line text-2xl"></i>
```

## Error Handling

The app already has:
- ✅ Error Boundary (catches React errors)
- ✅ 404 Not Found page
- ✅ Unhandled promise rejection handler
- ✅ Form validation errors

For custom error handling:
```javascript
try {
  // Your code
} catch (error) {
  console.error('Error:', error);
  // Handle error
}
```

## State Management (Future)

Context API setup is already created in `src/context/`
To create a context:

```javascript
// src/context/YourContext.jsx
import { createContext, useState } from 'react';

export const YourContext = createContext();

export function YourProvider({ children }) {
  const [state, setState] = useState();

  return (
    <YourContext.Provider value={{ state, setState }}>
      {children}
    </YourContext.Provider>
  );
}
```

Use in `main.jsx`:
```javascript
<YourProvider>
  <App />
</YourProvider>
```

## Performance Tips

1. **Lazy load routes**: Use React.lazy() for large components
2. **Optimize images**: Use modern formats (WebP)
3. **Debounce search**: Prevent excessive API calls
4. **Memoize components**: Use React.memo() for expensive renders
5. **Code splitting**: Already configured in Vite

## Debugging

- Check `browser DevTools` Console for errors
- Use `React DevTools` browser extension
- Check Network tab for API calls
- Use `main.jsx` logging (production disabled)

## Common Issues

| Issue | Solution |
|-------|----------|
| API not working | Check .env API_URL |
| Page blank | Check Error Boundary in DevTools |
| Styles not applied | Check Tailwind CSS installed |
| Routes not working | Check routes.jsx imports |
| Build fails | Clear dist/ and reinstall node_modules |

## Resources

- [Vite Documentation](https://vite.dev/)
- [React Documentation](https://react.dev/)
- [React Router](https://reactrouter.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)

---

**Need help?** Check the PRODUCTION_READY.md and DEPLOYMENT_CHECKLIST.md files.
