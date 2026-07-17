import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import apiService from '../utils/api';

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

function normalizePrice(value) {
  if (value === null || value === undefined || value === '') return '';
  return String(value).replace(/[^0-9.-]/g, '');
}

export default function EditProductPage() {
  const { productId } = useParams();
  const navigate = useNavigate();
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
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    async function loadProduct() {
      setLoading(true);
      const response = await apiService.get(`/products/${productId}`);

      if (response.success && response.data?.product) {
        const product = response.data.product;
        setFormData({
          name: product.name || '',
          category: product.category || '',
              section: product.section || '',
              subsection: product.subsection || '',
          path: product.path || '',
          tag: product.tag || '',
          price: normalizePrice(product.price),
          oldPrice: normalizePrice(product.oldPrice),
          stock: product.stock ?? '',
          image: product.image || '',
          description: product.description || '',
          status: product.status || 'Active',
          isNewArrival: Boolean(product.isNewArrival),
        });
      } else {
        alert(response.error || 'Unable to load product.');
        navigate('/adminpannel');
      }

      setLoading(false);
    }

    loadProduct();
  }, [navigate, productId]);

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

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!formData.name || !formData.category || !formData.price || !formData.stock) {
      alert('Please fill all required fields.');
      return;
    }

    setIsSaving(true);
    try {
      const response = await apiService.put(`/products/${productId}`, {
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
        image: formData.image || 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?q=80&w=900&auto=format&fit=crop',
        description: formData.description,
        stock: Number(formData.stock),
        status: formData.status || 'Active',
        isNewArrival: formData.isNewArrival,
      });

      if (!response.success) {
        alert(response.error || 'Unable to update product.');
        return;
      }

      navigate('/adminpannel');
    } finally {
      setIsSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f5f5f5] px-4 py-16 text-center text-black">
        <div className="mx-auto max-w-3xl rounded-[28px] bg-white p-10 shadow-sm">
          <p className="text-lg font-semibold">Loading product details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f5f5] px-4 py-8 text-black md:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl rounded-[32px] bg-white p-6 shadow-sm md:p-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-black">Edit Product</h1>
            <p className="mt-1 text-sm text-gray-500">Update all product details here.</p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/adminpannel')}
            className="rounded-2xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
          >
            Back to Admin
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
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
              <option value="" disabled>Select category</option>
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
              placeholder="Old Price"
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

            <label className="flex h-12 items-center gap-3 rounded-2xl border border-gray-200 bg-[#f7f7f7] px-4 text-sm text-gray-700">
              <input
                type="checkbox"
                name="isNewArrival"
                checked={formData.isNewArrival}
                onChange={(event) =>
                  setFormData((prev) => ({ ...prev, isNewArrival: event.target.checked }))
                }
                className="h-4 w-4 rounded border-gray-300 text-black focus:ring-black"
              />
              Mark as new arrival
            </label>
          </div>

          <textarea
            name="description"
            placeholder="Product description"
            value={formData.description}
            onChange={handleInputChange}
            className="w-full min-h-[140px] rounded-2xl border border-gray-200 bg-[#f7f7f7] px-4 py-3 text-sm outline-none focus:border-black"
          />

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isSaving}
              className="rounded-2xl bg-black px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSaving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
