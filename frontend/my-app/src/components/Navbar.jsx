import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  return (
    <header className="sticky top-0 z-20 border-b bg-gradient-to-r from-violet-600/95 via-indigo-600/95 to-blue-600/95 backdrop-blur-md supports-[backdrop-filter]:bg-white/60 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <Link 
          to="/" 
          className="font-bold text-xl md:text-2xl text-white drop-shadow-md hover:scale-105 transition-transform duration-200 ease-out"
        >
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-blue-100">
            Expense Tracker
          </span>
        </Link>
        <nav className="flex items-center gap-4 sm:gap-6">
          {user ? (
            <>
              <span className="text-sm md:text-base text-white/90 hidden sm:inline-block">
            
              </span>
              <button 
                onClick={logout} 
                className="mr-[-3] px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 active:scale-95 
                         transition-all duration-200 text-white text-sm md:text-base font-medium
                         backdrop-blur-sm hover:shadow-lg border border-white/10"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link 
                to="/login" 
                className="text-sm md:text-base text-white/90 hover:text-white transition-colors duration-200
                          hover:scale-105 transform"
              >
                Login
              </Link>
              <Link 
                to="/register" 
                className="text-sm md:text-base text-violet-900 bg-white/90 hover:bg-white 
                          px-4 py-2 rounded-lg shadow-md hover:shadow-lg transition-all duration-200
                          hover:scale-105 transform font-medium"
              >
                Sign up
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
