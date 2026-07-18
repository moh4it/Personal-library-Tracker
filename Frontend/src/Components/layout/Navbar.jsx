import { useAuth } from '../../hooks/useAuth';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-white border-b px-8 py-4 flex justify-between items-center">
      <Link to="/" className="text-xl font-bold text-blue-900">LibraryTracker</Link>
      
      <div className="flex gap-4 items-center">
        {user ? (
          <>
            {/* Conditional navigation based on role */}
            <Link 
              to={user.role === 'ADMIN' ? '/admin-dashboard' : '/dashboard'} 
              className="text-sm font-medium text-blue-800"
            >
              Dashboard
            </Link>
            <button onClick={logout} className="text-sm text-gray-600">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="text-sm font-medium text-gray-600">Login</Link>
            <Link to="/register" className="text-sm font-medium bg-blue-800 text-white px-4 py-2 rounded">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;