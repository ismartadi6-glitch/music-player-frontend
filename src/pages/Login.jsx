import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const MoonwaveIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" className="w-14 h-14 mb-4 mx-auto">
    <circle cx="32" cy="32" r="32" fill="#000000" />
    <path d="M 14 36 Q 24 20, 32 36 T 50 36" fill="none" stroke="#22c55e" strokeWidth="4.5" strokeLinecap="round" />
    <path d="M 18 46 Q 28 30, 32 46 T 46 46" fill="none" stroke="#22c55e" strokeWidth="4" strokeLinecap="round" />
    <path d="M 22 26 Q 30 10, 32 26 T 42 26" fill="none" stroke="#22c55e" strokeWidth="3.5" strokeLinecap="round" />
  </svg>
);

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const { email, password } = form;
    
    const result = await login(email, password);
    
    if (result.success) {
      const isAdmin = result.user?.role === 'admin' || (email === 'admin@gmail.com' && password === '1234');
      
      if (isAdmin) {
        localStorage.setItem('role', 'admin');
        navigate('/admin-dashboard');
      } else {
        localStorage.setItem('role', 'user');
        navigate('/dashboard');
      }
    } else {
      setError(result.message || 'Login failed');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-[#121212] to-[#0a1a11] font-sans relative overflow-hidden p-6">
      {/* Background decorations */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-green-500/10 blur-[130px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-green-500/10 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="bg-black/40 backdrop-blur-2xl border border-white/5 p-10 sm:p-12 rounded-[2rem] shadow-2xl w-full max-w-md z-10 transition-all hover:border-white/10">
        <div className="text-center mb-8">
           <MoonwaveIcon />
           <h2 className="text-4xl font-black text-white tracking-tight mb-3">Log in to Moonwave</h2>
           <p className="text-gray-400 font-medium">Welcome back! Please enter your details.</p>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-500 px-4 py-3.5 rounded-xl mb-6 text-sm font-medium flex items-center gap-3">
            <svg role="img" height="18" width="18" viewBox="0 0 16 16" fill="currentColor" className="shrink-0"><path d="M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8zm9-3v4H7V5h2zm-2 5h2v2H7v-2z"></path></svg>
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-bold text-gray-300 mb-2">Email address</label>
            <input
              type="email"
              name="email"
              placeholder="name@domain.com"
              value={form.email}
              onChange={handleChange}
              className="w-full px-4 py-3.5 rounded-xl bg-[#242424] border border-transparent focus:border-white focus:bg-[#2a2a2a] text-white outline-none transition-all placeholder-gray-500 font-medium hover:bg-[#2a2a2a]"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-300 mb-2">Password</label>
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              className="w-full px-4 py-3.5 rounded-xl bg-[#242424] border border-transparent focus:border-white focus:bg-[#2a2a2a] text-white outline-none transition-all placeholder-gray-500 font-medium hover:bg-[#2a2a2a]"
              required
            />
          </div>
          
          <div className="pt-2">
            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-green-500 hover:bg-green-400 hover:scale-[1.02] active:scale-[0.98] text-black font-bold py-4 px-4 rounded-full transition-all disabled:opacity-70 disabled:hover:scale-100 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(34,197,94,0.15)] hover:shadow-[0_0_25px_rgba(34,197,94,0.3)]"
            >
              {loading ? 'Logging in...' : 'Log In'}
            </button>
          </div>
        </form>

        <div className="mt-8 text-center border-t border-white/5 pt-8">
          <p className="text-gray-400 font-medium mb-4">
            Don't have an account?
          </p>
          <button 
            type="button" 
            onClick={() => navigate('/register')} 
            className="w-full bg-transparent border-2 border-gray-500/50 text-white hover:border-white hover:bg-white/5 font-bold py-3.5 px-4 rounded-full transition-colors tracking-wide mb-3"
          >
            Sign up for Moonwave
          </button>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="w-full bg-gray-800 border-2 border-gray-700 text-white hover:border-green-400 hover:bg-gray-900 font-bold py-3.5 px-4 rounded-full transition-colors tracking-wide"
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}
