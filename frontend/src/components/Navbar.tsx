import { useUser } from "../context/UserContext";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const Navbar = () => {
  const { user, setUser } = useUser();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    setUser(null);
    navigate("/");
  };

  return (
    <nav className="bg-gray-900 p-4 flex justify-between items-center text-white relative">
      <div className="font-bold text-xl cursor-pointer" onClick={() => navigate("/")}>
        Tap Tap
      </div>

      <div className="flex gap-4 items-center relative">
        {user ? (
          <div className="relative">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="bg-gray-800 px-3 py-1 rounded hover:bg-gray-700"
            >
              Hola, {user.username} ▼
            </button>

            {menuOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-gray-800 border border-gray-700 rounded shadow-lg flex flex-col z-50">
                <button
                  onClick={() => {
                    navigate("/add-product");
                    setMenuOpen(false);
                  }}
                  className="text-left px-4 py-2 hover:bg-gray-700"
                >
                  Agregar producto
                </button>
                <button
                  onClick={() => {
                    navigate("/mis-productos");
                    setMenuOpen(false);
                  }}
                  className="text-left px-4 py-2 hover:bg-gray-700"
                >
                  Mis productos
                </button>
                <hr className="border-gray-700" />
                <button
                  onClick={handleLogout}
                  className="text-left px-4 py-2 hover:bg-red-600"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        ) : (
          <>
            <button
              onClick={() => navigate("/login")}
              className="bg-cyan-500 px-3 py-1 rounded hover:bg-cyan-600"
            >
              Login
            </button>
            <button
              onClick={() => navigate("/registro")}
              className="bg-green-500 px-3 py-1 rounded hover:bg-green-600"
            >
              Registro
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
