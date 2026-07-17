import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageTransition from '../components/PageTransition';
import { useAuth } from '../context/AuthContext';

export default function TrackOrder() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [order, setOrder] = useState(null);
  const storageUserKey = user?.email || user?.id || 'guest';
  const checkoutStorageKey = `tinyjoy_last_checkout_${storageUserKey}`;
  const legacyCheckoutKey = 'tinyjoy_last_checkout';

  const loadOrder = () => {
    try {
      const stored = JSON.parse(localStorage.getItem(checkoutStorageKey) || 'null');
      if (stored) {
        setOrder(stored);
        return;
      }

      if (!user) {
        const legacy = JSON.parse(localStorage.getItem(legacyCheckoutKey) || 'null');
        setOrder(legacy);
        return;
      }

      setOrder(null);
    } catch {
      setOrder(null);
    }
  };

  useEffect(() => {
    loadOrder();

    const handleStorage = (event) => {
      if (
        event.key === legacyCheckoutKey ||
        event.key?.startsWith('tinyjoy_last_checkout_') ||
        event.key === 'tinyjoy_admin_orders'
      ) {
        loadOrder();
      }
    };

    const handleUpdate = () => loadOrder();

    window.addEventListener('storage', handleStorage);
    window.addEventListener('tinyjoy-orders-updated', handleUpdate);
    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener('tinyjoy-orders-updated', handleUpdate);
    };
  }, [user, checkoutStorageKey]);

  const getStatusStyles = (status) => {
    if (status === 'Rejected') {
      return 'text-rose-700 bg-rose-100 border-rose-200';
    }

    if (status === 'Delivered') {
      return 'text-emerald-700 bg-emerald-100 border-emerald-200';
    }

    return 'text-slate-900 bg-slate-100 border-slate-200';
  };

  return (
    <>
      <PageTransition />
      <section className="min-h-screen bg-[#f6f6f6] py-8">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="mb-8 rounded-3xl bg-white p-8 shadow-sm">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="text-3xl font-black text-black">Track Your Order</h1>
                <p className="mt-2 text-sm text-gray-500">
                  Your order status will update here when the admin changes it to Delivered or Rejected.
                </p>
              </div>
              <button
                onClick={() => navigate('/')}
                className="inline-flex items-center justify-center rounded-xl border border-gray-200 bg-black px-5 py-3 text-sm font-semibold text-white transition hover:bg-gray-900"
              >
                Continue Shopping
              </button>
            </div>

            {!order ? (
              <div className="mt-10 rounded-3xl border border-gray-200 bg-[#f8fafc] p-8 text-center text-gray-600">
                <h2 className="text-xl font-semibold text-black">No recent order found</h2>
                <p className="mt-2">Please confirm an order first, then return to this page to track its status.</p>
              </div>
            ) : (
              <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
                <div className="rounded-3xl border border-gray-200 bg-[#f8fafc] p-8">
                  <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-sm uppercase tracking-[0.3em] text-gray-500">Order ID</p>
                      <p className="mt-2 text-xl font-black text-black">{order.orderId || order.id}</p>
                    </div>
                    <span className={`inline-flex rounded-full border px-4 py-2 text-sm font-semibold ${getStatusStyles(order.status)}`}>
                      {order.status || 'Pending'}
                    </span>
                  </div>

                  <div className="space-y-4 text-sm text-gray-700">
                    <div className="rounded-3xl bg-white p-5 shadow-sm">
                      <p className="text-xs uppercase tracking-[0.3em] text-gray-500">Customer</p>
                      <p className="mt-2 font-semibold text-black">{order.customerName || order.customer}</p>
                      <p className="text-sm text-gray-500">{order.customerPhone}</p>
                    </div>

                    <div className="rounded-3xl bg-white p-5 shadow-sm">
                      <p className="text-xs uppercase tracking-[0.3em] text-gray-500">Delivery Address</p>
                      <p className="mt-2 text-sm text-gray-700">{order.address}</p>
                      <p className="text-sm text-gray-500">{order.location}, {order.pinCode}</p>
                      {order.latitude && order.longitude ? (
                        <p className="text-sm text-gray-500">Coordinates: {Number(order.latitude).toFixed(5)}, {Number(order.longitude).toFixed(5)}</p>
                      ) : null}
                      <p className="text-sm text-gray-500">Landmark: {order.landmark}</p>
                    </div>

                    <div className="rounded-3xl bg-white p-5 shadow-sm">
                      <p className="text-xs uppercase tracking-[0.3em] text-gray-500">Order Total</p>
                      <p className="mt-2 text-xl font-black text-black">{order.totalAmount}</p>
                    </div>
                  </div>
                </div>

                <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
                  <h2 className="text-xl font-black text-black">Items</h2>
                  <div className="mt-6 space-y-4">
                    {Array.isArray(order.items) && order.items.length > 0 ? (
                      order.items.map((item) => (
                        <div key={item.productId || item.productName} className="rounded-3xl bg-[#f8f8f8] p-4">
                          <div className="flex items-center gap-4">
                            {item.image ? (
                              <img src={item.image} alt={item.productName || item.name} className="h-16 w-16 rounded-2xl object-cover" />
                            ) : null}
                            <div className="flex-1">
                              <p className="font-semibold text-black">{item.productName || item.name}</p>
                              <p className="text-xs text-gray-500">Qty: {item.quantity || 1}</p>
                            </div>
                            <p className="text-sm font-semibold text-black">{item.price}</p>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-gray-500">Order item details are not available.</p>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
