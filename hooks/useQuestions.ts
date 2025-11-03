import { useState, useEffect, useCallback } from 'react';
import type { Question } from '../types';

const STORAGE_KEY = 'cloudGameQuestions';

export const useQuestions = () => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const storedQuestions = localStorage.getItem(STORAGE_KEY);
      if (storedQuestions) {
        setQuestions(JSON.parse(storedQuestions));
      }
    } catch (error) {
      console.error("Failed to load questions from localStorage", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const saveQuestion = useCallback((newQuestion: Question) => {
    setQuestions(prevQuestions => {
      const existingIndex = prevQuestions.findIndex(q => q.id === newQuestion.id);
      let updatedQuestions;
      if (existingIndex > -1) {
        // Update existing question
        updatedQuestions = [...prevQuestions];
        updatedQuestions[existingIndex] = newQuestion;
      } else {
        // Add new question and sort by id
        updatedQuestions = [...prevQuestions, newQuestion].sort((a, b) => a.id - b.id);
      }
      
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedQuestions));
      } catch (error) {
        console.error("Failed to save questions to localStorage", error);
      }

      return updatedQuestions;
    });
  }, []);

  const getQuestionById = useCallback((id: number): Question | undefined => {
    return questions.find(q => q.id === id);
  }, [questions]);

  const resetQuestions = useCallback(() => {
    setQuestions([]);
    try {
        localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
        console.error("Failed to remove questions from localStorage", error);
    }
  }, []);

  return { questions, isLoading, saveQuestion, getQuestionById, resetQuestions };
};
