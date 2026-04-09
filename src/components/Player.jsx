import { useState } from 'react';
import { usePlayer } from '../context/PlayerContext';
import FocusTimer from './FocusTimer';

function Player() {
  const {
    currentSong,
    isPlaying,
    progress,
    duration,
    volume,
    isShuffled,
    repeatMode,
    // playSong, // Not used in this component
    pauseSong,
    resumeSong,
    nextSong,
    prevSong,
    seekTo,
    setVolume,
    toggleShuffle,
    toggleRepeat
  } = usePlayer();

  const [showFocusTimer, setShowFocusTimer] = useState(false);

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const handleSeek = (e) => {
    const rect = e.target.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    seekTo(percent * duration);
  };

  const handleVolumeChange = (e) => {
    setVolume(parseFloat(e.target.value));
  };

  if (!currentSong) {
    return (
      <div className="h-[10%] bg-black flex items-center justify-center text-gray-400">
        Select a song to start playing
      </div>
    );
  }

  return (
    <div className="h-[10%] bg-black flex justify-between items-center text-white px-4">
      {/* Current Song Info */}
      <div className="hidden lg:flex items-center gap-4">
        <img className="w-12 rounded" src={currentSong.image} alt="song img" />
        <div>
          <p className="font-medium">{currentSong.name}</p>
          <p className="text-gray-400 text-sm">{currentSong.artist}</p>
        </div>
      </div>

      {/* Player Controls */}
      <div className="flex flex-col items-center gap-1 m-auto w-full max-w-md">
        
        {/* Progress Bar (Moved above controls) */}
        <div className="flex items-center gap-5 w-full">
          <span className="text-xs text-gray-400 w-10 text-right font-mono">
            {formatTime(progress)}
          </span>

          <div
            className="flex-1 bg-gray-600 rounded-full h-1 cursor-pointer group"
            onClick={handleSeek}
          >
            <div
              className="bg-white group-hover:bg-green-500 h-1 rounded-full relative"
              style={{ width: `${duration ? (progress / duration) * 100 : 0}%` }}
            >
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 shadow-md"></div>
            </div>
          </div>

          <span className="text-xs text-gray-400 w-10 font-mono">
            {formatTime(duration)}
          </span>
        </div>

        {/* Buttons (Moved below progress bar) */}
        <div className="flex gap-6 items-center mt-2">
          <button
            onClick={toggleShuffle}
            className={`w-5 h-5 flex items-center justify-center ${isShuffled ? 'text-green-500' : 'text-gray-400 hover:text-white'}`}
          >
            <svg viewBox="0 0 16 16" fill="currentColor" height="16" width="16"><path d="M13.151.922a.75.75 0 1 0-1.06 1.06L13.109 3H11.16a3.75 3.75 0 0 0-2.873 1.34l-6.173 7.356A2.25 2.25 0 0 1 .39 12.5H0V14h.391a3.75 3.75 0 0 0 2.873-1.34l6.173-7.356a2.25 2.25 0 0 1 1.724-.804h1.947l-1.017 1.018a.75.75 0 0 0 1.06 1.06L15.98 3.75 13.15.922zM.391 3.5H0V2h.391c1.109 0 2.16.49 2.873 1.34L4.89 5.277l-.979 1.167-1.796-2.14A2.25 2.25 0 0 0 .39 3.5z"/><path d="m7.5 10.723.98-1.167 1.795 2.14A2.25 2.25 0 0 0 11.157 12.5h1.954l-1.019-1.018a.75.75 0 1 1 1.06-1.06l2.829 2.828-2.829 2.828a.75.75 0 1 1-1.06-1.06L13.109 14h-1.953a3.75 3.75 0 0 1-2.874-1.34l-5.618-6.696A2.25 2.25 0 0 0 .39 5.5H0V4h.391a3.75 3.75 0 0 1 2.873 1.34l5.618 6.696a2.25 2.25 0 0 0 1.725.804h1.954l-1.019 1.018a.75.75 0 1 0 1.06 1.06l2.829-2.828-2.829-2.828a.75.75 0 1 0-1.06 1.06L13.109 11h-1.953a2.25 2.25 0 0 1-1.724-.804l-1.932-2.303z"/></svg>
          </button>

          <button
            onClick={prevSong}
            className="text-gray-400 hover:text-white"
          >
            <svg viewBox="0 0 16 16" fill="currentColor" height="16" width="16"><path d="M3.3 1a.7.7 0 0 1 .7.7v5.15l9.95-5.744a.7.7 0 0 1 1.05.606v12.575a.7.7 0 0 1-1.05.607L4 9.149V14.3a.7.7 0 0 1-.7.7H1.7a.7.7 0 0 1-.7-.7V1.7a.7.7 0 0 1 .7-.7h1.6z"/></svg>
          </button>

          {!isPlaying ? (
            <button
              onClick={resumeSong}
              className="w-10 h-10 bg-white text-black rounded-full flex items-center justify-center hover:scale-105"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" height="24" width="24"><path d="m7.05 3.606 13.49 7.788a.7.7 0 0 1 0 1.212L7.05 20.394A.7.7 0 0 1 6 19.788V4.212a.7.7 0 0 1 1.05-.606z"/></svg>
            </button>
          ) : (
            <button
              onClick={pauseSong}
              className="w-10 h-10 bg-white text-black rounded-full flex items-center justify-center hover:scale-105"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" height="24" width="24"><path d="M5.7 3a.7.7 0 0 0-.7.7v16.6a.7.7 0 0 0 .7.7h2.6a.7.7 0 0 0 .7-.7V3.7a.7.7 0 0 0-.7-.7H5.7zm10 0a.7.7 0 0 0-.7.7v16.6a.7.7 0 0 0 .7.7h2.6a.7.7 0 0 0 .7-.7V3.7a.7.7 0 0 0-.7-.7h-2.6z"/></svg>
            </button>
          )}

          <button
            onClick={nextSong}
            className="text-gray-400 hover:text-white"
          >
            <svg viewBox="0 0 16 16" fill="currentColor" height="16" width="16"><path d="M12.7 1a.7.7 0 0 0-.7.7v5.15L2.05 1.107A.7.7 0 0 0 1 1.712v12.575a.7.7 0 0 0 1.05.607L12 9.149V14.3a.7.7 0 0 0 .7.7h1.6a.7.7 0 0 0 .7-.7V1.7a.7.7 0 0 0-.7-.7h-1.6z"/></svg>
          </button>

          <button
            onClick={toggleRepeat}
            className={`w-5 h-5 flex items-center justify-center ${repeatMode !== 'none' ? 'text-green-500' : 'text-gray-400 hover:text-white'}`}
          >
            <svg viewBox="0 0 16 16" fill="currentColor" height="16" width="16"><path d="M0 4.75A3.75 3.75 0 0 1 3.75 1h8.5A3.75 3.75 0 0 1 16 4.75v5a3.75 3.75 0 0 1-3.75 3.75H9.81l1.018 1.018a.75.75 0 1 1-1.06 1.06L6.939 12.75l2.829-2.828a.75.75 0 1 1 1.06 1.06L9.811 12h2.439a2.25 2.25 0 0 0 2.25-2.25v-5a2.25 2.25 0 0 0-2.25-2.25h-8.5A2.25 2.25 0 0 0 1.5 4.75v5A2.25 2.25 0 0 0 3.75 12H5v1.5H3.75A3.75 3.75 0 0 1 0 9.75v-5z"/></svg>
          </button>
        </div>
      </div>

      {/* Volume & Extras Control */}
      <div className="hidden lg:flex items-center gap-4 relative">
        <button 
          onClick={() => setShowFocusTimer(!showFocusTimer)}
          className={`hover:text-white hover:scale-110 transition px-2 py-1 rounded text-sm font-bold tracking-wide ${showFocusTimer ? 'bg-blue-900/40 text-blue-400' : 'text-gray-400 border border-gray-700'}`}
          title="Pomodoro Focus Timer"
        >
          ⏱️ Focus
        </button>
        <div className="flex items-center gap-2">
          <span className="text-gray-400">🔊</span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={handleVolumeChange}
            className="w-20 h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer"
          />
        </div>
      </div>

      {showFocusTimer && <FocusTimer onClose={() => setShowFocusTimer(false)} />}
    </div>
  );
}

export default Player;