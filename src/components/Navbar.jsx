import { Link, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';

export default function Navbar() {
    const [user, setUser] = useState(null);
    const [isAdmin, setIsAdmin] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        const admin = localStorage.getItem('admin') === 'true';
        if (storedUser) {
            setUser(JSON.parse(storedUser));
            setIsAdmin(admin);
        } else {
            setUser(null);
            setIsAdmin(false);
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        localStorage.removeItem('admin');
        setUser(null);
        setIsAdmin(false);
        navigate('/');
    };

    return (
        <nav className="w-full flex justify-between items-center px-8 py-4 bg-gray-900 border-b border-gray-800">
            <Link to="/" className="text-2xl font-bold text-green-400">Moonwave</Link>
            <div className="flex items-center space-x-4">
                {/* Premium Button */}
                <button
                    onClick={() => navigate('/premium')}
                    className="text-white font-semibold hover:underline focus:outline-none"
                >
                    Premium
                </button>
                <span className="text-gray-600 mx-2">|</span>
                {/* Go to App Button */}
                <button
                    onClick={() => navigate('/')}
                    className="text-white font-semibold hover:underline focus:outline-none"
                >
                    Go to App
                </button>
                {/* User Avatar */}
                <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-black font-bold ml-4">
                    {user && user.name ? user.name.charAt(0).toUpperCase() : 'M'}
                </div>
                {/* Existing Auth Buttons */}
                {isAdmin && (
                    <Link to="/admin-dashboard" className="text-green-400 hover:underline">Admin Dashboard</Link>
                )}
                {user && !isAdmin && (
                    <Link to="/" className="text-white hover:underline">Home</Link>
                )}
                {!user && !isAdmin && (
                    <>
                        <Link to="/login" className="text-white hover:underline">Login</Link>
                        <Link to="/register" className="text-green-400 hover:underline">Signup</Link>
                    </>
                )}
                {(user || isAdmin) && (
                    <button onClick={handleLogout} className="text-red-400 hover:underline">Logout</button>
                )}
            </div>
        </nav>
    );
}