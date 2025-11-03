import React, { useState, useMemo, useEffect } from 'react';
import { useQuestions } from '../hooks/useQuestions';
import { useGameData } from '../hooks/useGameData';
import BackArrowIcon from './icons/BackArrowIcon';

interface AdminScreenProps {
  onBack: () => void;
  playSound: () => void;
}

const TOTAL_CLOUDS = 75;

const AdminScreen: React.FC<AdminScreenProps> = ({ onBack, playSound }) => {
  const { saveQuestion, getQuestionById, resetQuestions } = useQuestions();
  const { gameData, saveGameData } = useGameData();

  const [gameTitle, setGameTitle] = useState(gameData.title);
  const [gameDescription, setGameDescription] = useState(gameData.description);
  const [cloudNumber, setCloudNumber] = useState('1');
  const [questionText, setQuestionText] = useState('');
  const [answerText, setAnswerText] = useState('');
  const [feedbackMessage, setFeedbackMessage] = useState('');

  useEffect(() => {
    setGameTitle(gameData.title);
    setGameDescription(gameData.description);
  }, [gameData]);

  const cloudOptions = useMemo(() => 
    Array.from({ length: TOTAL_CLOUDS }, (_, i) => (i + 1).toString()),
    []
  );

  useEffect(() => {
    const selectedId = parseInt(cloudNumber, 10);
    if (!isNaN(selectedId)) {
        const existingQuestion = getQuestionById(selectedId);
        if (existingQuestion) {
            setQuestionText(existingQuestion.question);
            setAnswerText(existingQuestion.answer);
        } else {
            setQuestionText('');
            setAnswerText('');
        }
    }
  }, [cloudNumber, getQuestionById]);

  const handleReset = () => {
    playSound();
    if (window.confirm('هل أنت متأكد من أنك تريد حذف جميع الأسئلة؟ لا يمكن التراجع عن هذا الإجراء.')) {
        resetQuestions();
        setFeedbackMessage('تم حذف جميع الأسئلة بنجاح.');
        setTimeout(() => setFeedbackMessage(''), 3000);
    }
  };


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    playSound();

    // Save game data
    saveGameData({ title: gameTitle, description: gameDescription });

    // Save question if text is present
    if (questionText.trim() || answerText.trim()) {
      const id = parseInt(cloudNumber, 10);
      saveQuestion({ id, question: questionText, answer: answerText });
    }
    
    setFeedbackMessage('تم الحفظ بنجاح!');
    setTimeout(() => setFeedbackMessage(''), 3000);
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-6 bg-slate-800 rounded-2xl shadow-2xl relative animate-fade-in-up">
       <button 
        onClick={onBack} 
        className="absolute top-4 right-4 flex items-center gap-2 px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-400"
      >
        <BackArrowIcon />
        <span>عودة</span>
      </button>

      <h2 className="text-3xl font-bold text-center mb-6 text-cyan-300">لوحة التحكم</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <h3 className="text-xl font-bold text-slate-300 border-b border-slate-600 pb-2">إعدادات اللعبة</h3>
        <div>
          <label htmlFor="gameTitle" className="block text-lg font-medium text-slate-300 mb-2">
            اسم اللعبة
          </label>
          <input
            id="gameTitle"
            type="text"
            value={gameTitle}
            onChange={(e) => setGameTitle(e.target.value)}
            className="w-full bg-slate-700 text-white p-3 rounded-lg border-2 border-slate-600 focus:border-cyan-500 focus:ring-cyan-500 transition"
            placeholder="اكتب اسم اللعبة هنا..."
          />
        </div>
        <div>
          <label htmlFor="gameDescription" className="block text-lg font-medium text-slate-300 mb-2">
            وصف اللعبة
          </label>
          <textarea
            id="gameDescription"
            value={gameDescription}
            onChange={(e) => setGameDescription(e.target.value)}
            className="w-full bg-slate-700 text-white p-3 rounded-lg border-2 border-slate-600 focus:border-cyan-500 focus:ring-cyan-500 transition h-24 resize-none"
            placeholder="اكتب وصف اللعبة هنا..."
          />
        </div>

        <h3 className="text-xl font-bold text-slate-300 border-b border-slate-600 pb-2 pt-4">إدارة الأسئلة</h3>
        <div>
          <label htmlFor="cloudNumber" className="block text-lg font-medium text-slate-300 mb-2">
            اختر غيمة للتعديل
          </label>
          <select
            id="cloudNumber"
            value={cloudNumber}
            onChange={(e) => setCloudNumber(e.target.value)}
            className="w-full bg-slate-700 text-white p-3 rounded-lg border-2 border-slate-600 focus:border-cyan-500 focus:ring-cyan-500 transition"
          >
            {cloudOptions.map(num => (
              <option key={num} value={num}>
                غيمة رقم {num}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="question" className="block text-lg font-medium text-slate-300 mb-2">
            السؤال
          </label>
          <input
            id="question"
            type="text"
            value={questionText}
            onChange={(e) => setQuestionText(e.target.value)}
            className="w-full bg-slate-700 text-white p-3 rounded-lg border-2 border-slate-600 focus:border-cyan-500 focus:ring-cyan-500 transition"
            placeholder="اكتب السؤال هنا..."
          />
        </div>
        <div>
          <label htmlFor="answer" className="block text-lg font-medium text-slate-300 mb-2">
            الجواب
          </label>
          <textarea
            id="answer"
            value={answerText}
            onChange={(e) => setAnswerText(e.target.value)}
            className="w-full bg-slate-700 text-white p-3 rounded-lg border-2 border-slate-600 focus:border-cyan-500 focus:ring-cyan-500 transition h-32 resize-none"
            placeholder="اكتب الجواب هنا..."
          />
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
          <button
            type="submit"
            className="w-full sm:w-auto flex-grow text-lg font-bold bg-cyan-500 hover:bg-cyan-400 text-white py-3 px-10 rounded-lg shadow-lg shadow-cyan-500/30 transform hover:scale-105 transition-all duration-300"
          >
            حفظ التغييرات
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="w-full sm:w-auto text-lg font-bold bg-rose-600 hover:bg-rose-500 text-white py-3 px-10 rounded-lg shadow-lg shadow-rose-600/30 transform hover:scale-105 transition-all duration-300"
          >
            إعادة تعيين الأسئلة
          </button>
        </div>
        {feedbackMessage && (
          <p className={`text-center mt-4 transition-opacity duration-300 ${feedbackMessage.includes('حذف') ? 'text-rose-400' : 'text-green-400'}`}>
            {feedbackMessage}
          </p>
        )}
      </form>
    </div>
  );
};

export default AdminScreen;
