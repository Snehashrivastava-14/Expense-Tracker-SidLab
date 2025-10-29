import { useMemo, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const { register } = useAuth();
  const nav = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState([]);

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setFieldErrors([]);
    try {
      await register(name, email, password);
      nav('/');
    } catch (e) {
      const data = e?.response?.data;
      if (data?.errors?.length) {
        setFieldErrors(data.errors);
      }
      setError(data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto p-4 w-full">
      <h1 className="text-3xl font-extrabold mb-4 bg-gradient-to-r from-indigo-600 to-sky-500 bg-clip-text text-transparent text-center">Create account</h1>
      <form onSubmit={onSubmit} className="grid gap-3 bg-white p-6 rounded-xl border shadow-sm">
        {(error) && (
          <div className="text-sm text-red-600 space-y-1">
            {error }
            {fieldErrors.map((er, i) => (
              <div key={i}> {er.msg}</div>
            ))}
            
          </div>
        )}
        <div className="grid gap-1">
          <label className="text-sm">Name</label>
          <input className="border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" value={name} onChange={(e) => setName(e.target.value)} required />
        </div>
        <div className="grid gap-1">
          <label className="text-sm">Email</label>
          <input type="email" className="border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div className="grid gap-1">
          <label className="text-sm">Password</label>
          <input type="password" className="border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        <button disabled={loading} className="w-full px-4 py-3 bg-gradient-to-r from-violet-600 to-blue-600 text-white rounded-lg
                     font-medium shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed
                     transform transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]">{loading ? 'Creating...' : 'Register'}</button>
        <p className="text-sm text-gray-600">Already have an account? <Link className="text-gray-900 underline underline-offset-2" to="/login">Login</Link></p>
      </form>
    </div>
  );
}
