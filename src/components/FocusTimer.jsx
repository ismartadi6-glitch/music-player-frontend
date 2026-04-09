import React, { useState, useEffect } from 'react';
import { usePlayer } from '../context/PlayerContext';

const FocusTimer = ({ onClose }) => {
    // Default lengths: 25 minutes (1500s) for Focus, 5 minutes (300s) for Break
    const [timeLeft, setTimeLeft] = useState(1500); 
    const [isRunning, setIsRunning] = useState(false);
    const [mode, setMode] = useState('Focus'); 
    const [pauseMusicOnStop, setPauseMusicOnStop] = useState(true);
    
    // Using pauseSong from the custom hook to stop the music automatically
    const { pauseSong } = usePlayer();

    useEffect(() => {
        let timer;
        if (isRunning && timeLeft > 0) {
            timer = setInterval(() => {
                setTimeLeft(prev => prev - 1);
            }, 1000);
        } else if (timeLeft === 0 && isRunning) {
            // Timer ended!
            setIsRunning(false);
            if (pauseMusicOnStop) {
                pauseSong();
            }
            // Play a gentle notification sound natively
            try {
                const alarm = new Audio('https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3');
                alarm.volume = 0.5;
                alarm.play();
            } catch (e) {
                console.error("Could not play alarm sound", e);
            }
        }
        
        return () => clearInterval(timer);
    }, [isRunning, timeLeft, pauseMusicOnStop, pauseSong, mode]);

    const formatTime = (seconds) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };

    const toggleTimer = () => setIsRunning(!isRunning);
    const resetTimer = () => {
        setIsRunning(false);
        setTimeLeft(mode === 'Focus' ? 1500 : 300);
    };
    
    const switchMode = (newMode) => {
        setIsRunning(false);
        setMode(newMode);
        setTimeLeft(newMode === 'Focus' ? 1500 : 300);
    };

    return (
        <div className="absolute bottom-[100%] right-4 mb-4 w-72 bg-[#121212] border border-[#282828] rounded-xl shadow-[0_0_30px_rgba(0,0,0,0.8)] p-5 z-[200] text-white animate-fade-in-out">
            {/* Header */}
            <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold tracking-wider text-xl flex items-center gap-2">
                    ⏱️ Pomodoro
                </h3>
                <button onClick={onClose} className="text-gray-400 hover:text-white hover:bg-white/10 w-6 h-6 rounded-full flex items-center justify-center transition">✕</button>
            </div>
            
            {/* Mode Switcher Tabs */}
            <div className="flex gap-2 bg-[#282828] p-1 rounded-lg mb-6">
                <button 
                    onClick={() => switchMode('Focus')} 
                    className={`flex-1 py-1.5 text-sm font-semibold rounded-md transition ${mode === 'Focus' ? 'bg-[#3e3e3e] shadow-sm' : 'text-gray-400 hover:text-white'}`}
                >
                    Focus
                </button>
                <button 
                    onClick={() => switchMode('Break')} 
                    className={`flex-1 py-1.5 text-sm font-semibold rounded-md transition ${mode === 'Break' ? 'bg-[#3e3e3e] shadow-sm' : 'text-gray-400 hover:text-white'}`}
                >
                    Break
                </button>
            </div>
            
            {/* Timer Display */}
            <div className="text-center mb-6 bg-black/40 rounded-xl py-6 border border-white/5">
                <div className={`text-6xl font-black tracking-tighter mb-4 font-mono transition duration-500 ${mode === 'Focus' ? 'text-green-500' : 'text-blue-400'}`}>
                    {formatTime(timeLeft)}
                </div>
                <div className="flex justify-center items-center gap-3">
                    <button 
                        onClick={toggleTimer}
                        className="bg-white text-black px-8 py-2.5 rounded-full font-bold hover:scale-105 transition"
                    >
                        {isRunning ? 'PAUSE' : 'START'}
                    </button>
                    <button 
                        onClick={resetTimer}
                        title="Reset Timer"
                        className="bg-transparent border border-gray-600 text-gray-300 px-4 py-2.5 rounded-full font-bold hover:bg-white/10 hover:text-white transition flex border-solid"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
                    </button>
                </div>
            </div>
            
            {/* Settings Footer */}
            <div className="border-t border-[#3e3e3e] pt-4 mt-2">
                <label className="flex items-center gap-3 cursor-pointer text-sm text-gray-400 hover:text-white transition select-none">
                    <input 
                        type="checkbox" 
                        checked={pauseMusicOnStop} 
                        onChange={(e) => setPauseMusicOnStop(e.target.checked)}
                        className="w-4 h-4 accent-green-500 cursor-pointer"
                    />
                    Pause music when timer ends
                </label>
            </div>
        </div>
    );
};

export default FocusTimer;
