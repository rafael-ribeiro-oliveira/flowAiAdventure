// Interfaces principais
export interface World {
  id: string;
  name: string;
  icon: string;
  color: string;
  level: number;
  xp: number;
  totalXp: number;
  description: string;
  progress?: number;
  totalQuests?: number;
  completedQuests?: number;
  isUnlocked?: boolean;
}

export interface Quest {
  id: number;
  title: string;
  description: string;
  xp: number;
  difficulty: 'easy' | 'medium' | 'hard';
  type: 'boss' | 'daily' | 'event' | 'learning';
  progress: number;
  timeLeft: string;
  icon: string;
  completed?: boolean;
  worldId?: string;
  priority?: 'high' | 'medium' | 'low';
  dueDate?: Date;
  createdAt?: Date;
  completedAt?: Date;
  tags?: string[];
}

export interface Player {
  name: string;
  level: number;
  totalXp: number;
  currentXp: number;
  avatar: string;
  xpToNextLevel?: number;
  totalCompletedQuests?: number;
  streak?: number;
  achievements?: Achievement[];
}

export interface OnboardingStep {
  icon: string;
  title: string;
  subtitle: string;
  description: string;
}

// Interfaces adicionais úteis
export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt?: Date;
  isUnlocked: boolean;
  xpReward?: number;
}

export interface QuestFilter {
  showCompleted: boolean;
  difficulty?: 'easy' | 'medium' | 'hard';
  type?: 'boss' | 'daily' | 'event' | 'learning';
  priority?: 'high' | 'medium' | 'low';
  searchTerm?: string;
}

export interface User {
  id: string;
  name: string;
  level: number;
  xp: number;
  xpToNextLevel: number;
  totalCompletedQuests: number;
  streak: number;
  achievements: Achievement[];
  settings?: UserSettings;
}

export interface UserSettings {
  notifications: boolean;
  soundEnabled: boolean;
  theme: 'light' | 'dark' | 'auto';
  language: string;
}

export interface GameStats {
  totalQuests: number;
  completedQuests: number;
  totalXp: number;
  currentStreak: number;
  longestStreak: number;
  averageCompletionTime: number;
  productivity: number;
}

// Tipos utilitários
export type ScreenType = 'splash' | 'onboarding' | 'worldMap' | 'questBoard' | 'productivityHub';

export type DifficultyLevel = 'easy' | 'medium' | 'hard';

export type QuestType = 'boss' | 'daily' | 'event' | 'learning';

export type PriorityLevel = 'high' | 'medium' | 'low';