import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center px-4 py-12">
      <div className="max-w-lg w-full text-center">
        <div className="mb-6">
          <div className="text-8xl font-black text-gray-200 mb-2">404</div>
          <h1 className="text-4xl font-black text-gray-900 mb-2">Page Not Found</h1>
          <p className="text-gray-600 text-lg">
            Oops! The page you're looking for doesn't exist or has been moved.
          </p>
        </div>

        <div className="mb-8">
          <img
            src="https://images.unsplash.com/photo-1579546929662-711aa33e8d28?q=80&w=500&auto=format&fit=crop"
            alt="Not Found"
            className="w-full rounded-2xl shadow-lg"
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="px-6 py-3 bg-black text-white rounded-xl font-semibold hover:bg-gray-800 transition"
          >
            Go to Home
          </Link>
          <button
            onClick={() => window.history.back()}
            className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:border-gray-400 transition"
          >
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
}
