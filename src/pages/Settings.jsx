import React, { useState, useEffect } from 'react';
import { useData } from '../context/DataContext';

const Settings = () => {
    const { languages = [] } = useData() || {};
    // Basic state for settings
    const [settings, setSettings] = useState({
        audioQuality: 'High',
        dataSaver: false,
        autoplay: true,
        explicitContent: true,
        language: 'English'
    });
    
    const [savedPopup, setSavedPopup] = useState(false);

    // Load from local storage
    useEffect(() => {
        const saved = localStorage.getItem('spotifyCloneSettings');
        if (saved) {
            setSettings(JSON.parse(saved));
        }
    }, []);

    const handleChange = (key, value) => {
        const updated = { ...settings, [key]: value };
        setSettings(updated);
        localStorage.setItem('spotifyCloneSettings', JSON.stringify(updated));
        
        // Show saved indicator temporarily
        setSavedPopup(true);
        setTimeout(() => setSavedPopup(false), 2000);
    };

    return (
        <div className="p-8 pb-24 text-white overflow-y-auto h-full w-full custom-scrollbar relative">
            <h1 className="text-3xl font-bold mb-8">Settings</h1>
            
            {savedPopup && (
                <div className="absolute top-8 right-8 bg-green-500 text-black px-4 py-2 rounded-lg shadow-lg font-bold animate-fade-in-out">
                    Settings Saved
                </div>
            )}
            
            <div className="max-w-3xl space-y-10">
                
                {/* Data Saver */}
                <section>
                    <h2 className="text-xl font-bold mb-4 border-b border-gray-700 pb-2">Data Saver</h2>
                    <div className="flex justify-between items-center bg-[#181818] hover:bg-[#242424] transition p-4 rounded-md shadow-sm">
                        <div className="pr-4">
                            <h3 className="font-semibold text-lg text-white">Audio Quality for Cellular</h3>
                            <p className="text-sm text-gray-400 mt-1">Sets your audio quality to low (equivalent to 24kbit/s) and disables artist canvases.</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer shrink-0">
                            <input type="checkbox" className="sr-only peer" checked={settings.dataSaver} onChange={(e) => handleChange('dataSaver', e.target.checked)} />
                            <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
                        </label>
                    </div>
                </section>

                {/* Audio Quality */}
                <section>
                    <h2 className="text-xl font-bold mb-4 border-b border-gray-700 pb-2">Audio Quality</h2>
                    <div className="flex justify-between items-center bg-[#181818] hover:bg-[#242424] transition p-4 rounded-md shadow-sm">
                        <div className="pr-4">
                            <h3 className="font-semibold text-lg text-white">Streaming Quality</h3>
                            <p className="text-sm text-gray-400 mt-1">Select the streaming quality for Wi-Fi and Cellular.</p>
                        </div>
                        <select 
                            value={settings.audioQuality} 
                            onChange={(e) => handleChange('audioQuality', e.target.value)}
                            className="bg-[#333] text-white outline-none border border-gray-600 rounded px-4 py-2 font-semibold hover:border-white focus:border-green-500 transition cursor-pointer"
                        >
                            <option value="Low">Low</option>
                            <option value="Normal">Normal</option>
                            <option value="High">High</option>
                            <option value="Very High">Very High</option>
                        </select>
                    </div>
                </section>

                {/* Autoplay */}
                <section>
                    <h2 className="text-xl font-bold mb-4 border-b border-gray-700 pb-2">Autoplay</h2>
                    <div className="flex justify-between items-center bg-[#181818] hover:bg-[#242424] transition p-4 rounded-md shadow-sm">
                        <div className="pr-4">
                            <h3 className="font-semibold text-lg text-white">Autoplay similar content</h3>
                            <p className="text-sm text-gray-400 mt-1">Enjoy non-stop listening. We'll play similar songs when your music ends.</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer shrink-0">
                            <input type="checkbox" className="sr-only peer" checked={settings.autoplay} onChange={(e) => handleChange('autoplay', e.target.checked)} />
                            <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
                        </label>
                    </div>
                </section>

                {/* Explicit Content */}
                <section>
                    <h2 className="text-xl font-bold mb-4 border-b border-gray-700 pb-2">Explicit Content</h2>
                    <div className="flex justify-between items-center bg-[#181818] hover:bg-[#242424] transition p-4 rounded-md shadow-sm">
                        <div className="pr-4">
                            <h3 className="font-semibold text-lg text-white">Allow explicit content</h3>
                            <p className="text-sm text-gray-400 mt-1">Turn on to play explicit content. Requires app restart to fully take effect.</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer shrink-0">
                            <input type="checkbox" className="sr-only peer" checked={settings.explicitContent} onChange={(e) => handleChange('explicitContent', e.target.checked)} />
                            <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
                        </label>
                    </div>
                </section>

                {/* Display */}
                <section>
                    <h2 className="text-xl font-bold mb-4 border-b border-gray-700 pb-2">Display</h2>
                    <div className="flex justify-between items-center bg-[#181818] hover:bg-[#242424] transition p-4 rounded-md shadow-sm">
                        <div className="pr-4">
                            <h3 className="font-semibold text-lg text-white">Language</h3>
                            <p className="text-sm text-gray-400 mt-1">Choose your preferred language for the application interface.</p>
                        </div>
                                                {languages.length > 0 ? (
                                                    <select
                                                        value={settings.language}
                                                        onChange={(e) => handleChange('language', e.target.value)}
                                                        className="bg-[#333] text-white outline-none border border-gray-600 rounded px-4 py-2 font-semibold hover:border-white focus:border-green-500 transition cursor-pointer"
                                                    >
                                                        {languages.map(lang => (
                                                            <option key={lang} value={lang}>{lang}</option>
                                                        ))}
                                                    </select>
                                                ) : (
                                                    <select disabled className="bg-[#333] text-white outline-none border border-gray-600 rounded px-4 py-2 font-semibold">
                                                        <option>No languages found</option>
                                                    </select>
                                                )}
                    </div>
                </section>

            </div>
            
            <div className="mt-16 border-t border-gray-800 pt-8 text-sm text-gray-500 flex flex-col items-center">
                <p>Spotify Clone v1.0.0 (Premium Testing)</p>
                <div className="flex gap-4 mt-2">
                    <a className="hover:underline cursor-pointer">Terms of Service</a>
                    <a className="hover:underline cursor-pointer">Privacy Policy</a>
                    <a className="hover:underline cursor-pointer">Third-Party Licenses</a>
                </div>
            </div>
            
        </div>
    );
};

export default Settings;
