import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Premium() {
  const { user, getProfile } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Payment Modal State
  const [showModal, setShowModal] = useState(false);
  const [upiId, setUpiId] = useState("");
  const PREMIUM_AMOUNT = 499;

  const handleUpgrade = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    
    // Simulate slight delay for payment processing
    setLoading(true);
    setTimeout(async () => {
      try {
        setError(null);
        const response = await axios.post('/api/user/upgrade');
        if (response.data.success) {
          await getProfile(); // Refresh context
          navigate('/dashboard'); // Go back to Home page (User Dashboard)
        } else {
          setError(response.data.message || 'Upgrade failed');
        }
      } catch (err) {
        console.error(err);
        setError('An error occurred while upgrading.');
      } finally {
        setLoading(false);
      }
    }, 1500); // simulated payment wait
  };

  const initiatePayment = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    setShowModal(true);
  };

  const submitPayment = () => {
    if (!upiId.trim() || !upiId.includes('@')) {
      setError("Please enter a valid UPI ID (e.g., yourname@upi)");
      return;
    }
    setShowModal(false);
    handleUpgrade();
  };

  const handleAppPayment = (appName) => {
    // Basic UPI Deep link configuration
    let deepLink = `upi://pay?pa=spotifyadmin@ybl&pn=Spotify%20Premium&am=${PREMIUM_AMOUNT}&cu=INR`;
    
    // Adjust protocol based on specific app handlers
    if (appName === 'gpay') deepLink = `tez://upi/pay?pa=spotifyadmin@ybl&pn=Spotify%20Premium&am=${PREMIUM_AMOUNT}&cu=INR`;
    else if (appName === 'phonepe') deepLink = `phonepe://pay?pa=spotifyadmin@ybl&pn=Spotify%20Premium&am=${PREMIUM_AMOUNT}&cu=INR`;
    else if (appName === 'paytm') deepLink = `paytmmp://pay?pa=spotifyadmin@ybl&pn=Spotify%20Premium&am=${PREMIUM_AMOUNT}&cu=INR`;

    // Attempt to open the UPI app natively (using a safe method that won't get blocked by pop-up blockers)
    const linkElement = document.createElement('a');
    linkElement.href = deepLink;
    document.body.appendChild(linkElement);
    linkElement.click();
    document.body.removeChild(linkElement);

    // Simulate successful transaction completion internally 
    // since we do not have a server hook listening for actual payment success
    setLoading(true);
    setTimeout(() => {
        setShowModal(false);
        setLoading(false);
        handleUpgrade(); // trigger the user upgrade
    }, 2500); 
  };

  const isPremium = user?.isPremium;

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center flex-grow py-20 px-4 relative">
      
      {/* Header back button if logged in */}
      <div className="absolute top-6 left-6">
        <button 
          onClick={() => navigate(user ? '/dashboard' : '/')}
          className="bg-black/40 hover:bg-black/80 rounded-full w-10 h-10 flex items-center justify-center text-white transition"
        >
          <svg role="img" height="24" width="24" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
            <path d="M15.957 2.793a1 1 0 0 1 0 1.414L8.164 12l7.793 7.793a1 1 0 1 1-1.414 1.414L5.336 12l9.207-9.207a1 1 0 0 1 1.414 0z"></path>
          </svg>
        </button>
      </div>

      <div className="max-w-4xl w-full z-10">
        {/* Hero Section */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight tracking-tighter">
            Listen without limits. <br /> Try <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600">Premium</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 font-medium mb-10 max-w-2xl mx-auto">
            Play millions of songs ad-free, on-demand, and offline. Cancel anytime.
          </p>
          
          {error && !showModal && <div className="text-red-500 mb-4 font-semibold">{error}</div>}

          {isPremium ? (
            <div className="bg-gradient-to-r from-green-900 to-green-800 border border-green-500 p-6 rounded-2xl max-w-md mx-auto shadow-2xl shadow-green-900/50">
              <h2 className="text-2xl font-bold text-white mb-2">You're already Premium!</h2>
              <p className="text-green-300 text-sm mb-6">Thank you for being a subscriber.</p>
              <button 
                onClick={() => navigate('/dashboard')}
                className="w-full bg-white text-black font-bold py-3 rounded-full hover:scale-105 transition-transform"
              >
                Go to Home Page
              </button>
            </div>
          ) : (
            <button 
              onClick={initiatePayment}
              disabled={loading}
              className="bg-green-500 hover:scale-105 disabled:opacity-70 disabled:hover:scale-100 text-black font-bold py-4 px-12 rounded-full transition duration-300 text-xl tracking-wide shadow-lg shadow-green-500/30"
            >
              {loading ? 'Processing Payment...' : 'Get Premium Now'}
            </button>
          )}
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16 px-4">
          <div 
            onClick={() => isPremium && navigate('/search')}
            className={`bg-[#121212] p-8 flex flex-col items-center text-center rounded-2xl transition duration-500 transform ${isPremium ? 'cursor-pointer hover:bg-[#1f1f1f] hover:-translate-y-2 border border-blue-500/20' : 'opacity-80'}`}
          >
            <div className="w-24 h-24 rounded-full bg-blue-500/10 flex items-center justify-center mb-6 shadow-lg shadow-blue-500/10">
              <svg className="w-10 h-10 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
            </div>
            <h3 className="text-2xl font-bold mb-3">Offline playback</h3>
            <p className="text-gray-400 text-base mb-6">Download your music and listen anywhere.</p>
            {isPremium && (
              <button className="mt-auto bg-blue-500/10 text-blue-400 px-6 py-2 rounded-full font-bold hover:bg-blue-500 hover:text-white transition">Explore Music</button>
            )}
          </div>

          <div 
            onClick={() => isPremium && navigate('/search')}
            className={`bg-[#121212] p-8 flex flex-col items-center text-center rounded-2xl transition duration-500 transform ${isPremium ? 'cursor-pointer hover:bg-[#1f1f1f] hover:-translate-y-2 border border-purple-500/20' : 'opacity-80'}`}
          >
             <div className="w-24 h-24 rounded-full bg-purple-500/10 flex items-center justify-center mb-6 shadow-lg shadow-purple-500/10">
                <svg className="w-10 h-10 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"></path></svg>
             </div>
            <h3 className="text-2xl font-bold mb-3">Play any song</h3>
            <p className="text-gray-400 text-base mb-6">Listen to any track, anytime on any device.</p>
            {isPremium && (
              <button className="mt-auto bg-purple-500/10 text-purple-400 px-6 py-2 rounded-full font-bold hover:bg-purple-500 hover:text-white transition">Pick a Song</button>
            )}
          </div>

          <div 
            onClick={() => isPremium && navigate('/settings')}
            className={`bg-[#121212] p-8 flex flex-col items-center text-center rounded-2xl transition duration-500 transform ${isPremium ? 'cursor-pointer hover:bg-[#1f1f1f] hover:-translate-y-2 border border-pink-500/20' : 'opacity-80'}`}
          >
             <div className="w-24 h-24 rounded-full bg-pink-500/10 flex items-center justify-center mb-6 shadow-lg shadow-pink-500/10">
                <svg className="w-10 h-10 text-pink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
             </div>
            <h3 className="text-2xl font-bold mb-3">High audio quality</h3>
            <p className="text-gray-400 text-base mb-6">Experience the best sound quality in 320kbps.</p>
            {isPremium && (
              <button className="mt-auto bg-pink-500/10 text-pink-400 px-6 py-2 rounded-full font-bold hover:bg-pink-500 hover:text-white transition">Set Quality</button>
            )}
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4 animate-fade-in">
          <div className="bg-[#181818] border border-gray-700 p-8 rounded-xl w-full max-w-md relative shadow-2xl">
            <button 
              onClick={() => {
                setShowModal(false);
                setError(null);
                setUpiId("");
              }}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
            <h2 className="text-3xl font-black mb-6 text-center tracking-tight">Complete Payment</h2>
            
            <div className="bg-[#242424] p-5 rounded-xl mb-6 flex justify-between items-center shadow-inner">
              <div className="flex flex-col">
                <span className="text-gray-400 text-sm font-medium">Plan</span>
                <span className="text-white font-bold text-lg">Premium Membership</span>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-gray-400 text-sm font-medium">Amount</span>
                <span className="text-2xl font-black text-green-500">₹{PREMIUM_AMOUNT}</span>
              </div>
            </div>

            {error && showModal && <div className="text-red-500 mb-4 text-center text-sm font-medium">{error}</div>}

            <div className="mb-6">
              <label className="block text-sm font-bold text-gray-300 mb-2">Enter UPI ID</label>
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="e.g. username@upi"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  className="w-full bg-[#333] text-white border border-gray-600 rounded-lg pl-10 pr-4 py-3 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition"
                />
                <div className="absolute left-3 top-3.5 text-gray-400">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"></path></svg>
                </div>
              </div>
            </div>

            <button 
              onClick={submitPayment}
              className="w-full bg-green-500 hover:bg-green-400 text-black font-bold py-3.5 rounded-full transition hover:scale-[1.02] active:scale-95 text-lg"
            >
              Pay ₹{PREMIUM_AMOUNT}
            </button>

            <div className="mt-6 flex items-center justify-center gap-2 text-gray-400 text-xs font-medium">
              <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd"></path></svg>
              Secured by UPI
            </div>
            
            <div className="mt-6 flex flex-col items-center gap-3">
              <span className="text-gray-500 text-xs font-semibold uppercase tracking-wider">Or pay directly with</span>
              <div className="flex gap-4 justify-center w-full">
                <button 
                  onClick={() => handleAppPayment('gpay')}
                  className="flex-1 bg-white/5 hover:bg-white/10 hover:scale-105 active:scale-95 py-2.5 rounded-lg text-sm font-bold text-white transition flex items-center justify-center border border-gray-700/50 hover:border-gray-500 shadow-md"
                >
                  GPay
                </button>
                <button 
                  onClick={() => handleAppPayment('phonepe')}
                  className="flex-1 bg-white/5 hover:bg-white/10 hover:scale-105 active:scale-95 py-2.5 rounded-lg text-sm font-bold text-white transition flex items-center justify-center border border-gray-700/50 hover:border-gray-500 shadow-md"
                >
                  PhonePe
                </button>
                <button 
                  onClick={() => handleAppPayment('paytm')}
                  className="flex-1 bg-white/5 hover:bg-white/10 hover:scale-105 active:scale-95 py-2.5 rounded-lg text-sm font-bold text-white transition flex items-center justify-center border border-gray-700/50 hover:border-gray-500 shadow-md"
                >
                  Paytm
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

