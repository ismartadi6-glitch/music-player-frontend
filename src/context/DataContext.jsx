// ...existing code...
// Move languages definition inside DataProvider
import { createContext, useContext, useEffect, useState } from 'react';
import axios from 'axios';
import PropTypes from 'prop-types';

const DataContext = createContext();

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

export const DataProvider = ({ children }) => {
  const [songsData, setSongsData] = useState([]);
  const [albumsData, setAlbumsData] = useState([]);
  const [playlistsData, setPlaylistsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Dynamic languages list from songsData (without 'English')
  const languages = Array.from(new Set(songsData.map(song => song.language).filter(l => l && l !== 'English'))).sort();

  // User profile state
  const [userProfile, setUserProfile] = useState(null);

  // Fetch user profile from API (example endpoint)
  const fetchUserProfile = async () => {
    try {
      setLoading(true);
      setError(null);
      const token = localStorage.getItem('token');
      const res = await axios.get('/api/auth/profile', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUserProfile(res.data.user || null);
    } catch (err) {
      setError(err.message);
      setUserProfile(null);
    } finally {
      setLoading(false);
    }
  };

  // Update user profile (example endpoint)
  const updateUserProfile = async (profileData) => {
    try {
      setLoading(true);
      setError(null);
      const token = localStorage.getItem('token');
      const res = await axios.put('/api/auth/profile', profileData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUserProfile(res.data.user || profileData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSongsAndAlbums();
  }, []);

  const fetchSongsAndAlbums = async () => {
    try {
      setLoading(true);
      setError(null);

      const [songsRes, albumsRes] = await Promise.all([
        axios.get('/api/song/list'),
        axios.get('/api/album/list')
      ]);

      setSongsData(songsRes.data.songs || []);
      setAlbumsData(albumsRes.data.albums || []);
    } catch (err) {
      console.error('Failed to fetch songs and albums:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchPlaylists = async () => {
    try {
      setError(null);
      const token = localStorage.getItem('token');
      if (!token) return;
      
      const res = await axios.get('/api/playlist/user', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setPlaylistsData(res.data.playlists || []);
    } catch (err) {
      console.error('Failed to fetch playlists:', err);
      setError(err.message);
    }
  };

  const createPlaylist = async (name, description = '') => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.post('/api/playlist/create', { name, description }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.data.success) {
        setPlaylistsData(prev => [...prev, res.data.playlist]);
        return { success: true, playlist: res.data.playlist };
      }
      return { success: false, message: res.data.message };
    } catch (err) {
      console.error('Failed to create playlist:', err);
      return { success: false, message: err.response?.data?.message || 'Failed to create playlist' };
    }
  };

  const deletePlaylist = async (id) => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.delete(`/api/playlist/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.data.success) {
        setPlaylistsData(prev => prev.filter(p => p._id !== id));
        return { success: true };
      }
      return { success: false, message: res.data.message };
    } catch (err) {
      console.error('Failed to delete playlist:', err);
      return { success: false, message: err.response?.data?.message || 'Failed to delete playlist' };
    }
  };

  useEffect(() => {
    fetchSongsAndAlbums();
    fetchPlaylists();
  }, []);

  const addSong = (newSong) => {
    setSongsData(prev => [newSong, ...prev]);
  };

  const removeSong = (songId) => {
    setSongsData(prev => prev.filter(song => song._id !== songId));
  };

  const updateSong = (songId, updatedData) => {
    setSongsData(prev =>
      prev.map(song => song._id === songId ? { ...song, ...updatedData } : song)
    );
  };

  const addAlbum = (newAlbum) => {
    setAlbumsData(prev => [newAlbum, ...prev]);
  };

  const removeAlbum = (albumId) => {
    setAlbumsData(prev => prev.filter(album => album._id !== albumId));
  };

  const value = {
    songsData,
    albumsData,
    loading,
    error,
    fetchSongsAndAlbums,
    addSong,
    removeSong,
    updateSong,
    addAlbum,
    removeAlbum,
    // Playlists
    playlistsData,
    fetchPlaylists,
    createPlaylist,
    deletePlaylist,
    // User profile context
    userProfile,
    setUserProfile,
    fetchUserProfile,
    updateUserProfile,
    // Languages
    languages
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
};

DataProvider.propTypes = {
  children: PropTypes.node.isRequired
};

export default DataProvider;
