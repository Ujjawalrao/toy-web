import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import apiService from '../utils/api';
import { useAuth } from '../context/AuthContext';

export default function ToyStoreAdminPanel() {
  const { user, token, logout } = useAuth();
  const navigate = useNavigate();
  const [activeMenu, setActiveMenu] = useState('Dashboard');
  const [search, setSearch] = useState('');
  const [products, setProducts] = useState([]);
  const [isSaving, setIsSaving] = useState(false);
  const [customers, setCustomers] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('tinyjoy_customers') || '[]');
    } catch {
      return [];
    }
  });

  console.log('Admin Panel - Auth State:', { user, token: token ? '✓ Token present' : '✗ No token' });

  useEffect(() => {
    async function loadProducts() {
      const response = await apiService.get('/products');
      if (response.success && Array.isArray(response.data.products)) {
        setProducts(response.data.products.map((product) => ({
          ...product,
          id: product._id || product.id,
        })));
      }
    }

    loadProducts();
  }, []);

  useEffect(() => {
    const syncCustomers = () => {
      try {
        setCustomers(JSON.parse(localStorage.getItem('tinyjoy_customers') || '[]'));
      } catch {
        setCustomers([]);
      }
    };

    syncCustomers();
    window.addEventListener('storage', syncCustomers);

    return () => window.removeEventListener('storage', syncCustomers);
  }, []);

  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const loadOrders = async () => {
      const localOrders = [];

      try {
        const storedOrders = JSON.parse(localStorage.getItem('tinyjoy_admin_orders') || '[]');
        if (Array.isArray(storedOrders)) {
          storedOrders.forEach((order) => {
            localOrders.push({
              id: `#TJ${String(order.orderId || order.id || '').slice(-6).toUpperCase()}`,
              customer: order.customerName || order.customer || 'Customer',
              product: order.product || order.items?.[0]?.productName || 'Unknown Product',
              status: order.status || 'Pending',
              price: order.totalAmount || order.price || order.items?.[0]?.price || '₹0',
              quantity: order.quantity || order.items?.[0]?.quantity || 1,
              image: order.image || order.items?.[0]?.image || '',
              orderId: order.orderId || order.id,
            });
          });
        }
      } catch {
        // Ignore invalid local order storage.
      }

      try {
        const response = await apiService.get('/admin/orders');
        if (response.success && Array.isArray(response.data?.orders)) {
          const mappedOrders = response.data.orders.map((order) => ({
            id: `#TJ${String(order._id || '').slice(-6).toUpperCase()}`,
            customer: order.customerName || 'Customer',
            product: order.items?.[0]?.productName || 'Unknown Product',
            status: order.status || 'Pending',
            price: order.totalAmount || order.items?.[0]?.price || '₹0',
            quantity: order.items?.[0]?.quantity || 1,
            image: order.items?.[0]?.image || '',
            orderId: order._id,
          }));

          const combined = [...mappedOrders, ...localOrders];
          const deduped = combined.filter((order, index, arr) => {
            const key = `${order.orderId || order.id}`;
            return key && arr.findIndex((item) => `${item.orderId || item.id}` === key) === index;
          });

          setOrders(deduped);
          return;
        }
      } catch (error) {
        console.warn('Unable to load orders from backend.', error);
      }

      setOrders(localOrders);
    };

    void loadOrders();
    const handleRefresh = () => {
      void loadOrders();
    };

    window.addEventListener('storage', handleRefresh);
    window.addEventListener('focus', handleRefresh);
    window.addEventListener('tinyjoy-orders-updated', handleRefresh);

    return () => {
      window.removeEventListener('storage', handleRefresh);
      window.removeEventListener('focus', handleRefresh);
      window.removeEventListener('tinyjoy-orders-updated', handleRefresh);
    };
  }, [user?.email]);

  const clearLocalOrders = () => {
    if (!window.confirm('Clear all local admin orders from the panel?')) {
      return;
    }

    localStorage.removeItem('tinyjoy_admin_orders');
    localStorage.removeItem('tinyjoy_last_checkout');
    setOrders((current) => current.filter((order) => !String(order.orderId || '').startsWith('local-')));
    window.dispatchEvent(new Event('tinyjoy-orders-updated'));
  };

  const [formData, setFormData] = useState({
    name: '',
    category: '',
    section: '',
    subsection: '',
    path: '',
    tag: '',
    price: '',
    oldPrice: '',
    stock: '',
    image: '',
    description: '',
    status: 'Active',
    isNewArrival: false,
  });

  const filteredProducts = useMemo(() => {
    return products.filter((item) =>
      item.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [products, search]);

  const categories = ['toys', 'diapers'];

  const sectionOptions = {
    toys: [
      { value: 'soft-toys', label: 'Soft Toys' },
      { value: 'educational-toys', label: 'Educational Toys' },
      { value: 'outdoor-toys', label: 'Outdoor Toys' },
      { value: 'baby-toys', label: 'Baby Toys' },
    ],
    diapers: [
      { value: 'newborn', label: 'Newborn' },
      { value: 'premium', label: 'Premium' },
      { value: 'small', label: 'Small' },
      { value: 'medium', label: 'Medium' },
      { value: 'xl', label: 'XL' },
    ],
  };

  const pathOptions = {
    toys: [
      { value: '/toys/soft-toys', label: '/toys/soft-toys' },
      { value: '/toys/educational-toys', label: '/toys/educational-toys' },
      { value: '/toys/outdoor-toys', label: '/toys/outdoor-toys' },
      { value: '/toys/baby-toys', label: '/toys/baby-toys' },
    ],
    diapers: [
      { value: '/diapers/newborn', label: '/diapers/newborn' },
      { value: '/diapers/premium', label: '/diapers/premium' },
      { value: '/diapers/small', label: '/diapers/small' },
      { value: '/diapers/medium', label: '/diapers/medium' },
      { value: '/diapers/xl', label: '/diapers/xl' },
    ],
  };

  const subsectionOptions = {
    'soft-toys': [
      { value: 'teddy-bears', label: 'Teddy Bears' },
      { value: 'plushies', label: 'Cute Plushies' },
      { value: 'animal-toys', label: 'Animal Toys' },
      { value: 'pillow-toys', label: 'Pillow Toys' },
    ],
    'learning-toys': [
      { value: 'puzzles', label: 'Puzzle Games' },
      { value: 'blocks', label: 'Building Blocks' },
      { value: 'stem-toys', label: 'STEM Toys' },
      { value: 'drawing-kits', label: 'Drawing Kits' },
    ],
    'outdoor-toys': [
      { value: 'cars', label: 'Toy Cars' },
      { value: 'ride-ons', label: 'Ride Ons' },
      { value: 'sports', label: 'Sports Toys' },
      { value: 'rc-toys', label: 'RC Toys' },
    ],
    'baby-toys': [
      { value: 'pillow-toys', label: 'Pillow Toys' },
    ],
  };

  const parsePrice = (price) =>
    Number(String(price).replace(/[^0-9.-]/g, '')) || 0;

  const deliveredOrders = orders.filter((order) => order.status === 'Delivered');
  const totalRevenue = deliveredOrders.reduce((acc, order) => {
    const price = parsePrice(order.price);
    const quantity = Number(order.quantity) || 1;
    return acc + price * quantity;
  }, 0);

  const stats = [
    {
      title: 'Total Orders',
      value: orders.length,
      icon: 'ri-shopping-bag-3-line',
    },
    {
      title: 'Total Products',
      value: products.length,
      icon: 'ri-store-2-line',
    },
    {
      title: 'Customers',
      value: customers.length,
      icon: 'ri-user-3-line',
    },
    {
      title: 'Revenue',
      value: `₹${totalRevenue.toLocaleString()}`,
      icon: 'ri-money-rupee-circle-line',
    },
  ];

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => {
      if (name === 'category') {
        return { ...prev, category: value, section: '', subsection: '', path: '' };
      }

      if (name === 'section') {
        return { ...prev, section: value, subsection: '', path: '' };
      }

      return { ...prev, [name]: value };
    });
  };

  const handleImageUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const formDataToUpload = new FormData();
    formDataToUpload.append('image', file);

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3000/api'}/upload`, {
        method: 'POST',
        body: formDataToUpload,
      });

      const result = await response.json();
      if (result?.success && result?.imageUrl) {
        setFormData((current) => ({ ...current, image: result.imageUrl }));
      } else {
        alert(result?.message || 'Image upload failed.');
      }
    } catch (error) {
      console.error('Image upload failed:', error);
      alert('Image upload failed.');
    }
  };

  const handleClearImage = () => {
    setFormData((current) => ({ ...current, image: '' }));
  };

  const updateOrderStatus = async (orderId, newStatus) => {
    const matchingOrder = orders.find((item) => item.id === orderId);
    if (!matchingOrder) {
      return;
    }

    const isLocalOrder = String(matchingOrder.orderId || '').startsWith('local-');

    const updateLocalStorageOrder = () => {
      try {
        const storedOrders = JSON.parse(localStorage.getItem('tinyjoy_admin_orders') || '[]');
        const updatedOrders = storedOrders.map((order) => {
          if (String(order.orderId || order.id) === String(matchingOrder.orderId)) {
            return { ...order, status: newStatus };
          }
          return order;
        });
        localStorage.setItem('tinyjoy_admin_orders', JSON.stringify(updatedOrders));

        const lastCheckout = JSON.parse(localStorage.getItem('tinyjoy_last_checkout') || 'null');
        if (lastCheckout && String(lastCheckout.orderId) === String(matchingOrder.orderId)) {
          localStorage.setItem(
            'tinyjoy_last_checkout',
            JSON.stringify({ ...lastCheckout, status: newStatus }),
          );
        }
      } catch (error) {
        console.warn('Unable to persist order status locally.', error);
      }
    };

    if (isLocalOrder) {
      updateLocalStorageOrder();
      setOrders((current) =>
        current.map((item) => item.id === orderId ? { ...item, status: newStatus } : item)
      );
      window.dispatchEvent(new Event('tinyjoy-orders-updated'));
      return;
    }

    try {
      const response = await apiService.put(`/admin/orders/${matchingOrder.orderId}/status`, { status: newStatus });
      if (response.success) {
        setOrders((current) =>
          current.map((item) => item.id === orderId ? { ...item, status: newStatus } : item)
        );
        window.dispatchEvent(new Event('tinyjoy-orders-updated'));
      }
    } catch (error) {
      console.warn('Unable to update order status.', error);
    }
  };

  const addProduct = async () => {
    if (!formData.name || !formData.category || !formData.price || !formData.stock) {
      alert('Please fill all required fields.');
      return;
    }

    setIsSaving(true);
    try {
      console.log('Adding product with token:', token ? '✓ Present' : '✗ Missing');
      console.log('User role:', user?.role);
      
      const response = await apiService.post('/products', {
        name: formData.name,
        category: formData.category,
        section: formData.section,
        subsection: formData.subsection,
        path: formData.path,
        tag: formData.tag,
        price: `₹${Number(formData.price).toLocaleString('en-IN')}`,
        oldPrice: formData.oldPrice
          ? `₹${Number(formData.oldPrice).toLocaleString('en-IN')}`
          : `₹${Math.round(Number(formData.price) * 1.2).toLocaleString('en-IN')}`,
        image: formData.image ||
          'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?q=80&w=900&auto=format&fit=crop',
        description: formData.description,
        stock: Number(formData.stock),
        status: formData.status || 'Active',
        isNewArrival: formData.isNewArrival,
      });

      console.log('Add product response:', response);

      if (!response.success) {
        alert(response.error || 'Unable to add product.');
        return;
      }

      const product = { ...response.data.product, id: response.data.product._id || response.data.product.id };
      setProducts((current) => [product, ...current]);

      setFormData({
        name: '',
        category: '',
        section: '',
        path: '',
        tag: '',
        price: '',
        oldPrice: '',
        stock: '',
        image: '',
        description: '',
        status: 'Active',
        isNewArrival: false,
      });
    } finally {
      setIsSaving(false);
    }
  };

  const deleteProduct = async (id) => {
    if (!window.confirm('Delete this product permanently?')) {
      return;
    }

    const response = await apiService.delete(`/products/${id}`);
    if (!response.success) {
      alert(response.error || 'Unable to delete product.');
      return;
    }

    setProducts((current) => current.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#f5f5f5] text-black">
      <link
        href="https://cdn.jsdelivr.net/npm/remixicon@4.2.0/fonts/remixicon.css"
        rel="stylesheet"
      />

      <div className="flex min-h-screen">

        {/* SIDEBAR */}

        <aside className="hidden w-[270px] border-r border-gray-200 bg-white p-6 lg:block">

          <div>
            <h1 className="text-3xl font-black">
              TinyJoy
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Toy Store Admin
            </p>
          </div>

          <div className="mt-10 space-y-2">

            {[
              ['Dashboard', 'ri-dashboard-line'],
              ['Orders', 'ri-shopping-bag-3-line'],
              ['Products', 'ri-store-2-line'],
              ['Add Product', 'ri-add-circle-line'],
              ['Customers', 'ri-user-3-line'],
            ].map((item, index) => (
              <button
                key={index}
                onClick={() => setActiveMenu(item[0])}
                className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                  activeMenu === item[0]
                    ? 'bg-black text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <i className={`${item[1]} text-lg`} />
                {item[0]}
              </button>
            ))}

          </div>

        </aside>

        {/* MAIN */}

        <main className="flex-1 p-4 md:p-6 lg:p-8">

          {/* HEADER */}

          <div className="rounded-[28px] bg-white p-5 shadow-sm">

            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

              <div>
                <h2 className="text-3xl font-black">
                  {activeMenu}
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Manage your toy store easily.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">

                <div className="relative">

                  <i className="ri-search-line absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>

                  <input
                    type="text"
                    placeholder="Search products..."
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    className="h-12 w-full rounded-2xl border border-gray-200 bg-[#f7f7f7] pl-12 pr-4 text-sm outline-none transition focus:border-black sm:w-[260px]"
                  />

                </div>

                <button className="flex h-12 w-12 items-center justify-center rounded-2xl border border-gray-200 bg-white text-xl transition hover:bg-gray-100">
                  <i className="ri-notification-3-line"></i>
                </button>

                {user ? (
                  <div className="flex items-center gap-3 px-4 py-2 rounded-2xl border border-gray-200 bg-gray-50">
                    <div className="flex-1 text-right">
                      <p className="text-xs font-semibold text-gray-700">{user.name}</p>
                      <p className="text-xs text-gray-500 capitalize">{user.role || 'user'}</p>
                    </div>
                    <button
                      onClick={logout}
                      className="text-sm px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                    >
                      Logout
                    </button>
                  </div>
                ) : (
                  <p className="text-sm text-red-600 font-semibold">Not Logged In</p>
                )}

              </div>

            </div>

          </div>

          {/* STATS */}

          <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

            {stats.map((item, index) => (
              <div
                key={index}
                className="rounded-[28px] bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >

                <div className="flex items-center justify-between">

                  <div>
                    <p className="text-sm text-gray-500">
                      {item.title}
                    </p>

                    <h3 className="mt-3 text-3xl font-black">
                      {item.value}
                    </h3>
                  </div>

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-black text-2xl text-white">
                    <i className={item.icon}></i>
                  </div>

                </div>

              </div>
            ))}

          </div>

          {activeMenu === 'Add Product' && (
            <div className="mt-6 rounded-[28px] bg-white p-6 shadow-sm">

              <div className="flex items-center justify-between">

                <div>
                  <h3 className="text-2xl font-black">
                    Add Product
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    Create new products for your toy website.
                  </p>
                </div>

                <button
                  onClick={addProduct}
                  className="rounded-2xl bg-black px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
                >
                  Add Product
                </button>

              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-5">

                <input
                  type="text"
                  name="name"
                  placeholder="Product name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="h-12 rounded-2xl border border-gray-200 bg-[#f7f7f7] px-4 text-sm outline-none focus:border-black"
                />

                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="h-12 rounded-2xl border border-gray-200 bg-[#f7f7f7] px-4 text-sm outline-none focus:border-black"
                >
                  <option value="" disabled>
                    Select category
                  </option>
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category.charAt(0).toUpperCase() + category.slice(1)}
                    </option>
                  ))}
                </select>

<select
                name="section"
                value={formData.section}
                onChange={handleInputChange}
                className="h-12 rounded-2xl border border-gray-200 bg-[#f7f7f7] px-4 text-sm outline-none focus:border-black"
              >
                <option value="">Select section</option>
                {(sectionOptions[formData.category] || []).map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>

              {formData.category === 'toys' && formData.section ? (
                <select
                  name="subsection"
                  value={formData.subsection}
                  onChange={handleInputChange}
                  className="h-12 rounded-2xl border border-gray-200 bg-[#f7f7f7] px-4 text-sm outline-none focus:border-black"
                >
                  <option value="">Select subcategory</option>
                  {(subsectionOptions[formData.section] || []).map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              ) : null}

              <select
                name="path"
                value={formData.path}
                onChange={handleInputChange}
                className="h-12 rounded-2xl border border-gray-200 bg-[#f7f7f7] px-4 text-sm outline-none focus:border-black"
              >
                <option value="">Select path</option>
                {(pathOptions[formData.category] || []).map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>

              <select
                name="tag"
                value={formData.tag}
                onChange={handleInputChange}
                className="h-12 rounded-2xl border border-gray-200 bg-[#f7f7f7] px-4 text-sm outline-none focus:border-black"
              >
                <option value="">Select tag</option>
                <option value="Hot">Hot</option>
                <option value="STEM">STEM</option>
                <option value="Eco">Eco</option>
                <option value="New">New</option>
                <option value="Best Seller">Best Seller</option>
              </select>

                <input
                  type="number"
                  name="price"
                  placeholder="Price"
                  value={formData.price}
                  onChange={handleInputChange}
                  className="h-12 rounded-2xl border border-gray-200 bg-[#f7f7f7] px-4 text-sm outline-none focus:border-black"
                />

                <input
                  type="number"
                  name="oldPrice"
                  placeholder="Old Price (optional)"
                  value={formData.oldPrice}
                  onChange={handleInputChange}
                  className="h-12 rounded-2xl border border-gray-200 bg-[#f7f7f7] px-4 text-sm outline-none focus:border-black"
                />

                <input
                  type="number"
                  name="stock"
                  placeholder="Stock"
                  value={formData.stock}
                  onChange={handleInputChange}
                  className="h-12 rounded-2xl border border-gray-200 bg-[#f7f7f7] px-4 text-sm outline-none focus:border-black"
                />

<label className="flex h-12 cursor-pointer items-center justify-between rounded-2xl border border-gray-200 bg-[#f7f7f7] px-4 text-sm text-gray-700">
                <span className="truncate">{formData.image ? 'Image selected' : 'Upload image'}</span>
                <i className="ri-upload-cloud-line text-lg"></i>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>

              {formData.image ? (
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-gray-200 bg-[#f7f7f7] p-3">
                  <img
                    src={formData.image}
                    alt="Selected product preview"
                    className="h-16 w-16 rounded-xl object-cover"
                  />
                  <button
                    type="button"
                    onClick={handleClearImage}
                    className="rounded-full border border-gray-300 bg-white px-3 py-1 text-xs font-semibold text-gray-700 transition hover:bg-gray-100"
                  >
                    Remove
                  </button>
                </div>
              ) : null}

                <select
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                  className="h-12 rounded-2xl border border-gray-200 bg-[#f7f7f7] px-4 text-sm outline-none focus:border-black"
                >
                  <option value="Active">Active</option>
                  <option value="Low Stock">Low Stock</option>
                  <option value="Inactive">Inactive</option>
                </select>

                <label className="flex items-center gap-3 h-12 rounded-2xl border border-gray-200 bg-[#f7f7f7] px-4 text-sm text-gray-700">
                  <input
                    type="checkbox"
                    name="isNewArrival"
                    checked={formData.isNewArrival}
                    onChange={(event) =>
                      setFormData((prev) => ({
                        ...prev,
                        isNewArrival: event.target.checked,
                      }))
                    }
                    className="h-4 w-4 rounded border-gray-300 text-black focus:ring-black"
                  />
                  Mark as new arrival
                </label>

              </div>

              <div className="mt-4">
                <textarea
                  name="description"
                  placeholder="Product description"
                  value={formData.description}
                  onChange={handleInputChange}
                  className="w-full min-h-[120px] rounded-2xl border border-gray-200 bg-[#f7f7f7] px-4 py-3 text-sm outline-none focus:border-black"
                />
              </div>

            </div>
          )}

          {activeMenu === 'Products' && (
            <div className="mt-6 rounded-[28px] bg-white p-6 shadow-sm">

              <div className="flex items-center justify-between">

                <div>
                  <h3 className="text-2xl font-black">
                    Products List
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    Manage all products.
                  </p>
                </div>

                <div className="rounded-2xl bg-black px-5 py-3 text-sm font-semibold text-white">
                  {filteredProducts.length} Products
                </div>

              </div>

              <div className="mt-6 space-y-4">

                {filteredProducts.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col gap-4 overflow-hidden rounded-[24px] border border-gray-200 bg-[#fcfcfc] p-4 sm:flex-row sm:items-center"
                  >

                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-24 w-full rounded-2xl object-cover sm:h-24 sm:w-24"
                    />

                    <div className="flex-1">
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <h4 className="text-xl font-black">
                            {item.name}
                          </h4>
                          <p className="mt-1 text-sm text-gray-500">
                            {item.category} • Stock: {item.stock}
                          </p>
                        </div>

                        <div className="flex items-center gap-3">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                              item.status === 'Active'
                                ? 'bg-green-100 text-green-700'
                                : 'bg-yellow-100 text-yellow-700'
                            }`}
                          >
                            {item.status}
                          </span>
                          <h4 className="text-lg font-black">
                            {item.price}
                          </h4>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 sm:ml-4">
                      <button
                        onClick={() => navigate(`/adminpannel/edit-product/${item.id}`)}
                        className="flex h-11 items-center gap-2 rounded-2xl border border-gray-200 px-4 text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
                      >
                        <i className="ri-pencil-line"></i>
                        Edit
                      </button>

                      <button
                        onClick={() => deleteProduct(item.id)}
                        className="flex h-11 items-center gap-2 rounded-2xl bg-red-500 px-4 text-sm font-semibold text-white transition hover:bg-red-600"
                      >
                        <i className="ri-delete-bin-line"></i>
                        Delete
                      </button>
                    </div>
                  </div>
                ))}

              </div>

            </div>
          )}

          {activeMenu === 'Customers' && (
            <div className="mt-6 rounded-[28px] bg-white p-6 shadow-sm">
              <div>
                <h3 className="text-2xl font-black">
                  Customers
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  View registered customer names, phone numbers, and emails.
                </p>
              </div>

              {customers.length === 0 ? (
                <div className="mt-6 rounded-2xl border border-dashed border-gray-200 bg-[#f7f7f7] p-8 text-center text-sm text-gray-500">
                  No customer accounts have been registered yet.
                </div>
              ) : (
                <div className="mt-6 space-y-3">
                  {customers.map((customer, index) => (
                    <div
                      key={customer.id || customer.email || index}
                      className="flex flex-col gap-3 rounded-[24px] border border-gray-200 bg-[#fcfcfc] p-4 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-black text-lg font-semibold text-white">
                          {(customer.name || customer.email || 'C').charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="text-base font-black text-gray-900">
                            {customer.name || 'Customer'}
                          </p>
                          <p className="text-sm text-gray-500">
                            {customer.phone || 'No phone provided'}
                          </p>
                        </div>
                      </div>

                      <div className="text-sm text-gray-600">
                        <p className="font-semibold">{customer.email || 'No email provided'}</p>
                        <p className="mt-1 text-xs uppercase tracking-wide text-gray-400">
                          {customer.role || 'customer'}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ORDERS */}

          {activeMenu === 'Orders' && (
            <div className="mt-6 rounded-[28px] bg-white p-6 shadow-sm">

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-2xl font-black">
                    Recent Orders
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    Track products customers want to buy.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={clearLocalOrders}
                  className="inline-flex items-center justify-center rounded-2xl border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
                >
                  Clear Local Orders
                </button>
              </div>

              {orders.length === 0 ? (
                <div className="mt-6 rounded-2xl border border-dashed border-gray-200 bg-[#f7f7f7] p-8 text-center text-sm text-gray-500">
                  No customer orders yet.
                </div>
              ) : (
                <div className="mt-6 overflow-x-auto">

                  <table className="w-full min-w-[900px]">

                    <thead>
                      <tr className="border-b border-gray-200 text-left">
                        <th className="pb-4 text-sm font-semibold text-gray-500">
                          Order ID
                        </th>
                        <th className="pb-4 text-sm font-semibold text-gray-500">
                          Customer
                        </th>
                        <th className="pb-4 text-sm font-semibold text-gray-500">
                          Product
                        </th>
                        <th className="pb-4 text-sm font-semibold text-gray-500">
                          Status
                        </th>
                        <th className="pb-4 text-sm font-semibold text-gray-500">
                          Price
                        </th>
                      </tr>
                    </thead>

                    <tbody>

                      {orders.map((item) => (
                        <tr
                          key={item.id}
                          className="border-b border-gray-100"
                        >

                          <td className="py-5 text-sm font-bold">
                            {item.id}
                          </td>

                          <td className="py-5 text-sm text-gray-600">
                            {item.customer}
                          </td>

                          <td className="py-5 text-sm text-gray-600">
                            <div className="flex items-center gap-3">
                              {item.image ? (
                                <img src={item.image} alt={item.product} className="h-12 w-12 rounded-xl object-cover" />
                              ) : null}
                              <div>
                                <p className="font-semibold text-gray-800">{item.product}</p>
                                <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                              </div>
                            </div>
                          </td>

                          <td className="py-5">
                            <select
                              value={item.status}
                              onChange={(event) => updateOrderStatus(item.id, event.target.value)}
                              className="rounded-2xl border border-gray-200 bg-[#f7f7f7] px-3 py-2 text-sm outline-none focus:border-black"
                            >
                              <option value="Pending">Pending</option>
                              <option value="Delivered">Delivered</option>
                              <option value="Rejected">Rejected</option>
                            </select>
                          </td>

                          <td className="py-5 text-sm font-black">
                            {item.price}
                          </td>

                        </tr>
                      ))}

                    </tbody>

                  </table>

                </div>
              )}

            </div>
          )}

        </main>

      </div>

    </div>
  );
}
