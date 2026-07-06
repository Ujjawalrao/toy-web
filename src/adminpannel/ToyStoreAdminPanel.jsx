import { useEffect, useMemo, useState } from 'react';
import apiService from '../utils/api';

export default function ToyStoreAdminPanel() {
  const [activeMenu, setActiveMenu] = useState('Dashboard');
  const [search, setSearch] = useState('');
  const [products, setProducts] = useState([]);
  const [isSaving, setIsSaving] = useState(false);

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

  const [orders, setOrders] = useState([
    {
      id: '#TJ1023',
      customer: 'Aarav Sharma',
      product: 'Remote Control Car',
      status: 'Delivered',
      price: '₹1,299',
    },
    {
      id: '#TJ1024',
      customer: 'Riya Verma',
      product: 'Baby Diapers Pack',
      status: 'Pending',
      price: '₹899',
    },
    {
      id: '#TJ1025',
      customer: 'Kabir Singh',
      product: 'Building Blocks Set',
      status: 'Shipped',
      price: '₹1,599',
    },
  ]);

  const [formData, setFormData] = useState({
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

  const filteredProducts = useMemo(() => {
    return products.filter((item) =>
      item.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [products, search]);

  const categories = ['toys', 'diapers'];

  const parsePrice = (price) =>
    Number(String(price).replace(/[^0-9.-]/g, '')) || 0;

  const totalRevenue = products.reduce(
    (acc, item) => acc + parsePrice(item.price),
    0
  );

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
      value: '5,892',
      icon: 'ri-user-3-line',
    },
    {
      title: 'Revenue',
      value: `₹${totalRevenue.toLocaleString()}`,
      icon: 'ri-money-rupee-circle-line',
    },
  ];

  const handleInputChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const addProduct = async () => {
    if (!formData.name || !formData.category || !formData.price || !formData.stock) {
      alert('Please fill all required fields.');
      return;
    }

    setIsSaving(true);
    try {
      const response = await apiService.post('/products', {
        name: formData.name,
        category: formData.category,
        section: formData.section,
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
              ['Customers', 'ri-user-3-line'],
              ['Analytics', 'ri-bar-chart-box-line'],
              ['Settings', 'ri-settings-3-line'],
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

          {/* PRODUCT FORM */}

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

              <input
                type="text"
                name="section"
                placeholder="Section (e.g. soft-toys)"
                value={formData.section}
                onChange={handleInputChange}
                className="h-12 rounded-2xl border border-gray-200 bg-[#f7f7f7] px-4 text-sm outline-none focus:border-black"
              />

              <input
                type="text"
                name="path"
                placeholder="Path (e.g. /toys/teddy-bears)"
                value={formData.path}
                onChange={handleInputChange}
                className="h-12 rounded-2xl border border-gray-200 bg-[#f7f7f7] px-4 text-sm outline-none focus:border-black"
              />

              <input
                type="text"
                name="tag"
                placeholder="Tag (e.g. Hot, STEM)"
                value={formData.tag}
                onChange={handleInputChange}
                className="h-12 rounded-2xl border border-gray-200 bg-[#f7f7f7] px-4 text-sm outline-none focus:border-black"
              />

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

              <input
                type="text"
                name="image"
                placeholder="Image URL"
                value={formData.image}
                onChange={handleInputChange}
                className="h-12 rounded-2xl border border-gray-200 bg-[#f7f7f7] px-4 text-sm outline-none focus:border-black"
              />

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

          {/* PRODUCTS */}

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

            <div className="mt-6 grid gap-5 lg:grid-cols-2">

              {filteredProducts.map((item) => (
                <div
                  key={item.id}
                  className="overflow-hidden rounded-[24px] border border-gray-200"
                >

                  <img
                    src={item.image}
                    alt=""
                    className="h-[220px] w-full object-cover"
                  />

                  <div className="p-5">

                    <div className="flex items-start justify-between gap-4">

                      <div>
                        <h4 className="text-xl font-black">
                          {item.name}
                        </h4>

                        <p className="mt-1 text-sm text-gray-500">
                          {item.category}
                        </p>
                      </div>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          item.status === 'Active'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-yellow-100 text-yellow-700'
                        }`}
                      >
                        {item.status}
                      </span>

                    </div>

                    <div className="mt-5 flex items-center justify-between">

                      <div>
                        <p className="text-sm text-gray-500">
                          Stock: {item.stock}
                        </p>

                        <h4 className="mt-1 text-2xl font-black">
                          ₹{item.price}
                        </h4>
                      </div>

                      <div className="flex items-center gap-3">

                        <button className="flex h-12 w-12 items-center justify-center rounded-2xl border border-gray-200 transition hover:bg-gray-100">
                          <i className="ri-pencil-line text-lg"></i>
                        </button>

                        <button
                          onClick={() => deleteProduct(item.id)}
                          className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-500 text-white transition hover:bg-red-600"
                        >
                          <i className="ri-delete-bin-line text-lg"></i>
                        </button>

                      </div>

                    </div>

                  </div>

                </div>
              ))}

            </div>

          </div>

          {/* ORDERS */}

          <div className="mt-6 rounded-[28px] bg-white p-6 shadow-sm">

            <div>
              <h3 className="text-2xl font-black">
                Recent Orders
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Track customer orders.
              </p>
            </div>

            <div className="mt-6 overflow-x-auto">

              <table className="w-full min-w-[700px]">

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

                  {orders.map((item, index) => (
                    <tr
                      key={index}
                      className="border-b border-gray-100"
                    >

                      <td className="py-5 text-sm font-bold">
                        {item.id}
                      </td>

                      <td className="py-5 text-sm text-gray-600">
                        {item.customer}
                      </td>

                      <td className="py-5 text-sm text-gray-600">
                        {item.product}
                      </td>

                      <td className="py-5">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            item.status === 'Delivered'
                              ? 'bg-green-100 text-green-700'
                              : item.status === 'Pending'
                              ? 'bg-yellow-100 text-yellow-700'
                              : 'bg-blue-100 text-blue-700'
                          }`}
                        >
                          {item.status}
                        </span>
                      </td>

                      <td className="py-5 text-sm font-black">
                        {item.price}
                      </td>

                    </tr>
                  ))}

                </tbody>

              </table>

            </div>

          </div>

        </main>

      </div>

    </div>
  );
}
