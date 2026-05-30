import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-black text-white px-4">
      
      <h1 className="text-7xl font-bold mb-4">
        404
      </h1>

      <h2 className="text-3xl font-semibold mb-4">
        Page Not Found
      </h2>

      <p className="text-gray-400 mb-8 text-center">
        The page you are looking for does not exist.
      </p>

      <Link
        to="/"
        className="bg-white text-black px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 transition"
      >
        Back To Home
      </Link>

    </div>
  );
}

export default NotFound;