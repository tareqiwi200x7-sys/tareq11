
import React, { useState } from 'react';
import type { Question } from '../types';

interface QuestionModalProps {
  question: Question;
  onClose: () => void;
  playSound: () => void;
}

const QuestionModal: React.FC<QuestionModalProps> = ({ question, onClose, playSound }) => {
  const [isAnswerVisible, setIsAnswerVisible] = useState(false);

  const toggleAnswer = () => {
    playSound();
    setIsAnswerVisible(!isAnswerVisible);
  }

  return (
    <div 
        className="fixed inset-0 bg-black bg-opacity-70 backdrop-blur-sm flex items-center justify-center z-50 p-4"
        onClick={onClose}
    >
      <div 
        className="bg-slate-800 rounded-2xl shadow-2xl p-8 w-full max-w-2xl text-center relative border border-cyan-500/30 transform scale-95 animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <h3 className="text-2xl font-bold mb-2 text-cyan-300">سؤال الغيمة رقم {question.id}</h3>
        <p className="text-xl text-slate-200 mb-6 min-h-[6rem] flex items-center justify-center">
            {question.question}
        </p>

        {!isAnswerVisible ? (
          <button
            onClick={toggleAnswer}
            className="w-full md:w-auto text-lg font-bold bg-cyan-500 hover:bg-cyan-400 text-white py-3 px-10 rounded-lg shadow-lg shadow-cyan-500/30 transform hover:scale-105 transition-all duration-300"
          >
            عرض الجواب
          </button>
        ) : (
          <div className="animate-fade-in-up">
            <div className="bg-slate-700/50 p-4 rounded-lg mb-4">
              <p className="text-lg text-green-300">{question.answer}</p>
            </div>
            <button
              onClick={toggleAnswer}
              className="w-full md:w-auto text-lg font-bold bg-slate-600 hover:bg-slate-500 text-white py-3 px-10 rounded-lg shadow-lg shadow-slate-600/30 transform hover:scale-105 transition-all duration-300"
            >
              إخفاء الجواب
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuestionModal;
