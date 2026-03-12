import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Header } from "../components/layout/Header";
import { Button } from "../components/ui/button";
import { Lock, Sparkles, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { useStore } from "../store/useStore";
import { generateSession } from "../utils/sessionGenerator";
import confetti from "canvas-confetti";

export default function Paywall() {
  const [, setLocation] = useLocation();
  const { currentParams, setActiveSession } = useStore();
  const [analyzing, setAnalyzing] = useState(true);

  useEffect(() => {
    // Fake analysis delay
    const timer = setTimeout(() => {
      setAnalyzing(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleUnlock = () => {
    // Generate the actual session
    const session = generateSession(currentParams as any);
    setActiveSession(session);
    
    // Celebrate
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: currentParams.sport === 'football' ? ['#22c55e', '#ffffff'] : ['#3b82f6', '#ffffff']
    });

    // Navigate to session
    setTimeout(() => {
      setLocation("/session");
    }, 1000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background relative overflow-hidden">
      <Header />
      
      {/* Blurred background mockup of a session */}
      <div className="absolute inset-0 pt-24 px-8 opacity-20 blur-sm pointer-events-none select-none flex flex-col gap-6 items-center">
        <div className="w-full max-w-3xl h-32 bg-card rounded-2xl border border-border" />
        <div className="w-full max-w-3xl h-48 bg-card rounded-2xl border border-border" />
        <div className="w-full max-w-3xl h-48 bg-card rounded-2xl border border-border" />
        <div className="w-full max-w-3xl h-48 bg-card rounded-2xl border border-border" />
      </div>

      <main className="flex-grow flex items-center justify-center p-4 relative z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-card/90 backdrop-blur-2xl border border-white/10 shadow-2xl rounded-3xl p-8 sm:p-12 max-w-lg w-full text-center"
        >
          {analyzing ? (
            <div className="py-12 flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mb-6 animate-pulse">
                <Sparkles className="w-8 h-8 text-primary animate-spin" />
              </div>
              <h2 className="text-2xl font-bold font-display mb-2">Coach IA analyse vos paramètres...</h2>
              <p className="text-muted-foreground">Création d'une séance sur-mesure pour {currentParams.players} sportifs.</p>
            </div>
          ) : (
            <div className="py-4 flex flex-col items-center">
              <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mb-6">
                <CheckCircle2 className="w-10 h-10 text-green-500" />
              </div>
              <h2 className="text-3xl font-black font-display mb-2">Votre séance est prête 🎯</h2>
              <p className="text-muted-foreground mb-8 text-lg">
                Coach IA a sélectionné les meilleurs exercices pour vous.
              </p>
              
              <div className="w-full bg-card border border-primary/30 rounded-2xl p-6 shadow-lg shadow-primary/10 mb-6 text-left">
                <div className="text-xl font-bold mb-1">Plan Starter</div>
                <div className="text-3xl font-black text-primary mb-6">9,99 € <span className="text-sm font-normal text-muted-foreground">/ mois</span></div>
                
                <ul className="space-y-3 mb-6">
                  {[
                    "Génération illimitée de séances",
                    "Exercices générés par IA",
                    "Schémas tactiques",
                    "Sauvegarde des séances",
                    "Export PDF"
                  ].map((feature, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                      <span className="font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="w-full space-y-3">
                <Button 
                  size="lg" 
                  className="w-full rounded-xl py-6 text-lg font-bold shadow-xl hover:-translate-y-1 transition-transform bg-primary hover:bg-primary/90 text-primary-foreground"
                  onClick={handleUnlock}
                >
                  Débloquer ma séance
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  className="w-full rounded-xl py-6 text-lg font-bold hover:-translate-y-1 transition-transform"
                  onClick={handleUnlock}
                >
                  Essayer gratuitement
                </Button>
                <p className="text-xs text-muted-foreground pt-2">
                  *Démo gratuite — aucune carte bancaire requise
                </p>
              </div>
            </div>
          )}
        </motion.div>
      </main>
    </div>
  );
}
