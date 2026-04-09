import { useState } from 'react';
import TopNav from '../components/TopNav';
import { useAuth } from '../context/AuthContext';

const Profile = () => {
  const [headerAlpha, setHeaderAlpha] = useState(0);
  const { user } = useAuth();

  const handleScroll = (e) => {
    const scrollY = e.target.scrollTop;
    const alpha = Math.min(scrollY / 150, 1);
    setHeaderAlpha(alpha);
  };

  return (
    <div 
      className="flex-1 overflow-y-auto bg-[#121212] ml-2 mt-2 rounded-xl mb-2 relative custom-scrollbar transition-all"
      onScroll={handleScroll}
    >
      <TopNav headerAlpha={headerAlpha} />
      
      {/* Profile Header Gradient */}
      <div className="px-6 sm:px-8 pt-10 pb-8 flex flex-col sm:flex-row items-start sm:items-end gap-6 bg-gradient-to-b from-[#535353] to-[#121212] -mt-[72px] pt-[120px]">
        <div className="w-40 h-40 sm:w-56 sm:h-56 rounded-full shadow-2xl flex items-center justify-center text-6xl sm:text-8xl font-bold bg-gradient-to-br from-green-400 to-green-600 text-black border-4 border-black/10 overflow-hidden">
          {user?.profilePicture ? (
            <img
              src={user.profilePicture}
              alt="Profile"
              className="w-full h-full object-cover rounded-full"
            />
          ) : (
            user?.name?.charAt(0).toUpperCase() || 'U'
          )}
        </div>
        <div className="flex flex-col gap-2 z-10 w-full">
          <p className="text-sm font-bold uppercase text-white tracking-widest">Profile</p>
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-black text-white tracking-tighter mb-2 truncate max-w-full">
            {user?.name || 'User'}
          </h1>
          <p className="text-gray-300 text-sm font-medium">
            {user?.email}
          </p>
          <p className="text-gray-300 text-sm mt-2 flex items-center gap-2">
            <span className="text-white font-bold hover:underline cursor-pointer">10 Public Playlists</span>
             • 
            <span className="text-white font-bold hover:underline cursor-pointer">54 Followers</span>
             • 
            <span className="text-white font-bold hover:underline cursor-pointer">120 Following</span>
          </p>
        </div>
      </div>

      {/* Main content below header */}
      <div className="px-6 md:px-8 py-6 relative">
         {/* Background gradient fade */}
         <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-black/20 to-transparent pointer-events-none"></div>
         
         {/* Action buttons */}
         <div className="flex items-center gap-6 mb-8 relative z-10">
           <button className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center text-black hover:scale-105 hover:bg-green-400 transition shadow-lg">
             <svg role="img" height="24" width="24" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
               <path d="m7.05 3.606 13.49 7.788a.7.7 0 0 1 0 1.212L7.05 20.394A.7.7 0 0 1 6 19.788V4.212a.7.7 0 0 1 1.05-.606z"></path>
             </svg>
           </button>
           <button className="text-gray-400 hover:text-white transition">
             <svg role="img" height="32" width="32" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
               <path d="M4.5 13.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zm15 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zm-7.5 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z"></path>
             </svg>
           </button>
         </div>

         <div className="mb-8">
             <h2 className="text-white text-2xl font-bold mb-6 hover:underline cursor-pointer w-fit">Top tracks this month</h2>
             <div className="flex flex-col gap-2">
                <div className="text-gray-400 text-sm bg-white/5 rounded-lg p-6 text-center">
                    Listen to more music to see your top tracks here.
                </div>
             </div>
         </div>
         
         <div className="mb-8">
             <h2 className="text-white text-2xl font-bold mb-6 hover:underline cursor-pointer w-fit">Public Playlists</h2>
             <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="bg-[#181818] p-4 rounded-md hover:bg-[#282828] transition duration-300 cursor-pointer group relative flex flex-col">
                        <div className="relative mb-4 pb-[100%] w-full rounded-md overflow-hidden bg-[#333] shadow-lg flex items-center justify-center">
                            <svg role="img" height="48" width="48" aria-hidden="true" viewBox="0 0 24 24" fill="#666"><path d="M6 3h15v15.167a3.5 3.5 0 1 1-3.5-3.5H19V5H8v13.167a3.5 3.5 0 1 1-3.5-3.5H6V3zm0 13.667H4.5a1.5 1.5 0 1 0 1.5 1.5v-1.5zm13 0h-1.5a1.5 1.5 0 1 0 1.5 1.5v-1.5z"></path></svg>
                        </div>
                        <h3 className="font-bold text-white text-base truncate mb-1">My Playlist #{i}</h3>
                        <p className="text-sm text-gray-400 truncate line-clamp-2">By {user?.name}</p>
                    </div>
                ))}
             </div>
         </div>
      </div>
    </div>
  );
};

export default Profile;
