import { useState, useEffect, useCallback } from 'react';
import type { GameData } from '../types';

const STORAGE_KEY = 'cloudGameData';

const DEFAULT_GAME_DATA: GameData = {
  title: 'لعبة الغيوم',
  description: 'اكتشف الأسئلة المخفية في السماء',
};

export const useGameData = () => {
  const [gameData, setGameData] = useState<GameData>(DEFAULT_GAME_DATA);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const storedData = localStorage.getItem(STORAGE_KEY);
      if (storedData) {
        setGameData(JSON.parse(storedData));
      }
    } catch (error) {
      console.error("Failed to load game data from localStorage", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const saveGameData = useCallback((newData: GameData) => {
    setGameData(newData);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newData));
    } catch (error) {
      console.error("Failed to save game data to localStorage", error);
    }
  }, []);

  return { gameData, isLoading, saveGameData };
};
