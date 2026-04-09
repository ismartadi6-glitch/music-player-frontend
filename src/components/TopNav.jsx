import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const TopNav = ({ headerAlpha = 0 }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);
  const [modalContent, setModalContent] = useState(null);
  const dropdownRef = useRef(null);

  const handleMenuAction = (action) => {
    setShowDropdown(false);
    if (action === 'addAccount') {
      logout();
      navigate('/login');
    } else if (action === 'whatsNew') {
      setModalContent({ 
        title: "What's New! 🚀", 
        msg: "v2.0 Major Updates:\n\n✨ Immersive Visualizer\n⏱️ Pomodoro Focus Timer\n🏷️ Smart Category Filters\n🎧 Mobile-Optimized Player UI" 
      });
    } else if (action === 'recents') {
      navigate('/dashboard');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (action === 'updates') {
      setModalContent({ 
        title: "Your Updates 🔔", 
        msg: "Your notifications will appear here.\n\nYou currently have 0 pending notifications." 
      });
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div 
      className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 transition-colors duration-200"
      style={{ backgroundColor: `rgba(32, 32, 32, ${headerAlpha})` }}
    >
      <div className="flex gap-2">
        <button 
          onClick={() => navigate(-1)}
          className="bg-black/40 hover:bg-black/80 rounded-full w-8 h-8 flex items-center justify-center text-white transition"
        >
          <svg role="img" height="16" width="16" aria-hidden="true" viewBox="0 0 16 16" fill="currentColor"><path d="M11.03.47a.75.75 0 0 1 0 1.06L4.56 8l6.47 6.47a.75.75 0 1 1-1.06 1.06L2.44 8 9.97.47a.75.75 0 0 1 1.06 0z"></path></svg>
        </button>
        <button 
          onClick={() => navigate(1)}
          className="bg-black/40 hover:bg-black/80 rounded-full w-8 h-8 flex items-center justify-center text-white transition"
        >
          <svg role="img" height="16" width="16" aria-hidden="true" viewBox="0 0 16 16" fill="currentColor"><path d="M4.97.47a.75.75 0 0 0 0 1.06L11.44 8l-6.47 6.47a.75.75 0 1 0 1.06 1.06L13.56 8 6.03.47a.75.75 0 0 0-1.06 0z"></path></svg>
        </button>
      </div>
      <div className="flex items-center gap-4">
        {user?.isPremium ? (
          <button 
            onClick={() => navigate('/premium')}
            className="text-amber-400 hover:text-amber-300 hover:scale-105 font-bold text-sm tracking-wide transition hidden sm:flex items-center gap-1"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
            Premium Form
          </button>
        ) : (
          <button 
            onClick={() => navigate('/premium')}
            className="bg-white/10 hover:bg-white/20 text-white rounded-full py-1.5 px-4 font-bold text-sm tracking-wide transition hidden sm:block border border-gray-600 hover:border-white"
          >
            Explore Premium
          </button>
        )}
        <div className="relative" ref={dropdownRef}>
          <div 
            onClick={() => setShowDropdown(!showDropdown)}
            title="Profile"
            className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center font-bold text-lg text-black cursor-pointer overflow-hidden transform hover:scale-105 shadow-lg transition"
          >
            {user?.name?.charAt(0).toUpperCase() || 'U'}
          </div>

          {showDropdown && (
            <div className="absolute right-0 mt-2 w-[280px] bg-[#282828] rounded-md shadow-[0_16px_24px_rgba(0,0,0,0.3),_0_6px_8px_rgba(0,0,0,0.2)] z-50 text-[#eaeaea] font-semibold text-sm py-1 border border-[#3e3e3e]">
              
              {/* Profile Header Item */}
              <div 
                className="px-4 py-3 border-b border-[#3e3e3e] flex items-center gap-3 cursor-pointer hover:bg-[#3e3e3e] transition"
                onClick={() => { navigate('/profile'); setShowDropdown(false); }}
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center font-bold text-lg text-black flex-shrink-0">
                  {user?.name?.charAt(0).toUpperCase() || 'U'}
                </div>
                <div className="overflow-hidden">
                  <div className="text-white text-base font-bold truncate">{user?.name || 'User'}</div>
                  <div className="text-xs text-gray-400 font-medium hover:text-white transition">View profile</div>
                </div>
              </div>

              {/* Menu Items */}
              <div className="py-1 border-b border-[#3e3e3e]">
                <div 
                  onClick={() => handleMenuAction('addAccount')}
                  className="px-4 py-3 flex items-center gap-3 hover:bg-[#3e3e3e] cursor-pointer transition select-none"
                >
                  <svg className="w-5 h-5 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
                  Add account
                </div>
                <div 
                  onClick={() => handleMenuAction('whatsNew')}
                  className="px-4 py-3 flex items-center gap-3 hover:bg-[#3e3e3e] cursor-pointer transition select-none"
                >
                  <svg className="w-5 h-5 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
                  What's new
                </div>
                <div 
                  onClick={() => handleMenuAction('recents')}
                  className="px-4 py-3 flex items-center gap-3 hover:bg-[#3e3e3e] cursor-pointer transition select-none"
                >
                  <svg className="w-5 h-5 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                  Recents
                </div>
                <div 
                  onClick={() => handleMenuAction('updates')}
                  className="px-4 py-3 flex items-center gap-3 hover:bg-[#3e3e3e] cursor-pointer transition select-none"
                >
                  <svg className="w-5 h-5 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"></path></svg>
                  Your Updates <span className="text-blue-400 text-xs font-bold ml-1">· New</span>
                </div>
                <div 
                  onClick={() => { navigate('/settings'); setShowDropdown(false); }}
                  className="px-4 py-3 flex items-center gap-3 hover:bg-[#3e3e3e] cursor-pointer transition"
                >
                  <svg className="w-5 h-5 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                  Settings and privacy
                </div>
              </div>
              <div 
                onClick={() => { logout(); setShowDropdown(false); }}
                className="px-4 py-3 hover:bg-[#3e3e3e] cursor-pointer transition text-gray-300"
              >
                Log out
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Info Modals for Menu Actions */}
      {modalContent && (
        <div className="fixed inset-0 z-[100] bg-black/70 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in-out">
           <div className="bg-[#282828] text-white p-8 rounded-2xl max-w-sm w-full border border-[#3e3e3e] shadow-[0_0_30px_rgba(0,0,0,0.8)]">
              <div className="flex justify-between items-center mb-6">
                 <h3 className="text-2xl font-black">{modalContent.title}</h3>
              </div>
              <p className="text-gray-300 font-medium whitespace-pre-line mb-8 leading-relaxed text-[15px]">
                 {modalContent.msg}
              </p>
              <button 
                onClick={() => setModalContent(null)}
                className="w-full bg-green-500 hover:bg-green-400 hover:scale-[1.02] text-black font-bold py-3 rounded-full transition shadow-lg"
              >
                Awesome!
              </button>
           </div>
        </div>
      )}
    </div>
  );
};

export default TopNav;
