export type Sport = "football" | "swimming";

export type Intensity = "Faible" | "Moyenne" | "Haute";

export type Exercise = {
  id: string;
  title: string;
  category: string;
  players_min: number;
  players_max: number;
  equipment: string[];
  field?: string[]; // Football specific
  poolType?: string[]; // Swimming specific
  intensity: Intensity;
  objectives: string[];
  duration: number; // in minutes
  instructions: string;
  details: string;
  sport: Sport;
  level?: string[];
};

export type SessionParams = {
  sport: Sport;
  // Football
  ageGroup?: string;
  // Swimming
  swimLevel?: string;
  
  players: number;
  duration: number; // in minutes
  objectives: string[];
  equipment: string[];
  
  // Specifics
  field?: string;
  poolType?: string;
  playerLevel?: string;
  
  intensity: Intensity;
  context: string;
  
  // Customization
  blockOrder?: string[];
  hiddenBlocks?: string[];
};

export type SessionBlock = {
  id: string;
  name: string;
  targetDuration: number;
  actualDuration: number;
  exercises: Exercise[];
};

export type Session = {
  id: string;
  params: SessionParams;
  blocks: SessionBlock[];
  createdAt: string;
};
