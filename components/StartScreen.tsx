import React from 'react';
import { useGameData } from '../hooks/useGameData';

interface StartScreenProps {
  onStartGame: () => void;
  onAddQuestions: () => void;
}

const StartScreen: React.FC<StartScreenProps> = ({ onStartGame, onAddQuestions }) => {
  const { gameData } = useGameData();

  return (
    <div className="text-center animate-fade-in-up">
      <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500">
        {gameData.title}
      </h1>
      <p className="text-lg md:text-xl text-slate-300 mb-12">
        {gameData.description}
      </p>
      <div className="space-y-4 md:space-y-0 md:space-x-4 md:flex md:justify-center" dir="ltr">
        <button
          onClick={onStartGame}
          className="w-full md:w-auto text-lg font-bold bg-cyan-500 hover:bg-cyan-400 text-white py-3 px-10 rounded-lg shadow-lg shadow-cyan-500/30 transform hover:scale-105 transition-all duration-300"
        >
          بدء اللعبة
        </button>
        <button
          onClick={onAddQuestions}
          className="w-full md:w-auto text-lg font-bold bg-slate-600 hover:bg-slate-500 text-white py-3 px-10 rounded-lg shadow-lg shadow-slate-600/30 transform hover:scale-105 transition-all duration-300"
        >
          إدارة اللعبة
        </button>
      </div>
    </div>
  );
};

export default StartScreen;
