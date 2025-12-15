import React from 'react';
import { LucideIcon } from 'lucide-react';

export enum FileType {
  MARKDOWN = 'MARKDOWN',
  CODE = 'CODE',
  DATA = 'DATA',
  THEORY = 'THEORY',
  FOLDER = 'FOLDER'
}

export interface FileNode {
  id: string;
  name: string;
  type: FileType;
  content?: string | React.ReactNode;
  children?: FileNode[];
  isOpen?: boolean; // For folders
}

export interface SimulationMetric {
  name: string;
  linear: number;
  fractal: number;
  unit?: string;
}

export interface FractalLevel {
  level: number;
  branches: number;
  pins: number;
}