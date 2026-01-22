import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Home from './pages/Home';
import Gifts from './pages/Gifts';
import Letters from './pages/Letters';
import Memories from './pages/Memories';
import './App.css';

function App() {
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [audioRef] = useState(() => {
    if (typeof window !== 'undefined') {
      const audio = new Audio();
      audio.loop = true;
      audio.volume = 0.3;
      return audio;
    }
    return null;
  });

  const toggleMusic = () => {
    if (audioRef) {
      if (isMusicPlaying) {
        audioRef.pause();
      } else {
        audioRef.play().catch(e => console.log('Audio play failed:', e));
      }
      setIsMusicPlaying(!isMusicPlaying);
    }
  };

  useEffect(() => {
    // Using your audio.mpeg file from public folder
    if (audioRef) {
      audioRef.src = '/audio.mpeg';
    }
  }, [audioRef]);

  return (
    <>
      <div className="music-toggle">
        <button 
          className={`music-button ${isMusicPlaying ? 'playing' : 'paused'}`}
          onClick={toggleMusic}
          title={isMusicPlaying ? 'Pause Music' : 'Play Music'}
        >
          {isMusicPlaying ? '🎵' : '🔇'}
        </button>
      </div>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gifts" element={<Gifts />} />
          <Route path="/letters" element={<Letters />} />
          <Route path="/memories" element={<Memories />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
