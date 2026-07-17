import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PageTransition from '../components/PageTransition';
import MapLocationPicker from '../components/MapLocationPicker';
import { useShop } from '../context/ShopContext';
import { useAuth } from '../context/AuthContext';

export default function Checkout() {
  const navigate = useNavigate();
  const { cart, saveOrderEntry } = useShop();
  const { user } = useAuth();
  const storageUserKey = user?.email || user?.id || 'guest';
  const checkoutStorageKey = `tinyjoy_last_checkout_${storageUserKey}`;
  const legacyCheckoutKey = 'tinyjoy_last_checkout';

  const [formData, setFormData] = useState({
    receiverName: '',
    receiverPhone: '',
    location: '',
    pinCode: '',
    address: '',
    landmark: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [orderStatus, setOrderStatus] = useState('');
  const [isMapOpen, setIsMapOpen] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState(null);

  const totalPrice = useMemo(
    () =>
      cart.reduce((total, product) => {
        const value = Number(product.price.replace(/[^0-9]/g, '')) || 0;
        const quantity = product.quantity || 1;
        return total + value * quantity;
      }, 0),
    [cart],
  );

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const loadLastCheckout = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(checkoutStorageKey) || 'null');
      if (saved && saved.status) {
        setOrderStatus(saved.status);
        return;
      }

      if (!user) {
        const fallback = JSON.parse(localStorage.getItem(legacyCheckoutKey) || 'null');
        if (fallback && fallback.status) {
          setOrderStatus(fallback.status);
          return;
        }
      }

      setOrderStatus('Pending');
    } catch {
      setOrderStatus('Pending');
    }
  };

  useEffect(() => {
    loadLastCheckout();

    const handleOrderUpdate = (event) => {
      if (event.type === 'tinyjoy-orders-updated') {
        loadLastCheckout();
      }
    };

    const handleStorage = (event) => {
      if (
        event.key === 'tinyjoy_admin_orders' ||
        event.key === legacyCheckoutKey ||
        event.key?.startsWith('tinyjoy_last_checkout_')
      ) {
        loadLastCheckout();
      }
    };

    window.addEventListener('storage', handleStorage);
    window.addEventListener('tinyjoy-orders-updated', handleOrderUpdate);
    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener('tinyjoy-orders-updated', handleOrderUpdate);
    };
  }, [user, checkoutStorageKey]);

  const handleSubmit = (event) => {
    event.preventDefault();

    const requiredFields = [
      'receiverName',
      'receiverPhone',
      'location',
      'pinCode',
      'address',
      'landmark',
    ];

    const missingField = requiredFields.find(
      (field) => !formData[field]?.trim(),
    );

    if (missingField) {
      alert('Please complete all required fields before placing your order.');
      return;
    }

    const orderInfo = {
      id: `local-${Date.now()}`,
      orderId: `local-${Date.now()}`,
      customerName: formData.receiverName,
      customerPhone: formData.receiverPhone,
      location: formData.location,
      latitude: selectedLocation?.lat || null,
      longitude: selectedLocation?.lng || null,
      address: formData.address,
      landmark: formData.landmark,
      customer: formData.receiverName,
      status: 'Pending',
      totalAmount: `₹${totalPrice.toLocaleString('en-IN')}`,
      items: cart.map((product) => ({
        productId: product.id,
        productName: product.name || product.title,
        price: product.price || '₹0',
        quantity: product.quantity || 1,
        image: product.image || '',
      })),
      createdAt: new Date().toISOString(),
    };

    try {
      saveOrderEntry(orderInfo);
      window.dispatchEvent(new Event('tinyjoy-orders-updated'));
      localStorage.setItem(checkoutStorageKey, JSON.stringify(orderInfo));
      if (!user) {
        localStorage.setItem(legacyCheckoutKey, JSON.stringify(orderInfo));
      }
    } catch (error) {
      console.warn('Unable to save checkout data locally.', error);
    }

    setSubmitted(true);
    setOrderStatus(orderInfo.status);
  };

  if (cart.length === 0) {
    return (
      <>
        <PageTransition />
        <section className="min-h-screen bg-[#f6f6f6] py-8">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <div className="rounded-3xl bg-white p-10 text-center shadow-sm">
              <h1 className="text-3xl font-black text-black">Checkout</h1>
              <p className="mt-4 text-sm text-gray-500">
                Your cart is empty. Add some products before checking out.
              </p>
              <button
                onClick={() => navigate('/')}
                className="mt-8 rounded-xl bg-black px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-900"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageTransition />

      <section className="min-h-screen bg-[#f6f6f6] py-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="text-3xl font-black text-black">Checkout Details</h1>
              <p className="mt-2 text-sm text-gray-500">
                Fill your delivery information and confirm the order.
              </p>
            </div>
            <button
              onClick={() => navigate('/cart')}
              className="inline-flex items-center justify-center rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-black transition hover:bg-gray-100"
            >
              Back to Cart
            </button>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.4fr_0.9fr]">
            <div className="rounded-3xl bg-white p-6 shadow-sm">
              <h2 className="text-xl font-black text-black">Delivery Information</h2>
              <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="space-y-2 text-sm text-gray-700">
                    Receiver Name <span className="text-rose-500">*</span>
                    <input
                      name="receiverName"
                      value={formData.receiverName}
                      onChange={handleChange}
                      placeholder="Name of recipient"
                      required
                      className="w-full rounded-2xl border border-gray-200 bg-[#f7f7f7] px-4 py-3 text-sm outline-none focus:border-black"
                    />
                  </label>

                  <label className="space-y-2 text-sm text-gray-700">
                    Receiver Phone <span className="text-rose-500">*</span>
                    <input
                      name="receiverPhone"
                      value={formData.receiverPhone}
                      onChange={handleChange}
                      placeholder="Phone number"
                      type="tel"
                      required
                      className="w-full rounded-2xl border border-gray-200 bg-[#f7f7f7] px-4 py-3 text-sm outline-none focus:border-black"
                    />
                  </label>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="space-y-2 text-sm text-gray-700">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <input
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      placeholder="Your city or area"
                      required
                      className="w-full rounded-2xl border border-gray-200 bg-[#f7f7f7] px-4 py-3 text-sm outline-none focus:border-black"
                    />
                    <button
                      type="button"
                      onClick={() => setIsMapOpen(true)}
                      className="rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-black transition hover:bg-gray-100"
                    >
                      Choose on map
                    </button>
                  </div>
                  {selectedLocation ? (
                    <p className="text-xs text-gray-500">
                      Selected: {selectedLocation.address || `${selectedLocation.lat.toFixed(5)}, ${selectedLocation.lng.toFixed(5)}`}
                    </p>
                  ) : (
                    <p className="text-xs text-gray-500">Or pick the exact spot from the map.</p>
                  )}                  </label>

                  <label className="space-y-2 text-sm text-gray-700">
                    Pin Code <span className="text-rose-500">*</span>
                    <input
                      name="pinCode"
                      value={formData.pinCode}
                      onChange={handleChange}
                      placeholder="Postal code"
                      type="text"
                      required
                      className="w-full rounded-2xl border border-gray-200 bg-[#f7f7f7] px-4 py-3 text-sm outline-none focus:border-black"
                    />
                  </label>
                </div>

                <label className="space-y-2 text-sm text-gray-700">
                  Full Address <span className="text-rose-500">*</span>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Street, apartment, building, etc."
                    rows="4"
                    required
                    className="w-full rounded-2xl border border-gray-200 bg-[#f7f7f7] px-4 py-3 text-sm outline-none focus:border-black"
                  />
                </label>

                <label className="space-y-2 text-sm text-gray-700">
                  Nearest Landmark <span className="text-rose-500">*</span>
                  <input
                    name="landmark"
                    value={formData.landmark}
                    onChange={handleChange}
                    placeholder="Nearby landmark"
                    required
                    className="w-full rounded-2xl border border-gray-200 bg-[#f7f7f7] px-4 py-3 text-sm outline-none focus:border-black"
                  />
                </label>

                <button
                  type="submit"
                  className="w-full rounded-2xl bg-black px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-900"
                >
                  Confirm Order
                </button>
              </form>

              {orderStatus && (
                <div className="mt-6 rounded-3xl border border-gray-200 bg-[#f8fafc] p-5 text-sm text-gray-900">
                  {orderStatus === 'Rejected' ? (
                    <>
                      <p className="font-semibold text-rose-700">Your order has been rejected.</p>
                      <p className="mt-2 text-gray-600">Please contact support or place a new order.</p>
                    </>
                  ) : orderStatus === 'Delivered' ? (
                    <>
                      <p className="font-semibold text-emerald-700">Your order has been delivered.</p>
                      <p className="mt-2 text-gray-600">Thank you for shopping with us.</p>
                    </>
                  ) : (
                    <>
                      <p className="font-semibold text-slate-900">Your order is currently {orderStatus.toLowerCase()}.</p>
                      <p className="mt-2 text-gray-600">You will see updates here after the admin reviews your order.</p>
                    </>
                  )}
                </div>
              )}
              {submitted && (
                <div className="mt-6 rounded-3xl border border-green-200 bg-green-50 p-5 text-sm text-green-800">
                  <p className="font-semibold">Order details saved successfully.</p>
                  <p className="mt-2">We have stored your delivery information and cart summary locally.</p>
                </div>
              )}
              {submitted && (
                <div className="mt-4 rounded-3xl border border-gray-200 bg-white p-4 shadow-sm">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-sm font-semibold text-black">Track your order</p>
                      <p className="mt-1 text-sm text-gray-600">Click the button below to view your order status and the details you entered.</p>
                    </div>
                    <Link
                      to="/track-order"
                      className="inline-flex items-center justify-center rounded-2xl bg-black px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-900"
                    >
                      Track Order
                    </Link>
                  </div>
                </div>
              )}
              <MapLocationPicker
                open={isMapOpen}
                onClose={() => setIsMapOpen(false)}
                onSelect={(locationData) => {
                  setSelectedLocation(locationData);
                  setFormData((prev) => ({
                    ...prev,
                    location: locationData.address || `${locationData.lat.toFixed(5)}, ${locationData.lng.toFixed(5)}`,
                  }));
                }}
              />
            </div>

            <div className="rounded-3xl bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Order Summary</p>
                  <h2 className="mt-2 text-xl font-black text-black">{cart.length} items</h2>
                </div>
                <p className="text-sm font-semibold text-black">₹{totalPrice.toLocaleString('en-IN')}</p>
              </div>

              <div className="mt-6 space-y-4">
                {cart.map((product) => (
                  <div key={product.id} className="rounded-3xl bg-[#f8f8f8] p-4">
                    <div className="flex items-center gap-4">
                      <img
                        src={product.image}
                        alt={product.name || product.title}
                        className="h-16 w-16 rounded-2xl object-cover"
                      />
                      <div className="flex-1">
                        <h3 className="text-sm font-semibold text-black">
                          {product.name || product.title}
                        </h3>
                        <p className="mt-1 text-xs text-gray-500">
                          Qty: {product.quantity || 1}
                        </p>
                      </div>
                      <p className="text-sm font-bold text-black">
                        ₹{(Number(product.price.replace(/[^0-9]/g, '')) || 0).toLocaleString('en-IN')}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
