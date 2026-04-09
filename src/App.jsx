import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { PlayerProvider } from './context/PlayerContext';
import { ThemeProvider } from './context/ThemeContext';
import DataProvider from './context/DataContext';
import Home from './pages/Home';
import Premium from './pages/Premium';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';
import Dashboard from './components/Dashboard';
import UserDashboard from './components/UserDashboard';
import Player from './components/Player';
import Sidebar from './components/Sidebar';
import Search from './pages/Search';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import MusicPage from './pages/MusicPage';
import DisplayPlaylist from './components/DisplayPlaylist';
// ...existing code...

const AppContent = () => {
  const { isAuthenticated, loading, user } = useAuth();

  if (loading) {
    return (
      <div className="h-screen bg-black flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <Routes>
      {/* Public routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/admin-dashboard" element={<AdminDashboard />} />
      <Route path="/premium" element={<Premium />} />
      <Route path="/" element={<Home />} />

      {/* Protected user routes */}
      {isAuthenticated && user?.role === 'user' && (
        <Route element={
          <div className='h-screen flex flex-col bg-black text-white font-sans overflow-hidden'>
            <div className="flex-1 flex overflow-hidden">
              <Sidebar />
              <Outlet />
            </div>
            <Player />
          </div>
        }>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/search" element={<Search />} />
          <Route path="/music" element={<MusicPage />} />
          <Route path="/playlist/:id" element={<DisplayPlaylist />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/player" element={<Navigate to="/dashboard" />} />
          <Route path="/" element={<Navigate to="/dashboard" />} />
          <Route path="*" element={<Navigate to="/dashboard" />} />
        </Route>
      )}

      {/* Admin routes removed */}

      {/* Redirect unauthenticated users */}
      {!isAuthenticated && (
        <>
          <Route path="*" element={<Navigate to="/login" />} />
        </>
      )}
    </Routes>
  );
};

const App = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <DataProvider>
          <PlayerProvider>
            <AppContent />
          </PlayerProvider>
        </DataProvider>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;