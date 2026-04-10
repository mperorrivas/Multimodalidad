import { Link } from 'react-router';
import { Home, ArrowLeft } from 'lucide-react';

export function NotFound() {
  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-gradient-to-br from-white via-blue-50/30 to-white">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="text-9xl font-bold text-[#2b81e3] mb-4">404</div>
        <h1 className="text-4xl sm:text-5xl font-bold text-black mb-6">Page Not Found</h1>
        <p className="text-lg text-gray-600 mb-8 leading-relaxed">
          The page you're looking for doesn't exist or has been moved.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center px-6 py-3 bg-[#2b81e3] text-white font-medium rounded-lg hover:bg-[#2470cc] transition-colors"
          >
            <Home className="mr-2 w-5 h-5" />
            Go Home
          </Link>

          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center px-6 py-3 bg-white text-[#2b81e3] font-medium rounded-lg border-2 border-[#2b81e3] hover:bg-blue-50 transition-colors"
          >
            <ArrowLeft className="mr-2 w-5 h-5" />
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
}
