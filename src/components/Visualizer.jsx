import React, { useEffect, useRef } from 'react';
import { usePlayer } from '../context/PlayerContext';

const Visualizer = ({ onClose }) => {
    const canvasRef = useRef(null);
    const { audioRef } = usePlayer();
    
    useEffect(() => {
        if (!audioRef || !audioRef.current) return;
        
        const audio = audioRef.current;
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        
        // Prevent creating multiple audio contexts for the same element
        if (!audio.__audioContext__) {
            try {
                const AudioContext = window.AudioContext || window.webkitAudioContext;
                const audioCtx = new AudioContext();
                const analyser = audioCtx.createAnalyser();
                const source = audioCtx.createMediaElementSource(audio);
                
                source.connect(analyser);
                analyser.connect(audioCtx.destination);
                
                audio.__audioContext__ = audioCtx;
                audio.__analyser__ = analyser;
            } catch (err) {
                console.error("AudioContext initialization failed:", err);
            }
        }

        const audioCtx = audio.__audioContext__;
        const analyser = audio.__analyser__;
        
        if (!analyser) return;

        // Resume context in case it is suspended (browser autoplay policy)
        if (audioCtx && audioCtx.state === 'suspended') {
            audioCtx.resume();
        }

        analyser.fftSize = 256;
        const bufferLength = analyser.frequencyBinCount;
        const dataArray = new Uint8Array(bufferLength);
        
        // Resize canvas to window size
        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        window.addEventListener('resize', resize);
        resize();

        let animationId;

        const draw = () => {
            animationId = requestAnimationFrame(draw);
            
            analyser.getByteFrequencyData(dataArray);
            
            // Background with small opacity for trailing effect
            ctx.fillStyle = 'rgba(0, 0, 0, 0.2)'; 
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            
            const barWidth = (canvas.width / bufferLength) * 2.5;
            let barHeight;
            let x = 0;
            
            const cx = canvas.width / 2;
            const cy = canvas.height / 2;
            
            // Draw classic bars
            for (let i = 0; i < bufferLength; i++) {
                barHeight = dataArray[i] * 3; // amplify height
                
                // Color gradient based on geometry and volume
                const r = barHeight + (25 * (i/bufferLength));
                const g = 250 * (i/bufferLength);
                const b = 255 - (barHeight / 2);
                
                ctx.fillStyle = `rgb(${r},${g},${b})`;
                
                // Draw bottom up
                ctx.fillRect(x, canvas.height - barHeight / 2, barWidth, barHeight / 2);
                
                x += barWidth + 2;
            }
        };
        
        draw();
        
        return () => {
            window.removeEventListener('resize', resize);
            cancelAnimationFrame(animationId);
        };
    }, [audioRef]);

    return (
        <div className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center animate-fade-in-out">
            <button 
                onClick={onClose}
                className="absolute top-6 right-6 w-12 h-12 bg-white/10 hover:bg-white/30 text-white rounded-full flex items-center justify-center transition shadow-lg z-10"
                title="Close Visualizer"
            >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
            <canvas ref={canvasRef} className="w-full h-full block absolute inset-0"></canvas>
            <div className="absolute bottom-12 text-center pointer-events-none z-10 select-none">
                <h2 className="text-5xl font-extrabold tracking-[0.3em] text-white/50 uppercase drop-shadow-[0_0_15px_rgba(255,255,255,0.4)]">
                    IMMERSIVE VISUALIZER
                </h2>
                <p className="mt-4 text-green-400 font-semibold tracking-widest animate-pulse">
                    FEEL THE MUSIC
                </p>
            </div>
        </div>
    );
};

export default Visualizer;
