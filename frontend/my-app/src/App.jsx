import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import { useAuth } from './context/AuthContext';

function PrivateRoute({ children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

export default function App() {
  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden">
      <Navbar />
      <main className="flex-1 overflow-hidden">
        <div className="h-full w-full">
          <Routes>
            <Route
              path="/"
              element={
                <PrivateRoute>
                  <div className="h-full overflow-auto bg-gradient-to-br from-violet-50 via-blue-50 to-emerald-50">
                    <div className="max-w-[1400px] mx-auto px-4 py-6">
                      <Dashboard />
                    </div>
                  </div>
                </PrivateRoute>
              }
            />
            <Route 
              path="/login" 
              element={
                <div className="h-full flex items-center justify-center bg-gradient-to-br from-violet-50 via-blue-50 to-emerald-50">
                  <Login />
                </div>
              } 
            />
            <Route 
              path="/register" 
              element={
                <div className="h-full flex items-center justify-center bg-gradient-to-br from-violet-50 via-blue-50 to-emerald-50">
                  <Register />
                </div>
              } 
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}
