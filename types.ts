
import { LucideIcon } from 'lucide-react';

export enum SlideLayout {
  HERO = 'HERO',
  SPLIT_IMAGE_RIGHT = 'SPLIT_IMAGE_RIGHT',
  SPLIT_IMAGE_LEFT = 'SPLIT_IMAGE_LEFT',
  GRID_CARDS = 'GRID_CARDS',
  CENTERED_TEXT = 'CENTERED_TEXT',
  CONCLUSION = 'CONCLUSION',
  EXERCISE = 'EXERCISE',
  QUIZ = 'QUIZ',
}

export interface CardItem {
  title: string;
  description: string;
  detailedText: string;
}

export interface QuizQuestion {
  scenario: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface SlideContent {
  id: string;
  title: string;
  subtitle?: string;
  body: string;
  bullets?: string[];
  cards?: CardItem[];
  quiz?: QuizQuestion[];
  solution?: string; // For EXERCISE layout
  imageSeed?: number; // For picsum
  customImage?: string; // Override generated image
  layout: SlideLayout;
  accentColor?: string;
  icon?: LucideIcon;
}

export interface NavigationItem {
  id: string;
  label: string;
}
