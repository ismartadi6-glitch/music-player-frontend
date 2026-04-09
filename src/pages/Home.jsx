import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const MoonwaveIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" className="w-10 h-10 hover:scale-110 transition-transform cursor-pointer">
    <circle cx="32" cy="32" r="32" fill="#000000" />
    <path d="M 14 36 Q 24 20, 32 36 T 50 36" fill="none" stroke="#22c55e" strokeWidth="4.5" strokeLinecap="round" />
    <path d="M 18 46 Q 28 30, 32 46 T 46 46" fill="none" stroke="#22c55e" strokeWidth="4" strokeLinecap="round" />
    <path d="M 22 26 Q 30 10, 32 26 T 42 26" fill="none" stroke="#22c55e" strokeWidth="3.5" strokeLinecap="round" />
  </svg>
);

export default function Home() {
  const navigate = useNavigate();
  const { isAuthenticated, user, logout } = useAuth();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white flex flex-col font-sans overflow-x-hidden selection:bg-green-500 selection:text-black">
      
      {/* Dynamic Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-green-600/10 blur-[150px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[150px] rounded-full"></div>
        <div className="absolute top-[40%] left-[60%] w-[30%] h-[30%] bg-purple-600/10 blur-[120px] rounded-full"></div>
      </div>

      {/* Navbar */}
      <nav className={`flex justify-between items-center px-6 md:px-12 py-4 fixed w-full top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-xl border-b border-white/5 py-4' : 'bg-transparent py-6'}`}>
        <div 
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => navigate('/')}
        >
          <MoonwaveIcon />
          <div className="text-2xl font-black tracking-tighter">
            <span className="text-white">Moon</span>
            <span className="text-green-500 group-hover:text-green-400 transition-colors">wave</span>
          </div>
        </div>
        
        <div className="hidden md:flex items-center space-x-8 text-sm font-semibold">
          <button onClick={() => navigate('/')} className="text-white hover:text-green-500 transition-colors tracking-wide">Premium</button>
          <div className="w-px h-6 bg-white/20"></div>
          
          {!isAuthenticated ? (
            <>
              <button 
                onClick={() => navigate('/register')} 
                className="text-gray-300 hover:text-white hover:scale-105 transition-all tracking-wide"
              >
                Sign up
              </button>
              <button 
                onClick={() => navigate('/login')} 
                className="bg-white text-black hover:scale-105 hover:bg-gray-200 px-8 py-3.5 rounded-full transition-all tracking-wide font-bold"
              >
                Log in
              </button>
            </>
          ) : (
            <>
              <button 
                onClick={() => navigate(user?.role === 'admin' ? '/admin-dashboard' : '/dashboard')} 
                className="text-gray-300 hover:text-white transition-colors tracking-wide"
              >
                Go to App
              </button>
              <div className="w-10 h-10 bg-green-500 text-black flex items-center justify-center rounded-full font-bold uppercase cursor-pointer hover:scale-105 transition-transform border-2 border-black ring-2 ring-transparent hover:ring-green-500">
                {user?.name?.charAt(0) || 'U'}
              </div>
            </>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-grow flex flex-col justify-center items-center text-center px-4 pt-32 pb-20 relative z-10 w-full max-w-7xl mx-auto mt-16 md:mt-10">
        <div className="max-w-5xl mx-auto flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-green-400 font-medium mb-8 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            New features available now
          </div>
          
          <h1 className="text-5xl md:text-8xl font-black mb-8 leading-[1.1] tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-gray-500 pb-2">
            Listening is <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600">everything.</span>
          </h1>
          
          <p className="text-gray-400 text-lg md:text-2xl mb-12 max-w-2xl font-medium leading-relaxed">
            Millions of songs and podcasts. No credit card needed. Join the Moonwave community and find your perfect sound today.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 items-center">
            {!isAuthenticated ? (
              <button 
                onClick={() => navigate('/register')}
                className="bg-green-500 hover:bg-green-400 hover:scale-105 active:scale-95 text-black px-12 py-5 rounded-full text-lg font-bold tracking-wide transition-all shadow-[0_0_40px_rgba(34,197,94,0.3)] w-full sm:w-auto"
              >
                Get Moonwave Free
              </button>
            ) : (
              <button 
                onClick={() => navigate(user?.role === 'admin' ? '/admin-dashboard' : '/dashboard')}
                className="bg-green-500 hover:bg-green-400 hover:scale-105 text-black px-14 py-5 rounded-full text-lg font-bold transition-all shadow-[0_0_40px_rgba(34,197,94,0.3)] w-full sm:w-auto flex items-center gap-3"
              >
                <svg role="img" height="24" width="24" viewBox="0 0 24 24" fill="currentColor"><path d="M7 3v18l14-9L7 3z"></path></svg>
                Launch Web Player
              </button>
            )}
          </div>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-32 w-full text-left">
          <div className="bg-white/5 border border-white/5 p-8 rounded-3xl backdrop-blur-md hover:bg-white/10 transition-colors group">
            <div className="w-14 h-14 bg-green-500/20 text-green-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg>
            </div>
            <h3 className="text-2xl font-bold mb-3">High Quality Audio</h3>
            <p className="text-gray-400 font-medium">Experience your favorite tracks in crystal clear high-fidelity sound, exactly as the artist intended.</p>
          </div>
          
          <div className="bg-white/5 border border-white/5 p-8 rounded-3xl backdrop-blur-md hover:bg-white/10 transition-colors group">
            <div className="w-14 h-14 bg-blue-500/20 text-blue-400 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
            </div>
            <h3 className="text-2xl font-bold mb-3">Ad-Free Listening</h3>
            <p className="text-gray-400 font-medium">Enjoy uninterrupted music and podcasts without any breaks. Just you and your favorite audio.</p>
          </div>

          <div className="bg-white/5 border border-white/5 p-8 rounded-3xl backdrop-blur-md hover:bg-white/10 transition-colors group">
            <div className="w-14 h-14 bg-purple-500/20 text-purple-400 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
            </div>
            <h3 className="text-2xl font-bold mb-3">Offline Playback</h3>
            <p className="text-gray-400 font-medium">Download your music and listen anywhere, anytime. No internet connection required.</p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full bg-black pt-16 pb-8 px-6 md:px-12 border-t border-white/10 relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-10 mb-16">
          <div className="flex items-center gap-3">
            <MoonwaveIcon />
            <span className="text-2xl font-black text-white tracking-tighter">Moonwave</span>
          </div>
          
          <div className="flex flex-wrap gap-12 md:gap-24">
            <div className="flex flex-col gap-4">
              <h4 className="text-gray-500 font-bold uppercase tracking-wider text-sm mb-2">Company</h4>
              <a href="#" className="font-medium hover:text-green-400 transition-colors">About</a>
              <a href="#" className="font-medium hover:text-green-400 transition-colors">Jobs</a>
              <a href="#" className="font-medium hover:text-green-400 transition-colors">For the Record</a>
            </div>
            <div className="flex flex-col gap-4">
              <h4 className="text-gray-500 font-bold uppercase tracking-wider text-sm mb-2">Communities</h4>
              <a href="#" className="font-medium hover:text-green-400 transition-colors">For Artists</a>
              <a href="#" className="font-medium hover:text-green-400 transition-colors">Developers</a>
              <a href="#" className="font-medium hover:text-green-400 transition-colors">Advertising</a>
            </div>
            <div className="flex flex-col gap-4">
              <h4 className="text-gray-500 font-bold uppercase tracking-wider text-sm mb-2">Useful Links</h4>
              <a href="#" className="font-medium hover:text-green-400 transition-colors">Support</a>
              <a href="#" className="font-medium hover:text-green-400 transition-colors">Web Player</a>
              <a href="#" className="font-medium hover:text-green-400 transition-colors">Free Mobile App</a>
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 text-gray-500 text-sm font-medium">
          <div className="flex flex-wrap gap-4 mb-4 md:mb-0">
            <a href="#" className="hover:text-white transition-colors">Legal</a>
            <a href="#" className="hover:text-white transition-colors">Privacy Center</a>
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
            <a href="#" className="hover:text-white transition-colors">About Ads</a>
          </div>
          <div>
            &copy; {new Date().getFullYear()} Moonwave AB
          </div>
        </div>
      </footer>
    </div>
  );
}
