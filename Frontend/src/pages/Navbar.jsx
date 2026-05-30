import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-black text-white px-6  py-4 shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <h1 className="text-2xl px-5 font-bold">MovieWatchlist</h1>

        <div className="flex gap-6 text-lg">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "text-yellow-400 font-semibold" : "hover:text-gray-300"
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/movies"
            className={({ isActive }) =>
              isActive ? "text-yellow-400 font-semibold" : "hover:text-gray-300"
            }
          >
            Movies
          </NavLink>

          <NavLink
            to="/saved"
            className={({ isActive }) =>
              isActive ? "text-yellow-400 font-semibold" : "hover:text-gray-300"
            }
          >
            Saved
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive ? "text-yellow-400 font-semibold" : "hover:text-gray-300"
            }
          >
            About
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
