import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = await login(formData.email.trim().toLowerCase(), formData.password);

    if (result.success) {
      // Check user role and redirect accordingly
      const userRole = result.user?.role;
      if (userRole === 'user') {
        navigate('/dashboard');
      } else {
        navigate('/');
      }
    } else {
      setError(result.message);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800 flex items-center justify-center">
      <div className="bg-gray-900/90 shadow-2xl p-10 rounded-2xl w-full max-w-md border border-gray-800">
        <h2 className="text-white text-3xl font-extrabold text-center mb-8 tracking-tight drop-shadow-lg">Welcome Back</h2>

        {error && (
          <div className="bg-red-600/90 text-white p-3 rounded mb-5 text-center font-medium animate-pulse">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-gray-300 mb-2 text-sm font-semibold">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full p-3 bg-gray-800/80 text-white rounded-lg border border-gray-700 focus:border-green-500 focus:outline-none transition-all duration-200"
              required
              autoComplete="email"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label className="block text-gray-300 mb-2 text-sm font-semibold">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full p-3 bg-gray-800/80 text-white rounded-lg border border-gray-700 focus:border-green-500 focus:outline-none transition-all duration-200"
              required
              autoComplete="current-password"
              placeholder="Enter your password"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-green-500 to-green-400 text-white py-3 rounded-lg font-bold text-lg shadow-md hover:from-green-600 hover:to-green-500 transition-all duration-200 disabled:opacity-60"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div className="text-center mt-8">
          <p className="text-gray-400 text-sm">
            Don&apos;t have an account?{' '}
            <Link to="/register" className="text-green-400 hover:text-green-300 font-semibold">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;