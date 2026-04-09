/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useRef, useState, useCallback } from 'react';
import PropTypes from 'prop-types';

const PlayerContext = createContext();

export const usePlayer = () => {
  const context = useContext(PlayerContext);
  if (!context) {
    throw new Error('usePlayer must be used within a PlayerProvider');
  }
  return context;
};

export const PlayerProvider = ({ children }) => {
  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [queue, setQueue] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [volume, setVolume] = useState(0.5);
  const [isShuffled, setIsShuffled] = useState(false);
  const [repeatMode, setRepeatMode] = useState('none'); // 'none', 'one', 'all'
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);

  const audioRef = useRef(new Audio());

  const playSong = useCallback((song, songQueue = []) => {
    setCurrentSong(song);

    if (songQueue.length > 0) {
      const index = songQueue.findIndex((s) => s._id === song._id);
      setQueue(songQueue);
      setCurrentIndex(index >= 0 ? index : 0);
    } else {
      setQueue([song]);
      setCurrentIndex(0);
    }

    setIsPlaying(true);
    audioRef.current.play().catch(() => {});
  }, []);

  const pauseSong = useCallback(() => {
    setIsPlaying(false);
    audioRef.current.pause();
  }, []);

  const resumeSong = useCallback(() => {
    setIsPlaying(true);
    audioRef.current.play().catch(() => {});
  }, []);

  const nextSong = useCallback(() => {
    if (queue.length === 0) return;

    let nextIndex;
    if (isShuffled) {
      nextIndex = Math.floor(Math.random() * queue.length);
    } else {
      nextIndex = (currentIndex + 1) % queue.length;
    }

    setCurrentIndex(nextIndex);
    playSong(queue[nextIndex], queue);
  }, [currentIndex, isShuffled, queue, playSong]);

  const prevSong = useCallback(() => {
    if (queue.length === 0) return;

    let prevIndex;
    if (isShuffled) {
      prevIndex = Math.floor(Math.random() * queue.length);
    } else {
      prevIndex = currentIndex === 0 ? queue.length - 1 : currentIndex - 1;
    }

    setCurrentIndex(prevIndex);
    playSong(queue[prevIndex], queue);
  }, [currentIndex, isShuffled, queue, playSong]);

  const seekTo = (time) => {
    audioRef.current.currentTime = time;
    setProgress(time);
  };

  useEffect(() => {
    const audio = audioRef.current;

    const handleLoadedMetadata = () => {
      setDuration(audio.duration);
    };

    const handleTimeUpdate = () => {
      setProgress(audio.currentTime);
    };

    const handleEnded = () => {
      if (repeatMode === 'one') {
        audio.currentTime = 0;
        audio.play();
      } else {
        nextSong();
      }
    };

    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [repeatMode, nextSong]);

  useEffect(() => {
    if (currentSong?.file && audioRef.current.src !== currentSong.file) {
      audioRef.current.src = currentSong.file;
      audioRef.current.load();
    }
  }, [currentSong]);

  useEffect(() => {
    if (isPlaying) {
      audioRef.current.play().catch((e) => console.log('Audio play blocked:', e));
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying, currentSong]);
  useEffect(() => {
    audioRef.current.volume = volume;
  }, [volume]);

  const toggleShuffle = () => {
    setIsShuffled(!isShuffled);
  };

  const toggleRepeat = () => {
    const modes = ['none', 'all', 'one'];
    const currentModeIndex = modes.indexOf(repeatMode);
    const nextMode = modes[(currentModeIndex + 1) % modes.length];
    setRepeatMode(nextMode);
  };

  const addToQueue = (song) => {
    setQueue(prev => [...prev, song]);
  };

  const removeFromQueue = (index) => {
    setQueue(prev => prev.filter((_, i) => i !== index));
  };

  const clearQueue = () => {
    setQueue([]);
    setCurrentIndex(0);
  };

  const value = {
    currentSong,
    isPlaying,
    queue,
    currentIndex,
    volume,
    isShuffled,
    repeatMode,
    progress,
    duration,
    playSong,
    pauseSong,
    resumeSong,
    nextSong,
    prevSong,
    seekTo,
    setVolume,
    toggleShuffle,
    toggleRepeat,
    addToQueue,
    removeFromQueue,
    clearQueue,
    audioRef,
    // Legacy aliases for backward compatibility
    playWithId: (songId) => {
      // Placeholder - components will need to fetch the song and use playSong
      console.warn('playWithId should not be used directly. Use playSong with fetched song data instead.');
    },
    track: currentSong,
    play: resumeSong,
    pause: pauseSong,
    playStatus: isPlaying
  };

  return (
    <PlayerContext.Provider value={value}>
      {children}
    </PlayerContext.Provider>
  );
};

PlayerProvider.propTypes = {
  children: PropTypes.node.isRequired
};

export default PlayerProvider;