import React, { createContext, useContext, useState, useEffect } from 'react';
import { Theme, THEMES, LifeAreaId } from './constants';

interface AppContextType {
  theme: Theme;
  setTheme: (id: string) => void;
  scores: Record<LifeAreaId, number>;
  setScore: (id: LifeAreaId, score: number) => void;
  userProfile: any;
  setUserProfile: (profile: any) => void;
  isOnboarded: boolean;
  completeOnboarding: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [themeId, setThemeId] = useState('midnight');
  const [scores, setScores] = useState<Record<LifeAreaId, number>>({
    [LifeAreaId.Mind]: 5,
    [LifeAreaId.Health]: 4,
    [LifeAreaId.Spirit]: 3,
    [LifeAreaId.Creativity]: 2,
    [LifeAreaId.Love]: 6,
    [LifeAreaId.Family]: 5,
    [LifeAreaId.Friendship]: 4,
    [LifeAreaId.Community]: 2,
    [LifeAreaId.Career]: 7,
    [LifeAreaId.Finance]: 6,
    [LifeAreaId.Adventure]: 2,
    [LifeAreaId.Environment]: 5,
  });
  const [userProfile, setUserProfile] = useState(null);
  const [isOnboarded, setIsOnboarded] = useState(false);

  const theme = THEMES.find(t => t.id === themeId) || THEMES[0];

  const setScore = (id: LifeAreaId, score: number) => {
    setScores(prev => ({ ...prev, [id]: score }));
  };

  const completeOnboarding = () => setIsOnboarded(true);

  return (
    <AppContext.Provider value={{
      theme,
      setTheme: setThemeId,
      scores,
      setScore,
      userProfile,
      setUserProfile,
      isOnboarded,
      completeOnboarding
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within AppProvider');
  return context;
};
