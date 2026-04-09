import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const MoonwaveIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" className="w-14 h-14 mb-4 mx-auto">
    <circle cx="32" cy="32" r="32" fill="#000000" />
    <path d="M 14 36 Q 24 20, 32 36 T 50 36" fill="none" stroke="#22c55e" strokeWidth="4.5" strokeLinecap="round" />
    <path d="M 18 46 Q 28 30, 32 46 T 46 46" fill="none" stroke="#22c55e" strokeWidth="4" strokeLinecap="round" />
    <path d="M 22 26 Q 30 10, 32 26 T 42 26" fill="none" stroke="#22c55e" strokeWidth="3.5" strokeLinecap="round" />
  </svg>
);

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setIsLoading(true);
    try {
      const res = await axios.post('/api/auth/register', form);
      if (res.data.success) {
        setSuccess('Sign up successful! Redirecting to login...');
        setTimeout(() => navigate('/login'), 1500);
      } else {
        setError(res.data.message || 'Sign up failed');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Server error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-[#121212] to-[#0a1a11] font-sans relative overflow-hidden p-6">
      {/* Background decorations */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-green-500/10 blur-[130px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-green-500/10 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="bg-black/40 backdrop-blur-2xl border border-white/5 p-10 sm:p-12 rounded-[2rem] shadow-2xl w-full max-w-md z-10 transition-all hover:border-white/10">
        <div className="text-center mb-8">
           <MoonwaveIcon />
           <h2 className="text-4xl font-black text-white tracking-tight mb-3">Join Moonwave</h2>
           <p className="text-gray-400 font-medium">Sign up for free to start listening.</p>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-500 px-4 py-3.5 rounded-xl mb-6 text-sm font-medium flex items-center gap-3">
            <svg role="img" height="18" width="18" viewBox="0 0 16 16" fill="currentColor" className="shrink-0"><path d="M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8zm9-3v4H7V5h2zm-2 5h2v2H7v-2z"></path></svg>
            <span>{error}</span>
          </div>
        )}
        
        {success && (
          <div className="bg-green-500/10 border border-green-500/30 text-green-500 px-4 py-3.5 rounded-xl mb-6 text-sm font-medium flex items-center gap-3">
            <svg role="img" height="18" width="18" viewBox="0 0 16 16" fill="currentColor" className="shrink-0"><path d="M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8zm11.53-2.53l-5 5L4.47 8.47 3.4 9.53l3.06 3.06 6.06-6.06-1.06-1.06z"></path></svg>
            <span>{success}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-bold text-gray-300 mb-2">What should we call you?</label>
            <input
              type="text"
              name="name"
              placeholder="Enter a profile name"
              value={form.name}
              onChange={handleChange}
              className="w-full px-4 py-3.5 rounded-xl bg-[#242424] border border-transparent focus:border-white focus:bg-[#2a2a2a] text-white outline-none transition-all placeholder-gray-500 font-medium hover:bg-[#2a2a2a]"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-300 mb-2">What's your email?</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              className="w-full px-4 py-3.5 rounded-xl bg-[#242424] border border-transparent focus:border-white focus:bg-[#2a2a2a] text-white outline-none transition-all placeholder-gray-500 font-medium hover:bg-[#2a2a2a]"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-300 mb-2">Create a password</label>
            <input
              type="password"
              name="password"
              placeholder="Create a password"
              value={form.password}
              onChange={handleChange}
              className="w-full px-4 py-3.5 rounded-xl bg-[#242424] border border-transparent focus:border-white focus:bg-[#2a2a2a] text-white outline-none transition-all placeholder-gray-500 font-medium hover:bg-[#2a2a2a]"
              required
            />
          </div>
          <div className="pt-2">
            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full bg-green-500 hover:bg-green-400 hover:scale-[1.02] active:scale-[0.98] text-black font-bold py-4 px-4 rounded-full transition-all disabled:opacity-70 disabled:hover:scale-100 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(34,197,94,0.15)] hover:shadow-[0_0_25px_rgba(34,197,94,0.3)]"
            >
              {isLoading ? 'Creating account...' : 'Sign up'}
            </button>
          </div>
        </form>

        <div className="mt-8 text-center border-t border-white/5 pt-8">
          <p className="text-gray-400 font-medium mb-4">
            Already have an account?{' '}
            <Link to="/login" className="text-white hover:text-green-500 hover:underline font-bold transition-colors ml-1">
              Log in here
            </Link>
          </p>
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
