import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { usePlayer } from '../context/PlayerContext';

const PlayButtonSolid = () => (
  <svg role="img" height="24" width="24" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
    <path d="m7.05 3.606 13.49 7.788a.7.7 0 0 1 0 1.212L7.05 20.394A.7.7 0 0 1 6 19.788V4.212a.7.7 0 0 1 1.05-.606z"></path>
  </svg>
);




const MusicPage = () => {
  const { songsData } = useData();
  const { playSong, currentSong, isPlaying } = usePlayer();


  // Example categories, adjust as needed
  const categories = [
    { label: 'All', value: 'all' },
    { label: 'Love', value: 'love' },
    { label: 'Romantic', value: 'romantic' },
    { label: 'Entertainment', value: 'entertainment' },
  ];
  const [activeCategory, setActiveCategory] = useState('all');

  // Filter logic: assumes each song has a 'category' field (adjust if needed)
  const filteredSongs = songsData.filter(song => {
    const isNow = song.year && song.year >= 2020;
    if (!isNow) return false;
    if (activeCategory === 'all') return true;
    return song.category && song.category.toLowerCase() === activeCategory;
  });

  const SongList = ({ songs }) => (
    <div className="space-y-2">
      {songs.map((song, index) => (
        <div
          key={song._id}
          className="bg-gray-800 hover:bg-gray-700 p-4 rounded-lg flex items-center justify-between group cursor-pointer transition"
          onClick={() => playSong(song, songs)}
        >
          <div className="flex items-center flex-1">
            <span className="text-gray-500 mr-4 w-8">{index + 1}</span>
            <img
              src={song.image}
              alt={song.name}
              className="w-12 h-12 rounded object-cover mr-4"
            />
            <div className="flex-1">
              <h3 className="font-semibold text-white">{song.name}</h3>
              <p className="text-gray-400 text-sm">{song.artist} • {song.album} • {song.language || 'Unknown'}</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-gray-400 text-sm">{song.duration}</div>
            {/* Add favorite button or other actions here if needed */}
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="flex-1 overflow-y-auto bg-[#121212] ml-2 mt-2 rounded-xl mb-2 relative custom-scrollbar px-6 pb-24 pt-4">
      {/* Filter Buttons */}
      <div className="flex space-x-2 mb-6">
        {categories.map(cat => (
          <button
            key={cat.value}
            className={`px-4 py-2 rounded-full font-semibold transition text-sm ${activeCategory === cat.value ? 'bg-green-500 text-black' : 'bg-gray-800 text-white hover:bg-gray-700'}`}
            onClick={() => setActiveCategory(cat.value)}
          >
            {cat.label}
          </button>
        ))}
      </div>
      <h3 className="text-white text-xl font-semibold mb-4">Now Release</h3>
      <SongList songs={filteredSongs} />
    </div>
  );
};

export default MusicPage;
