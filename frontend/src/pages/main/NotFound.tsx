import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="flex items-center justify-center min-h-screen bg-gray-100 px-6">
      <div className="text-center">
        <h1 className="text-7xl font-bold text-gray-800">404</h1>
        <p className="text-2xl md:text-3xl font-medium mt-4 text-gray-600">
          Oops! The page you're looking for doesn't exist.
        </p>
        <p className="mt-2 text-gray-500">
          It might have been moved or deleted.
        </p>

        <div className="mt-6">
          <Link to="/" className="primary_btn">
            Go Home
          </Link>
        </div>
      </div>
    </section>
  );
}
