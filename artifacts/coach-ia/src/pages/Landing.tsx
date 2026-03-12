import { Link, useLocation } from "wouter";
import { Header } from "../components/layout/Header";
import { Footer } from "../components/layout/Footer";
import { Button } from "../components/ui/button";
import { ArrowRight, Trophy, Clock, BrainCircuit, Activity } from "lucide-react";
import { motion } from "framer-motion";

export default function Landing() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden" style={{ background: "linear-gradient(135deg, #0a1628 0%, #0d1f12 50%, #0a1628 100%)", backgroundSize: "400% 400%", animation: "gradientShift 12s ease infinite" }}>
      {/* Background decorations */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[40%] h-[60%] bg-accent/20 blur-[120px] rounded-full pointer-events-none" />

      <Header />
      
      <main className="flex-grow flex flex-col">
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-4 sm:px-6 lg:px-8 flex-grow flex items-center">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center z-10">
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="max-w-2xl"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary font-medium text-sm mb-6">
                <Activity className="w-4 h-4" />
                <span>⚡ La révolution de l'entraînement</span>
              </div>
              
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-black leading-[1.1] mb-6">
                Créez vos séances d'entraînement <br/>
                <span className="text-gradient-primary">en 30 secondes avec l'IA</span>
              </h1>
              
              <p className="text-lg sm:text-xl text-muted-foreground mb-8 leading-relaxed max-w-xl">
                L'intelligence artificielle au service des coachs sportifs. 
                Générez des entraînements personnalisés adaptés à votre équipe, 
                votre matériel et vos objectifs.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  className="rounded-full px-8 py-6 text-lg font-semibold shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-1 transition-all"
                  onClick={() => setLocation("/create")}
                >
                  Créer ma séance ⚡ <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  className="rounded-full px-8 py-6 text-lg font-semibold bg-background/50 backdrop-blur-md hover:bg-accent/10 border-border hover:border-accent/50 transition-all"
                  onClick={() => {
                    document.getElementById("features")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Découvrir plus
                </Button>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/10 glass-panel aspect-[4/3] lg:aspect-auto lg:h-[600px] flex items-center justify-center group"
            >
              {/* Using Unsplash for premium sports visual */}
              {/* dark atmospheric soccer field at night */}
              <img 
                src="/images/abstract-green.png" 
                alt="Terrain de sport" 
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
              
              {/* Floating UI Elements over image */}
              <div className="relative z-10 p-6 w-full max-w-sm">
                <div className="bg-card/80 backdrop-blur-md rounded-2xl p-5 border border-white/10 shadow-xl mb-4 transform translate-x-4">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                      <BrainCircuit className="w-4 h-4 text-primary" />
                    </div>
                    <span className="font-bold">Analyse en cours...</span>
                  </div>
                  <div className="space-y-2">
                    <div className="h-2 bg-muted rounded-full w-full overflow-hidden">
                      <div className="h-full bg-primary w-3/4 animate-pulse"></div>
                    </div>
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>Génération des blocs</span>
                      <span>75%</span>
                    </div>
                  </div>
                </div>

                <div className="bg-card/90 backdrop-blur-md rounded-2xl p-5 border border-white/10 shadow-xl transform -translate-x-4">
                  <h3 className="font-bold text-lg mb-2">Séance Prête ! 🎯</h3>
                  <div className="flex gap-2 mb-3">
                    <span className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-md">Vitesse</span>
                    <span className="text-xs px-2 py-1 bg-accent/10 text-accent rounded-md">Technique</span>
                  </div>
                  <div className="flex justify-between items-center mt-4">
                    <span className="text-sm font-medium">90 Minutes</span>
                    <Button size="sm" className="h-8 rounded-md text-xs">Aperçu</Button>
                  </div>
                </div>
              </div>
            </motion.div>
            
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 bg-card/50 relative border-y border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-display font-bold mb-4">Pourquoi Coach IA ?</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">Une base de données experte croisée à un algorithme puissant pour générer la séance parfaite.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { icon: Clock, title: "Gain de temps", desc: "Fini les heures passées à chercher des exercices. Obtenez une séance structurée en quelques clics." },
                { icon: BrainCircuit, title: "IA Structurée", desc: "Les séances respectent les courbes physiologiques et les principes d'entraînement modernes." },
                { icon: Trophy, title: "Base de données", desc: "Des centaines d'exercices professionnels détaillés pour le Football et la Natation." }
              ].map((f, i) => (
                <div key={i} className="bg-background rounded-2xl p-8 border border-border shadow-sm hover:shadow-primary/20 transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:border-l-4 hover:border-l-primary flex flex-col h-full">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                    <f.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{f.title}</h3>
                  <p className="text-muted-foreground leading-relaxed flex-grow">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
