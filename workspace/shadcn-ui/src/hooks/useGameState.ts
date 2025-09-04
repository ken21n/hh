import { useState, useEffect } from 'react';
import { GameState, initialGameState, Quest, quests } from '@/data/gameData';

export const useGameState = () => {
  const [gameState, setGameState] = useState<GameState>(() => {
    const saved = localStorage.getItem('hackerGameState');
    return saved ? JSON.parse(saved) : initialGameState;
  });

  useEffect(() => {
    localStorage.setItem('hackerGameState', JSON.stringify(gameState));
  }, [gameState]);

  const updateGameState = (updates: Partial<GameState>) => {
    setGameState(prev => ({ ...prev, ...updates }));
  };

  const advanceTime = (hours: number = 1) => {
    setGameState(prev => {
      let newTime = prev.time + hours;
      let newDay = prev.day;
      
      if (newTime >= 24) {
        newDay += Math.floor(newTime / 24);
        newTime = newTime % 24;
      }
      
      return { ...prev, time: newTime, day: newDay };
    });
  };

  const completeQuest = (questId: string) => {
    const quest = quests.find(q => q.id === questId);
    if (!quest || gameState.completedQuests.includes(questId)) return;

    setGameState(prev => ({
      ...prev,
      completedQuests: [...prev.completedQuests, questId],
      activeQuests: prev.activeQuests.filter(id => id !== questId),
      experience: prev.experience + quest.reward,
      money: prev.money + quest.reward,
      level: Math.floor((prev.experience + quest.reward) / 100) + 1,
    }));
  };

  const startQuest = (questId: string) => {
    const quest = quests.find(q => q.id === questId);
    if (!quest || gameState.activeQuests.includes(questId) || gameState.completedQuests.includes(questId)) return;

    // Check requirements
    if (quest.requirements) {
      const hasRequirements = quest.requirements.every(req => 
        gameState.completedQuests.includes(req)
      );
      if (!hasRequirements) return;
    }

    setGameState(prev => ({
      ...prev,
      activeQuests: [...prev.activeQuests, questId],
    }));
  };

  const changeLocation = (locationId: string) => {
    setGameState(prev => ({ ...prev, currentLocation: locationId }));
    advanceTime(1); // Travel takes 1 hour
  };

  const resetGame = () => {
    setGameState(initialGameState);
    localStorage.removeItem('hackerGameState');
  };

  return {
    gameState,
    updateGameState,
    advanceTime,
    completeQuest,
    startQuest,
    changeLocation,
    resetGame,
  };
};