import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

import DashboardStats from '../components/admin/DashboardStats';
import AddSong from '../components/admin/AddSong';
import ListSongs from '../components/admin/ListSongs';
import AddAlbum from '../components/admin/AddAlbum';
import ListAlbums from '../components/admin/ListAlbums';
import ListUsers from '../components/admin/ListUsers';
import AddPodcast from '../components/admin/AddPodcast';
import ListPodcasts from '../components/admin/ListPodcasts';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');

  useEffect(() => {
    // Check if the role is 'admin' from the unified login
    const isAdminRole = localStorage.getItem('role') === 'admin';
    if (!isAdminRole) {
      navigate('/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardStats onStatClick={setActiveTab} />;
      case 'add-song':
        return <AddSong />;
      case 'list-songs':
        return <ListSongs />;
      case 'add-album':
        return <AddAlbum />;
      case 'list-albums':
        return <ListAlbums />;
      case 'list-users':
        return <ListUsers />;
      case 'add-podcast':
        return <AddPodcast />;
      case 'list-podcasts':
        return <ListPodcasts />;
      default:
        return null;
    }
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard Stats' },
    { id: 'add-song', label: 'Add Song' },
    { id: 'list-songs', label: 'List Songs' },
    { id: 'add-album', label: 'Add Album' },
    { id: 'list-albums', label: 'List Albums' },
    { id: 'list-users', label: 'List Users' },
    { id: 'add-podcast', label: 'Add Podcast' },
    { id: 'list-podcasts', label: 'List Podcasts' },
  ];

  return (
    <div className="min-h-screen bg-black flex font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 border-r border-gray-800 flex flex-col fixed h-full z-10">
        <div 
          className="text-2xl font-black tracking-tighter cursor-pointer p-6 border-b border-gray-800 hover:scale-105 transition-transform"
          onClick={() => navigate('/')}
        >
          <span className="text-white">Moon</span>
          <span className="text-green-500">wave</span>
          <span className="text-xs text-gray-400 block tracking-widest uppercase mt-1">Admin</span>
        </div>
        
        <nav className="flex-1 py-6 flex flex-col gap-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full text-left px-8 py-3 text-sm font-bold transition-colors ${
                activeTab === item.id 
                  ? 'text-green-500 border-r-4 border-green-500 bg-gray-800/50' 
                  : 'text-gray-400 hover:text-white hover:bg-gray-800/20'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-6 border-t border-gray-800">
          <button 
            onClick={handleLogout}
            className="w-full bg-red-500/10 text-red-500 font-bold py-3 rounded-full hover:bg-red-500 hover:text-white transition-colors"
          >
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 min-h-screen bg-gradient-to-b from-gray-900 to-black">
        {renderContent()}
      </main>
    </div>
  );
}
