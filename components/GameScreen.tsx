import React, { useState, useMemo } from 'react';
import { useQuestions } from '../hooks/useQuestions';
import type { Question } from '../types';
import Cloud from './Cloud';
import QuestionModal from './QuestionModal';
import BackArrowIcon from './icons/BackArrowIcon';

interface GameScreenProps {
  onBack: () => void;
  playSound: () => void;
}

const TOTAL_CLOUDS = 75;

const GameScreen: React.FC<GameScreenProps> = ({ onBack, playSound }) => {
  const { getQuestionById } = useQuestions();
  const [selectedQuestion, setSelectedQuestion] = useState<Question | null>(null);

  const handleCloudClick = (cloudNumber: number) => {
    playSound();
    const question = getQuestionById(cloudNumber);
    if (question) {
      setSelectedQuestion(question);
    }
  };

  const closeModal = () => {
    playSound();
    setSelectedQuestion(null);
  };

  const cloudColors = useMemo(() => {
    return Array.from({ length: TOTAL_CLOUDS }, (_, i) => {
      // Generate a vibrant and aesthetically pleasing color palette
      // using the golden angle for a nice distribution of hues.
      const hue = (i * 137.508) % 360;
      return `hsl(${hue}, 70%, 65%)`;
    });
  }, []);


  return (
    <div className="w-full h-screen flex flex-col p-4 md:p-8 relative">
       <div className="flex-shrink-0 flex items-center justify-between w-full">
         <button 
          onClick={onBack} 
          className="z-20 flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-400"
        >
          <BackArrowIcon />
          <span>عودة</span>
        </button>
        <h2 className="text-3xl font-bold text-center text-cyan-300 w-full absolute top-4 md:top-8 left-1/2 -translate-x-1/2">اختر غيمة</h2>
       </div>

      <div className="flex-grow overflow-y-auto mt-16">
        <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 xl:grid-cols-12 gap-2 md:gap-4 pb-8">
          {Array.from({ length: TOTAL_CLOUDS }, (_, i) => i + 1).map(number => (
            <Cloud
              key={number}
              number={number}
              hasQuestion={!!getQuestionById(number)}
              onClick={() => handleCloudClick(number)}
              color={cloudColors[number - 1]}
            />
          ))}
        </div>
      </div>
      {selectedQuestion && (
        <QuestionModal
          question={selectedQuestion}
          onClose={closeModal}
          playSound={playSound}
        />
      )}
    </div>
  );
};

export default GameScreen;