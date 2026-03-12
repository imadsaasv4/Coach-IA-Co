import { Exercise, Session, SessionBlock, SessionParams } from "../data/types";
import { footballExercises } from "../data/footballExercises";
import { swimmingExercises } from "../data/swimmingExercises";

// Fallback UUID generation since we are strictly frontend without crypto.randomUUID fallback in all browsers
const generateId = () => Math.random().toString(36).substring(2, 15);

function filterExercises(exercises: Exercise[], params: SessionParams): Exercise[] {
  return exercises.filter((ex) => {
    // Players count constraint
    if (params.players < ex.players_min || params.players > ex.players_max) return false;

    // Intensity mismatch - allow fallback to medium if high/low requested but not enough
    // For a real DB we'd be strict, but for mock data we allow loose matching for objectives
    
    // Objectives constraint (at least one objective must match)
    if (params.objectives.length > 0) {
      const hasMatchingObjective = ex.objectives.some(obj => params.objectives.includes(obj));
      if (!hasMatchingObjective) return false;
    }

    // Equipment constraint: the exercise requires equipment that the user doesn't have
    if (ex.equipment.length > 0) {
      const hasRequiredEquipment = ex.equipment.every(eq => params.equipment.includes(eq));
      if (!hasRequiredEquipment) return false;
    }

    // Field/Pool constraints
    if (params.sport === "football" && ex.field && params.field) {
      if (!ex.field.includes(params.field)) return false;
    }
    if (params.sport === "swimming" && ex.poolType && params.poolType) {
      if (!ex.poolType.includes(params.poolType)) return false;
    }

    return true;
  });
}

function shuffleArray<T>(array: T[]): T[] {
  const newArr = [...array];
  for (let i = newArr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
  }
  return newArr;
}

export function generateSession(params: SessionParams): Session {
  const db = params.sport === "football" ? footballExercises : swimmingExercises;
  
  // 1. Initial Strict Filter
  let availableExercises = filterExercises(db, params);
  
  // If too strict (0 exercises), fallback to relaxing objectives and equipment
  if (availableExercises.length < 3) {
    availableExercises = db.filter(ex => params.players >= ex.players_min && params.players <= ex.players_max);
  }

  const durationStr = params.duration;
  
  let blockStructure: { name: string; pct: number }[] = [];

  if (params.sport === "football") {
    // Default football block structure percentages
    blockStructure = [
      { name: "Échauffement", pct: 0.15 },
      { name: "Technique", pct: 0.25 },
      { name: "Tactique", pct: 0.20 },
      { name: "Physique", pct: 0.0 }, // Only add if needed
      { name: "Jeu", pct: 0.30 },
      { name: "Retour au calme", pct: 0.10 }
    ];
    
    // Adjust based on objectives
    if (params.objectives.includes("Endurance") || params.objectives.includes("Vitesse")) {
      blockStructure.find(b => b.name === "Physique")!.pct = 0.20;
      blockStructure.find(b => b.name === "Technique")!.pct -= 0.10;
      blockStructure.find(b => b.name === "Jeu")!.pct -= 0.10;
    }
  } else {
    // Default swimming block structure percentages
    blockStructure = [
      { name: "Échauffement", pct: 0.15 },
      { name: "Technique", pct: 0.20 },
      { name: "Physique", pct: 0.35 },
      { name: "Exercice principal", pct: 0.20 },
      { name: "Retour au calme", pct: 0.10 }
    ];
  }

  // Remove blocks that are hidden by user
  if (params.hiddenBlocks && params.hiddenBlocks.length > 0) {
    blockStructure = blockStructure.filter(b => !params.hiddenBlocks!.includes(b.name));
    // Normalize percentages
    const totalPct = blockStructure.reduce((sum, b) => sum + b.pct, 0);
    blockStructure = blockStructure.map(b => ({ ...b, pct: b.pct / totalPct }));
  }

  // Apply custom reordering if present
  if (params.blockOrder && params.blockOrder.length > 0) {
    const sorted = [];
    for (const name of params.blockOrder) {
      const b = blockStructure.find(x => x.name === name);
      if (b) sorted.push(b);
    }
    // Add any remaining
    for (const b of blockStructure) {
      if (!sorted.find(x => x.name === b.name)) sorted.push(b);
    }
    blockStructure = sorted;
  }

  const blocks: SessionBlock[] = [];

  for (const block of blockStructure) {
    if (block.pct <= 0) continue;
    
    const targetDuration = Math.round(durationStr * block.pct);
    let currentDuration = 0;
    const blockExercises: Exercise[] = [];

    // Prioritize exact category match
    let candidates = availableExercises.filter(ex => ex.category === block.name);
    
    // Fallback if empty
    if (candidates.length === 0) {
       candidates = availableExercises;
    }

    candidates = shuffleArray(candidates);

    for (const ex of candidates) {
      if (currentDuration + ex.duration <= targetDuration + 5) { // allow slight overflow
        blockExercises.push(ex);
        currentDuration += ex.duration;
      }
      if (currentDuration >= targetDuration - 5) break;
    }

    // Force at least one exercise if duration > 0
    if (blockExercises.length === 0 && candidates.length > 0 && targetDuration > 0) {
      blockExercises.push(candidates[0]);
      currentDuration += candidates[0].duration;
    }

    if (blockExercises.length > 0) {
      blocks.push({
        id: generateId(),
        name: block.name,
        targetDuration,
        actualDuration: currentDuration,
        exercises: blockExercises
      });
    }
  }

  return {
    id: generateId(),
    params,
    blocks,
    createdAt: new Date().toISOString()
  };
}
