
import { Link } from 'react-router-dom';
import MoodDetection from './MoodDetection';

const Home = () => {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        {/* Logo/Brand */}
        <div className="mb-8">
          <h1 className="text-6xl font-bold text-white mb-4">
            � <span className="text-green-500">Moonwave</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Discover, stream, and enjoy millions of songs. Your music, your way.
          </p>
        </div>


        {/* Mood Detection Playlist */}
        <div className="mb-16">
          <MoodDetection />
        </div>

        {/* Hero Content */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-12">
          <div className="text-left">
            <h2 className="text-3xl font-bold text-white mb-6">
              Unlimited Music Streaming
            </h2>
            <ul className="text-gray-300 space-y-3 text-lg">
              <li className="flex items-center">
                <span className="text-green-500 mr-3">✓</span>
                Millions of songs at your fingertips
              </li>
              <li className="flex items-center">
                <span className="text-green-500 mr-3">✓</span>
                Create and share playlists
              </li>
              <li className="flex items-center">
                <span className="text-green-500 mr-3">✓</span>
                High-quality audio streaming
              </li>
              <li className="flex items-center">
                <span className="text-green-500 mr-3">✓</span>
                Discover new music daily
              </li>
            </ul>
          </div>

          <div className="bg-gray-900 backdrop-blur-sm rounded-2xl p-8 border border-gray-800">
            <h3 className="text-2xl font-bold text-white mb-6">Get Started</h3>
            <p className="text-gray-300 mb-8">
              Join millions of music lovers. Create your account and start streaming today.
            </p>

            <div className="space-y-4">
              <Link
                to="/register"
                className="block w-full bg-green-500 hover:bg-green-600 text-black font-semibold py-3 px-6 rounded-full transition duration-300 transform hover:scale-105"
              >
                Sign Up Free
              </Link>

              <Link
                to="/login"
                className="block w-full bg-gray-800 hover:bg-gray-700 text-white font-semibold py-3 px-6 rounded-full border border-gray-700 transition duration-300"
              >
                Log In
              </Link>
            </div>

            {/* Admin Login Link removed */}
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="group bg-gray-900 backdrop-blur-sm rounded-xl p-6 border border-gray-800 transition-all duration-500 hover:scale-105 hover:bg-gradient-to-br hover:from-green-500 hover:to-green-600 hover:border-green-400 hover:shadow-2xl hover:shadow-green-500/25 cursor-pointer">
            <div className="text-4xl mb-4 transition-transform duration-500 group-hover:scale-110">🎧</div>
            <h3 className="text-xl font-semibold text-white mb-2 transition-colors duration-500 group-hover:text-white">Ad-Free Listening</h3>
            <p className="text-gray-400 transition-colors duration-500 group-hover:text-gray-100">Enjoy uninterrupted music streaming without commercials.</p>
            <div className="mt-4 opacity-0 transform translate-y-2 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
              <div className="w-full h-1 bg-white/20 rounded-full"></div>
            </div>
          </div>

          <div className="group bg-gray-900 backdrop-blur-sm rounded-xl p-6 border border-gray-800 transition-all duration-500 hover:scale-105 hover:bg-gradient-to-br hover:from-green-500 hover:to-green-600 hover:border-green-400 hover:shadow-2xl hover:shadow-green-500/25 cursor-pointer">
            <div className="text-4xl mb-4 transition-transform duration-500 group-hover:scale-110">📱</div>
            <h3 className="text-xl font-semibold text-white mb-2 transition-colors duration-500 group-hover:text-white">Offline Mode</h3>
            <p className="text-gray-400 transition-colors duration-500 group-hover:text-gray-100">Download your favorite songs and listen anywhere, anytime.</p>
            <div className="mt-4 opacity-0 transform translate-y-2 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
              <div className="w-full h-1 bg-white/20 rounded-full"></div>
            </div>
          </div>

          <div className="group bg-gray-900 backdrop-blur-sm rounded-xl p-6 border border-gray-800 transition-all duration-500 hover:scale-105 hover:bg-gradient-to-br hover:from-green-500 hover:to-green-600 hover:border-green-400 hover:shadow-2xl hover:shadow-green-500/25 cursor-pointer">
            <div className="text-4xl mb-4 transition-transform duration-500 group-hover:scale-110">🎵</div>
            <h3 className="text-xl font-semibold text-white mb-2 transition-colors duration-500 group-hover:text-white">High Quality Audio</h3>
            <p className="text-gray-400 transition-colors duration-500 group-hover:text-gray-100">Experience crystal-clear audio with our premium sound quality.</p>
            <div className="mt-4 opacity-0 transform translate-y-2 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
              <div className="w-full h-1 bg-white/20 rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Ad Free Promo Section */}
        <div className="mb-12">
          <div className="group relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-[#121212] via-[#1c1c1c] to-[#121212] border border-gray-800 p-8 transition duration-500 hover:scale-[1.02] hover:bg-gradient-to-r hover:from-[#191414] hover:via-[#1DB954] hover:to-[#121212] hover:border-green-500">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/20 to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-sm uppercase tracking-[0.4em] text-green-400 mb-3">Premium</p>
                <h2 className="text-4xl md:text-5xl font-bold text-white transition duration-500 group-hover:text-white">
                  Ad Free Music, Everywhere
                </h2>
                <p className="mt-4 text-gray-300 transition duration-500 group-hover:text-gray-100">
                  Stream your favorite songs without interruptions. Smooth playback, immersive visuals, and a premium experience that feels just like Spotify.
                </p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-xl transition duration-500 group-hover:bg-white/10">
                <p className="text-lg font-semibold text-white">No ads. No interruptions.</p>
                <p className="mt-2 text-sm text-gray-300">Hover to unlock the premium feel.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-gray-400 text-sm">
          <p>&copy; 2024 Moonwave. Built with MERN Stack.</p>
        </div>
      </div>
    </div>
  );
};

export default Home;