
import React from 'react';

export interface Benefit {
  title: string;
  description: string;
  icon: React.ReactNode;
  image: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export enum SectionId {
  HERO = 'hero',
  FEATURES = 'features',
  TECHNOLOGY = 'technology',
  COMPARISON = 'comparison',
  FAQ = 'faq',
  CONTACT = 'contact'
}
