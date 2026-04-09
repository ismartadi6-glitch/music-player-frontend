import React, { useEffect, useRef, useState } from "react";
import * as faceapi from "face-api.js";

const songsDataset = [
  { title: "Happy Vibes", artist: "DJ Joy", mood: "happy" },
  { title: "Blue Skies", artist: "Sad Strings", mood: "sad" },
  { title: "Rage Mode", artist: "Anger Beats", mood: "angry" },
  { title: "Chill Out", artist: "Calm Collective", mood: "neutral" },
  // Add more songs as needed
];

const moodLabels = {
  happy: "Happy",
  sad: "Sad",
  angry: "Angry",
  neutral: "Neutral",
};

const moodColors = {
  happy: "text-green-400 border-green-400",
  sad: "text-blue-400 border-blue-400",
  angry: "text-red-400 border-red-400",
  neutral: "text-gray-400 border-gray-400",
};

export default function MoodDetection({ onMoodChange }) {
  const videoRef = useRef(null);
  const [mood, setMood] = useState(null);
  const [filteredSongs, setFilteredSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [autoPlay, setAutoPlay] = useState(false);

  useEffect(() => {
    const loadModels = async () => {
      setLoading(true);
      await faceapi.nets.tinyFaceDetector.loadFromUri("/models");
      await faceapi.nets.faceExpressionNet.loadFromUri("/models");
      setLoading(false);
    };
    loadModels();
  }, []);

  useEffect(() => {
    if (!loading) {
      startVideo();
    }
    // eslint-disable-next-line
  }, [loading]);

  const startVideo = () => {
    navigator.mediaDevices.getUserMedia({ video: true })
      .then((stream) => {
        videoRef.current.srcObject = stream;
      })
      .catch((err) => {
        console.error("Webcam error:", err);
      });
  };

  useEffect(() => {
    if (!loading && videoRef.current) {
      const interval = setInterval(async () => {
        if (videoRef.current.readyState === 4) {
          const detections = await faceapi.detectSingleFace(
            videoRef.current,
            new faceapi.TinyFaceDetectorOptions()
          ).withFaceExpressions();
          if (detections && detections.expressions) {
            const sorted = Object.entries(detections.expressions).sort((a, b) => b[1] - a[1]);
            const top = sorted[0][0];
            let detectedMood = null;
            if (top === "happy") detectedMood = "happy";
            else if (top === "sad") detectedMood = "sad";
            else if (top === "angry") detectedMood = "angry";
            else detectedMood = "neutral";
            setMood((prev) => {
              if (prev !== detectedMood) {
                if (onMoodChange) onMoodChange(detectedMood);
                setAutoPlay(true);
              }
              return detectedMood;
            });
          }
        }
      }, 1500);
      return () => clearInterval(interval);
    }
  }, [loading, onMoodChange]);

  useEffect(() => {
    if (mood) {
      const filtered = songsDataset.filter((song) => song.mood === mood);
      setFilteredSongs(filtered);
    }
  }, [mood]);

  useEffect(() => {
    if (autoPlay && filteredSongs.length > 0) {
      // Auto-play logic here (e.g., play audio)
      setAutoPlay(false);
    }
  }, [autoPlay, filteredSongs]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] bg-black text-white p-4 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-4 text-green-400">Automatic Mood Detection Playlist</h2>
      <div className="flex flex-col md:flex-row gap-8 w-full items-center justify-center">
        <div className="flex flex-col items-center">
          <video
            ref={videoRef}
            autoPlay
            muted
            width={240}
            height={180}
            className="rounded-lg border-4 border-gray-700 shadow-md mb-2"
            style={{ background: "#222" }}
          />
          <div className="mt-2">
            <span className={`px-4 py-2 rounded-full border-2 font-semibold text-lg transition-all duration-300 ${mood ? moodColors[mood] : "text-gray-500 border-gray-500"}`}>
              {mood ? `Mood: ${moodLabels[mood]}` : "Detecting mood..."}
            </span>
          </div>
        </div>
        <div className="flex-1 w-full max-w-md">
          <h3 className="text-xl font-semibold mb-2 text-green-300">Playlist</h3>
          <ul className="space-y-2">
            {filteredSongs.length === 0 ? (
              <li className="text-gray-400">No songs for this mood.</li>
            ) : (
              filteredSongs.map((song, idx) => (
                <li
                  key={idx}
                  className="bg-gray-800 rounded-lg px-4 py-2 flex flex-col border-l-4 border-green-400 hover:bg-gray-700 transition-all duration-200"
                >
                  <span className="font-bold text-green-200">{song.title}</span>
                  <span className="text-gray-300 text-sm">{song.artist}</span>
                </li>
              ))
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}
