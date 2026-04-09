import { useState } from 'react';
import PropTypes from 'prop-types';

const PlaylistItem = ({ playlist, onPlay }) => {
  const [showSongs, setShowSongs] = useState(false);

  return (
    <div className="bg-gray-800 p-4 rounded-lg hover:bg-gray-700 transition-colors">
      <div className="flex items-center space-x-4 mb-3">
        <div className="w-16 h-16 bg-gray-600 rounded flex items-center justify-center">
          <svg className="w-8 h-8 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
            <path d="M18 3a1 1 0 00-1.196-.98l-10 2A1 1 0 006 5v9.114A4.369 4.369 0 005 14c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2V7.82l8-1.6v5.894A4.37 4.37 0 0015 12c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2V3z" />
          </svg>
        </div>
        <div>
          <h3 className="text-white font-semibold text-lg">{playlist.name}</h3>
          <p className="text-gray-400 text-sm">{playlist.songs.length} songs</p>
        </div>
      </div>

      <button
        onClick={() => setShowSongs(!showSongs)}
        className="text-green-500 hover:text-green-400 text-sm mb-3"
      >
        {showSongs ? 'Hide songs' : 'Show songs'}
      </button>

      {showSongs && (
        <div className="space-y-2">
          {playlist.songs.map((song, index) => (
            <div
              key={song._id}
              className="flex items-center justify-between p-2 bg-gray-700 rounded hover:bg-gray-600 cursor-pointer"
              onClick={() => onPlay(song)}
            >
              <div className="flex items-center space-x-3">
                <span className="text-gray-400 text-sm w-6">{index + 1}</span>
                <img src={song.image} alt={song.name} className="w-10 h-10 rounded" />
                <div>
                  <p className="text-white text-sm font-medium">{song.name}</p>
                  <p className="text-gray-400 text-xs">{song.artist}</p>
                </div>
              </div>
              <span className="text-gray-400 text-xs">{song.duration}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

PlaylistItem.propTypes = {
  playlist: PropTypes.shape({
    name: PropTypes.string.isRequired,
    songs: PropTypes.arrayOf(
      PropTypes.shape({
        _id: PropTypes.string.isRequired,
        name: PropTypes.string.isRequired,
        artist: PropTypes.string.isRequired,
        image: PropTypes.string.isRequired,
        duration: PropTypes.string.isRequired
      })
    ).isRequired
  }).isRequired,
  onPlay: PropTypes.func.isRequired
};

export default PlaylistItem;