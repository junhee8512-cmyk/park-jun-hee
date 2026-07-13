export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  imageUrl: string;
  accentColor: string;
  tags: string[];
}

export interface WhatIDoItem {
  id: number;
  title: string;
  description: string;
  iconName: string;
  color: string;
  details: string[];
}

export interface StrengthItem {
  name: string;
  value: number;
  color: string;
}

export interface ProcessStep {
  id: number;
  phase: string;
  title: string;
  description: string;
  subSteps: string[];
}
