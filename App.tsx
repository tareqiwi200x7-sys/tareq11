
import React, { useState, useCallback } from 'react';
import StartScreen from './components/StartScreen';
import GameScreen from './components/GameScreen';
import AdminScreen from './components/AdminScreen';
import SoundOnIcon from './components/icons/SoundOnIcon';
import SoundOffIcon from './components/icons/SoundOffIcon';

type View = 'start' | 'game' | 'admin';

const App: React.FC = () => {
  const [view, setView] = useState<View>('start');
  const [isSoundOn, setIsSoundOn] = useState(true);

  const playSound = useCallback(() => {
    if (!isSoundOn) return;
    try {
        const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        gainNode.gain.setValueAtTime(0, audioContext.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.15, audioContext.currentTime + 0.01);

        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(300, audioContext.currentTime);
        oscillator.start(audioContext.currentTime);

        gainNode.gain.exponentialRampToValueAtTime(0.00001, audioContext.currentTime + 0.1);
        oscillator.stop(audioContext.currentTime + 0.1);
    } catch(error) {
        console.error("Could not play sound:", error);
    }
  }, [isSoundOn]);

  const handleNavigation = (targetView: View) => {
    playSound();
    setView(targetView);
  };
  
  const toggleSound = () => {
    setIsSoundOn(!isSoundOn);
  }

  const renderView = () => {
    switch (view) {
      case 'game':
        return <GameScreen onBack={() => handleNavigation('start')} playSound={playSound} />;
      case 'admin':
        return <AdminScreen onBack={() => handleNavigation('start')} playSound={playSound} />;
      case 'start':
      default:
        return (
          <StartScreen
            onStartGame={() => handleNavigation('game')}
            onAddQuestions={() => handleNavigation('admin')}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0c4a6e] overflow-hidden">
      <div className="absolute top-0 left-0 p-4 z-50">
        <button 
          onClick={toggleSound} 
          className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-400"
          aria-label={isSoundOn ? "Mute sound" : "Unmute sound"}
        >
          {isSoundOn ? <SoundOnIcon /> : <SoundOffIcon />}
        </button>
      </div>
      <main className="min-h-screen flex flex-col items-center justify-center p-4">
        {renderView()}
      </main>
    </div>
  );
};

export default App;
