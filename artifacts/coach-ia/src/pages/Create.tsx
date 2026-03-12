import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { useStore } from "../store/useStore";
import { Sport, SessionParams, Intensity } from "../data/types";
import { Header } from "../components/layout/Header";
import { Button } from "../components/ui/button";
import { ArrowLeft, ArrowRight, Check, Waves, Activity, GripVertical, Eye, EyeOff, CheckCircle2 } from "lucide-react";
import { Slider } from "../components/ui/slider";
import { cn } from "@/lib/utils";

// Using a simplified local DnD state to avoid heavy external deps for a simple reorder,
// but the prompt suggested dnd. We'll implement a clean UI for reordering.

const SPORT_CONFIG = {
  football: {
    color: "primary",
    themeClass: "", // uses default green
    icon: Activity,
    objectives: ["⚡ Vitesse", "🎯 Finition", "🎮 Technique", "🧠 Tactique", "📈 Endurance", "🔁 Passes", "⚔️ Duel", "🔄 Transition"],
    equipment: ["⚽ Ballons", "🔺 Plots", "📍 Coupelles", "🦺 Chasubles", "🥅 Buts", "🧱 Mur de rebond", "🎯 Cibles de tir", "🏃 Parachute vitesse", "🪢 Corde à sauter", "🧍 Mannequin"],
    fields: ["🏟️ Terrain complet", "⚽ Demi terrain", "🏙️ City stade", "🏋️ Gymnase"],
    levels: ["Débutant", "Intermédiaire", "Avancé", "Elite", "R1", "R2", "R3", "N1", "N2", "N3", "U15", "U18"],
    ages: ["U6-U8", "U9-U10", "U11-U12", "U15-U16", "U17-U18", "Senior"],
    contexts: ["Avant match", "Après match", "Préparation physique", "Récupération", "Entraînement standard"]
  },
  swimming: {
    color: "accent",
    themeClass: "theme-swimming", // uses blue
    icon: Waves,
    objectives: ["🏊 Technique", "💨 Vitesse", "🫁 Endurance", "⚙️ Coordination", "🌊 Efficacité"],
    equipment: ["🏊 Pull buoy", "🦶 Planche", "🦈 Palmes", "🧤 Plaquettes", "🪢 Élastique résistance", "🎯 Tempo trainer"],
    pools: ["🏊 Piscine 25m", "🏊‍♂️ Piscine 50m", "🌊 Piscine 100m (open water)"],
    levels: ["Débutant", "Intermédiaire", "Avancé", "Compétition"],
    contexts: ["Avant compétition", "Après compétition", "Endurance de base", "Technique", "Récupération"],
    blocks: ["Échauffement", "Technique", "Physique", "Exercice principal", "Retour au calme"]
  }
};

export default function Create() {
  const [, setLocation] = useLocation();
  const { currentParams, updateParams, resetParams } = useStore();
  const [step, setStep] = useState(1);
  
  // Clean start
  useEffect(() => {
    // If returning to step 1, reset
    if (step === 1) resetParams();
  }, [step]);

  // Apply theme class based on sport
  useEffect(() => {
    const root = document.documentElement;
    if (currentParams.sport === "swimming") {
      root.classList.add("theme-swimming");
    } else {
      root.classList.remove("theme-swimming");
    }
  }, [currentParams.sport]);

  const sport = currentParams.sport || "football";
  const config = SPORT_CONFIG[sport];
  const maxSteps = sport === "swimming" ? 10 : 10;

  const nextStep = () => {
    if (step < maxSteps) setStep(step + 1);
    else handleGenerate();
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
    else setLocation("/");
  };

  const handleGenerate = () => {
    // Send to paywall/processing
    setLocation("/paywall");
  };

  const isStepValid = () => {
    switch (step) {
      case 1: return !!currentParams.sport;
      case 2: return sport === "football" ? !!currentParams.ageGroup : !!currentParams.swimLevel;
      case 3: return !!currentParams.players;
      case 4: return !!currentParams.duration;
      case 5: return currentParams.objectives && currentParams.objectives.length > 0;
      case 6: return sport === "football" ? !!currentParams.playerLevel : !!currentParams.poolType;
      case 7: return true; // Equipment can be empty
      case 8: return sport === "football" ? !!currentParams.field : !!currentParams.intensity;
      case 9: return sport === "football" ? !!currentParams.intensity : !!currentParams.context;
      case 10: return sport === "football" ? !!currentParams.context : true;
      default: return true;
    }
  };

  // --- Step Renderers --- //

  const renderStep1 = () => (
    <div className="grid grid-cols-2 gap-6 max-w-2xl mx-auto w-full">
      <button
        className={cn(
          "relative h-72 rounded-2xl border-2 p-8 flex flex-col items-center justify-center gap-4 transition-all duration-200 hover:shadow-xl hover:scale-[1.02]",
          currentParams.sport === "football"
            ? "border-primary bg-primary/15 scale-[1.05] ring-2 ring-primary shadow-lg shadow-primary/40"
            : "border-border bg-card hover:border-primary/50"
        )}
        onClick={() => { updateParams({ sport: "football" }); nextStep(); }}
      >
        {currentParams.sport === "football" && (
          <CheckCircle2 className="absolute top-4 right-4 text-primary w-6 h-6" />
        )}
        <span className="text-7xl">⚽</span>
        <h3 className="text-2xl font-bold font-display">Football</h3>
      </button>
      <button
        className={cn(
          "relative h-72 rounded-2xl border-2 p-8 flex flex-col items-center justify-center gap-4 transition-all duration-200 hover:shadow-xl hover:scale-[1.02]",
          currentParams.sport === "swimming"
            ? "border-blue-500 bg-blue-500/15 scale-[1.05] ring-2 ring-blue-500 shadow-lg shadow-blue-500/40"
            : "border-border bg-card hover:border-blue-500/50"
        )}
        onClick={() => { updateParams({ sport: "swimming" }); nextStep(); }}
      >
        {currentParams.sport === "swimming" && (
          <CheckCircle2 className="absolute top-4 right-4 text-blue-500 w-6 h-6" />
        )}
        <span className="text-7xl">🏊</span>
        <h3 className="text-2xl font-bold font-display">Natation</h3>
      </button>
    </div>
  );

  const renderSelectionGrid = (
    options: string[], 
    selectedValue: string | string[], 
    onChange: (val: string) => void,
    multi = false
  ) => (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
      {options.map((opt) => {
        const isSelected = multi 
          ? (selectedValue as string[])?.includes(opt)
          : selectedValue === opt;
          
        return (
          <button
            key={opt}
            onClick={() => onChange(opt)}
            className={cn(
              "relative px-4 py-4 rounded-xl border text-sm font-medium transition-all duration-200",
              isSelected 
                ? "border-primary bg-primary/10 text-foreground shadow-lg shadow-primary/30 scale-[1.03]" 
                : "border-border bg-card text-muted-foreground hover:bg-muted"
            )}
          >
            {isSelected && <CheckCircle2 className="absolute top-1.5 right-1.5 w-4 h-4 text-primary" />}
            {opt}
          </button>
        )
      })}
    </div>
  );

  const renderStep = () => {
    if (step === 1) return renderStep1();

    // From step 2 onwards, split by sport logic
    if (sport === "football") {
      switch (step) {
        case 2:
          return (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Catégorie d'âge</h2>
              {renderSelectionGrid(config.ages, currentParams.ageGroup || "", (val) => updateParams({ ageGroup: val }))}
            </div>
          );
        case 3:
          return (
            <div className="space-y-12 py-8 max-w-xl mx-auto">
              <div className="text-center">
                <h2 className="text-2xl font-bold mb-2">Nombre de joueurs</h2>
                <div className="text-6xl font-black text-primary font-display">{currentParams.players || 15}</div>
              </div>
              <Slider 
                value={[currentParams.players || 15]} 
                min={2} max={30} step={1} 
                onValueChange={(v) => updateParams({ players: v[0] })}
                className="py-4"
              />
            </div>
          );
        case 4: {
          const durationOptions = [
            { value: 30, label: "30 minutes" },
            { value: 60, label: "1 heure" },
            { value: 90, label: "1h30" },
            { value: 120, label: "2 heures" }
          ];
          return (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Durée de la séance</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {durationOptions.map(opt => {
                  const isSelected = currentParams.duration === opt.value;
                  return (
                    <button
                      key={opt.value}
                      onClick={() => updateParams({ duration: opt.value })}
                      className={cn(
                        "relative px-4 py-4 rounded-xl border text-sm font-medium transition-all duration-200",
                        isSelected
                          ? "border-primary bg-primary/10 text-foreground shadow-lg shadow-primary/30 scale-[1.03]"
                          : "border-border bg-card text-muted-foreground hover:bg-muted"
                      )}
                    >
                      {isSelected && <CheckCircle2 className="absolute top-1.5 right-1.5 w-4 h-4 text-primary" />}
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        }
        case 5:
          return (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Objectifs de la séance <span className="text-sm font-normal text-muted-foreground">(Multichoix)</span></h2>
              {renderSelectionGrid(config.objectives, currentParams.objectives || [], 
                (val) => {
                  const current = currentParams.objectives || [];
                  const updated = current.includes(val) ? current.filter(x => x !== val) : [...current, val];
                  updateParams({ objectives: updated });
                }, true
              )}
            </div>
          );
        case 6:
          return (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Niveau des joueurs</h2>
              {renderSelectionGrid(config.levels, currentParams.playerLevel || "", (val) => updateParams({ playerLevel: val }))}
            </div>
          );
        case 7:
          return (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Matériel disponible <span className="text-sm font-normal text-muted-foreground">(Optionnel)</span></h2>
              {renderSelectionGrid(config.equipment, currentParams.equipment || [], 
                (val) => {
                  const current = currentParams.equipment || [];
                  const updated = current.includes(val) ? current.filter(x => x !== val) : [...current, val];
                  updateParams({ equipment: updated });
                }, true
              )}
            </div>
          );
        case 8:
          return (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Infrastructure</h2>
              {renderSelectionGrid(config.fields, currentParams.field || "", (val) => updateParams({ field: val }))}
            </div>
          );
        case 9:
          return (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Intensité souhaitée</h2>
              <div className="flex flex-col sm:flex-row gap-4">
                {(["Faible", "Moyenne", "Haute"] as Intensity[]).map(intensity => (
                  <button
                    key={intensity}
                    onClick={() => updateParams({ intensity })}
                    className={cn(
                      "flex-1 py-8 rounded-xl border-2 text-xl font-bold transition-all",
                      currentParams.intensity === intensity ? "border-primary bg-primary/10 shadow-lg" : "border-border bg-card",
                      intensity === "Faible" && currentParams.intensity === intensity && "border-green-500 text-green-500",
                      intensity === "Moyenne" && currentParams.intensity === intensity && "border-yellow-500 text-yellow-500",
                      intensity === "Haute" && currentParams.intensity === intensity && "border-red-500 text-red-500"
                    )}
                  >
                    {intensity}
                  </button>
                ))}
              </div>
            </div>
          );
        case 10:
          return (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Contexte de la séance</h2>
              {renderSelectionGrid(config.contexts, currentParams.context || "", (val) => updateParams({ context: val }))}
            </div>
          );
      }
    } else {
      // SWIMMING
      switch (step) {
        case 2:
          return (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Niveau des nageurs</h2>
              {renderSelectionGrid(config.levels, currentParams.swimLevel || "", (val) => updateParams({ swimLevel: val }))}
            </div>
          );
        case 3:
          return (
            <div className="space-y-12 py-8 max-w-xl mx-auto">
              <div className="text-center">
                <h2 className="text-2xl font-bold mb-2">Nombre de nageurs</h2>
                <div className="text-6xl font-black text-primary font-display">{currentParams.players || 10}</div>
              </div>
              <Slider 
                value={[currentParams.players || 10]} 
                min={1} max={30} step={1} 
                onValueChange={(v) => updateParams({ players: v[0] })}
                className="py-4"
              />
            </div>
          );
        case 4: {
          const durationOptions = [
            { value: 30, label: "30 minutes" },
            { value: 60, label: "1 heure" },
            { value: 90, label: "1h30" },
            { value: 120, label: "2 heures" }
          ];
          return (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Durée de la séance</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {durationOptions.map(opt => {
                  const isSelected = currentParams.duration === opt.value;
                  return (
                    <button
                      key={opt.value}
                      onClick={() => updateParams({ duration: opt.value })}
                      className={cn(
                        "relative px-4 py-4 rounded-xl border text-sm font-medium transition-all duration-200",
                        isSelected
                          ? "border-primary bg-primary/10 text-foreground shadow-lg shadow-primary/30 scale-[1.03]"
                          : "border-border bg-card text-muted-foreground hover:bg-muted"
                      )}
                    >
                      {isSelected && <CheckCircle2 className="absolute top-1.5 right-1.5 w-4 h-4 text-primary" />}
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        }
        case 5:
          return (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Objectifs (Multichoix)</h2>
              {renderSelectionGrid(config.objectives, currentParams.objectives || [], 
                (val) => {
                  const current = currentParams.objectives || [];
                  const updated = current.includes(val) ? current.filter(x => x !== val) : [...current, val];
                  updateParams({ objectives: updated });
                }, true
              )}
            </div>
          );
        case 6:
          return (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Type de bassin</h2>
              {renderSelectionGrid(config.pools, currentParams.poolType || "", (val) => updateParams({ poolType: val }))}
            </div>
          );
        case 7:
          return (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Matériel <span className="text-sm font-normal text-muted-foreground">(Optionnel)</span></h2>
              {renderSelectionGrid(config.equipment, currentParams.equipment || [], 
                (val) => {
                  const current = currentParams.equipment || [];
                  const updated = current.includes(val) ? current.filter(x => x !== val) : [...current, val];
                  updateParams({ equipment: updated });
                }, true
              )}
            </div>
          );
        case 8:
          return (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Intensité</h2>
              <div className="flex flex-col sm:flex-row gap-4">
                {(["Faible", "Moyenne", "Haute"] as Intensity[]).map(intensity => (
                  <button
                    key={intensity}
                    onClick={() => updateParams({ intensity })}
                    className={cn(
                      "flex-1 py-8 rounded-xl border-2 text-xl font-bold transition-all",
                      currentParams.intensity === intensity ? "border-primary bg-primary/10 shadow-lg" : "border-border bg-card",
                      intensity === "Faible" && currentParams.intensity === intensity && "border-green-500 text-green-500",
                      intensity === "Moyenne" && currentParams.intensity === intensity && "border-yellow-500 text-yellow-500",
                      intensity === "Haute" && currentParams.intensity === intensity && "border-red-500 text-red-500"
                    )}
                  >
                    {intensity}
                  </button>
                ))}
              </div>
            </div>
          );
        case 9:
          return (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold">Contexte</h2>
              {renderSelectionGrid(config.contexts, currentParams.context || "", (val) => updateParams({ context: val }))}
            </div>
          );
        case 10: {
          // Simple visual reorder mockup for swimming blocks
          const order = currentParams.blockOrder || config.blocks;
          const hidden = currentParams.hiddenBlocks || [];
          
          return (
            <div className="space-y-6 max-w-xl mx-auto">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold">Structure de la séance</h2>
                <p className="text-muted-foreground">Configurez les blocs souhaités (Drag & drop géré par Coach IA automatiquement pour l'instant)</p>
              </div>
              
              <div className="space-y-3">
                {order.map((blockName, idx) => {
                  const isHidden = hidden.includes(blockName);
                  return (
                    <div 
                      key={blockName}
                      className={cn(
                        "flex items-center justify-between p-4 rounded-xl border transition-all",
                        isHidden ? "bg-muted/50 border-border/50 opacity-50" : "bg-card border-border shadow-sm"
                      )}
                    >
                      <div className="flex items-center gap-4">
                        <GripVertical className="text-muted-foreground cursor-grab" />
                        <span className="font-semibold">{idx + 1}. {blockName}</span>
                      </div>
                      <Button
                        variant="ghost" size="icon"
                        onClick={() => {
                          const newHidden = isHidden ? hidden.filter(h => h !== blockName) : [...hidden, blockName];
                          updateParams({ hiddenBlocks: newHidden });
                        }}
                      >
                        {isHidden ? <EyeOff className="w-5 h-5 text-muted-foreground" /> : <Eye className="w-5 h-5 text-primary" />}
                      </Button>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        }
      }
    }
    return null;
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-grow pt-24 pb-32 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full flex flex-col">
        
        {/* Progress Bar */}
        <div className="mb-12 pt-8">
          <div className="flex justify-between text-xs font-medium text-muted-foreground mb-3 px-1">
            <span>Étape {step} sur {maxSteps}</span>
            <span>{Math.round((step / maxSteps) * 100)}%</span>
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-green-600 to-primary transition-all duration-500 ease-out rounded-full shadow-[0_0_8px_rgba(34,197,94,0.6)]"
              style={{ width: `${(step / maxSteps) * 100}%` }}
            />
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-grow relative flex flex-col justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="w-full"
            >
              {renderStep()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Bar */}
        <div className="fixed bottom-0 left-0 right-0 bg-background/80 backdrop-blur-xl border-t border-border p-4 z-40">
          <div className="max-w-5xl mx-auto flex justify-between items-center">
            <Button 
              variant="outline" 
              size="lg" 
              onClick={prevStep}
              className="rounded-xl px-6"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Retour
            </Button>
            
            <Button 
              size="lg" 
              onClick={nextStep}
              disabled={!isStepValid()}
              className="rounded-xl px-8 font-semibold shadow-lg shadow-primary/30 hover:shadow-primary/50 hover:-translate-y-0.5 transition-all duration-200 disabled:shadow-none"
            >
              {step === maxSteps ? (
                <>Générer la séance <Check className="w-5 h-5 ml-2" /></>
              ) : (
                <>Suivant <ArrowRight className="w-5 h-5 ml-2" /></>
              )}
            </Button>
          </div>
        </div>

      </main>
    </div>
  );
}
