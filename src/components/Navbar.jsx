import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const token = localStorage.getItem('token');
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  return (
    <nav className="bg-gradient-to-r from-emerald-800 to-emerald-900 shadow-2xl fixed w-full z-50 py-4 px-6 backdrop-blur-md bg-opacity-95 border-b border-emerald-700">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center">
          <h1 className="text-2xl md:text-3xl font-black bg-gradient-to-r from-emerald-200 to-emerald-400 bg-clip-text text-transparent drop-shadow-lg">
            SmartPark EPMS
          </h1>
        </div>
        <div className="flex items-center gap-2 md:gap-4">
          <Link
            to="/"
            className="px-4 py-2 md:px-6 md:py-3 bg-emerald-700 hover:bg-emerald-600 text-emerald-100 hover:text-white font-bold rounded-2xl shadow-lg transition-all duration-300 hover:scale-105 border border-emerald-600 hover:border-emerald-500"
          >
            🏠 Home
          </Link>
          {!token ? (
            <>
              <Link
                to="/login"
                className="px-4 py-2 md:px-6 md:py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-2xl shadow-lg transition-all duration-300 hover:scale-105"
              >
                🔑 Login
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 md:px-6 md:py-3 bg-emerald-500 hover:bg-emerald-400 text-white font-bold rounded-2xl shadow-lg transition-all duration-300 hover:scale-105"
              >
                📝 Register
              </Link>
            </>
          ) : (
            <>
              <Link to="/employee" className="px-3 py-2 md:px-4 md:py-3 bg-emerald-700 hover:bg-emerald-600 text-emerald-100 font-semibold rounded-xl shadow-md transition-all duration-300 hover:scale-105">👥 Employee</Link>
              <Link to="/department" className="px-3 py-2 md:px-4 md:py-3 bg-emerald-700 hover:bg-emerald-600 text-emerald-100 font-semibold rounded-xl shadow-md transition-all duration-300 hover:scale-105">🏢 Department</Link>
              <Link to="/salary" className="px-3 py-2 md:px-4 md:py-3 bg-emerald-700 hover:bg-emerald-600 text-emerald-100 font-semibold rounded-xl shadow-md transition-all duration-300 hover:scale-105">💰 Salary</Link>
              <Link to="/report" className="px-3 py-2 md:px-4 md:py-3 bg-emerald-700 hover:bg-emerald-600 text-emerald-100 font-semibold rounded-xl shadow-md transition-all duration-300 hover:scale-105">📊 Reports</Link>
              <button
                onClick={handleLogout}
                className="px-4 py-2 md:px-6 md:py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-2xl shadow-lg transition-all duration-300 hover:scale-105"
              >
                🚪 Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

