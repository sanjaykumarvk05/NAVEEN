import React from 'react';

export interface MenuItem {
  id: string;
  category: 'Breakfast' | 'Lunch' | 'Dinner';
  items: string[];
  calories?: number;
  image: string;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<any>;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}