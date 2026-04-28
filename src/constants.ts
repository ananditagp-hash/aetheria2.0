import { Search, Heart, Users, Briefcase, Zap, Compass, Home, BookOpen, Sparkles, Smile, MessageCircle, Wallet } from 'lucide-react';

export enum LifeAreaId {
  // Inner World
  Mind = 'mind',
  Health = 'health',
  Spirit = 'spirit',
  Creativity = 'creativity',
  // Relationship World
  Love = 'love',
  Family = 'family',
  Friendship = 'friendship',
  Community = 'community',
  // External World
  Career = 'career',
  Finance = 'finance',
  Adventure = 'adventure',
  Environment = 'environment'
}

export interface LifeArea {
  id: LifeAreaId;
  label: string;
  category: 'Inner' | 'Relationship' | 'External';
  color: string;
  icon: any;
  description: string;
}

export const LIFE_AREAS: LifeArea[] = [
  // Inner World (Greens/Teals)
  { id: LifeAreaId.Mind, label: 'Mind & Intellect', category: 'Inner', color: '#10b981', icon: BookOpen, description: 'Learning, growth, and curiosity.' },
  { id: LifeAreaId.Health, label: 'Health & Fitness', category: 'Inner', color: '#059669', icon: Zap, description: 'Physical well-being and foundation.' },
  { id: LifeAreaId.Spirit, label: 'Spirit & Purpose', category: 'Inner', color: '#047857', icon: Sparkles, description: 'Meaning and connection to the larger whole.' },
  { id: LifeAreaId.Creativity, label: 'Creativity', category: 'Inner', color: '#065f46', icon: Smile, description: 'Self-expression and imagination.' },
  
  // Relationship World (Pinks/Ambers)
  { id: LifeAreaId.Love, label: 'Love & Intimacy', category: 'Relationship', color: '#ec4899', icon: Heart, description: 'Nurturing your most important relationship.' },
  { id: LifeAreaId.Family, label: 'Family', category: 'Relationship', color: '#f43f5e', icon: Users, description: 'Presence and connection with family.' },
  { id: LifeAreaId.Friendship, label: 'Friendship', category: 'Relationship', color: '#f59e0b', icon: MessageCircle, description: 'Maintaining social ties and support.' },
  { id: LifeAreaId.Community, label: 'Community', category: 'Relationship', color: '#d97706', icon: Search, description: 'Contribution beyond your immediate circle.' },
  
  // External World (Blues/Purples)
  { id: LifeAreaId.Career, label: 'Career & Mission', category: 'External', color: '#3b82f6', icon: Briefcase, description: 'Meaningful work and contribution.' },
  { id: LifeAreaId.Finance, label: 'Financial Life', category: 'External', color: '#6366f1', icon: Wallet, description: 'Financial freedom and trajectory.' },
  { id: LifeAreaId.Adventure, label: 'Adventure', category: 'External', color: '#8b5cf6', icon: Compass, description: 'Collecting experiences and memories.' },
  { id: LifeAreaId.Environment, label: 'Environment', category: 'External', color: '#7c3aed', icon: Home, description: 'Physical space and surroundings.' },
];

export interface Theme {
  id: string;
  name: string;
  colors: {
    bg: string;
    card: string;
    text: string;
    accent: string;
    muted: string;
  };
}

export const THEMES: Theme[] = [
  {
    id: 'midnight',
    name: 'Midnight',
    colors: {
      bg: '#020617',
      card: '#0f172a',
      text: '#f8fafc',
      accent: '#38bdf8',
      muted: '#64748b'
    }
  },
  {
    id: 'dawn',
    name: 'Dawn',
    colors: {
      bg: '#fff7ed',
      card: '#ffffff',
      text: '#2d1b0d',
      accent: '#f97316',
      muted: '#9a3412'
    }
  },
  {
    id: 'forest',
    name: 'Forest',
    colors: {
      bg: '#022c22',
      card: '#064e3b',
      text: '#ecfdf5',
      accent: '#34d399',
      muted: '#047857'
    }
  }
];
