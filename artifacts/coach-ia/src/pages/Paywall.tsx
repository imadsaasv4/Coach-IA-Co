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
              <h2 className="text-3xl font-black font-display mb-4">Votre séance est prête !</h2>
              <p className="text-muted-foreground mb-8 text-lg">
                Nous avons sélectionné et agencé les meilleurs exercices pour atteindre vos objectifs d'aujourd'hui.
              </p>
              
              <div className="w-full space-y-4">
                {/* Mock Paywall Button */}
                <Button 
                  size="lg" 
                  className="w-full rounded-xl py-6 text-lg font-bold shadow-xl hover:-translate-y-1 transition-transform"
                  onClick={handleUnlock}
                >
                  <Lock className="w-5 h-5 mr-2" />
                  Débloquer la séance
                </Button>
                <p className="text-xs text-muted-foreground">
                  *Ceci est une démo. L'accès est gratuit pour l'instant.
                </p>
              </div>
            </div>
          )}
        </motion.div>
      </main>
    </div>
  );
}
