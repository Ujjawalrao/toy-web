import { Link } from 'react-router-dom';

export default function WishList() {
  // This would normally come from context or state management
  const wishlistItems = [];
  const isEmpty = wishlistItems.length === 0;

  return (
    <main className="min-h-[calc(100vh-200px)] bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-black text-gray-900 mb-2">My Wishlist</h1>
          <p className="text-gray-600">Save your favorite items for later</p>
        </div>

        {isEmpty ? (
          <div className="bg-white rounded-2xl shadow-sm p-12 text-center">
            <div className="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
              <i className="ri-heart-line text-gray-400 text-4xl"></i>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Your wishlist is empty</h2>
            <p className="text-gray-600 mb-6">Add items to your wishlist by clicking the heart icon!</p>
            <Link
              to="/"
              className="inline-block px-6 py-3 bg-black text-white rounded-xl font-semibold hover:bg-gray-800 transition"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <p className="col-span-full text-gray-600">Your wishlist items will appear here</p>
          </div>
        )}
      </div>
    </main>
  );
}
