import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { useStore } from "../store/useStore";
import { Header } from "../components/layout/Header";
import { Button } from "../components/ui/button";
import { Download, Share2, BookmarkPlus, BookmarkCheck, ThumbsUp, ThumbsDown, Clock, Users, Target, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "../hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";

export default function SessionDisplay() {
  const [, setLocation] = useLocation();
  const { activeSession, saveFavorite, favorites } = useStore();
  const [feedback, setFeedback] = useState<string | null>(null);
  const [feedbackText, setFeedbackText] = useState("");
  const [expandedEx, setExpandedEx] = useState<string | null>(null);

  useEffect(() => {
    if (!activeSession) {
      setLocation("/create");
    }
  }, [activeSession, setLocation]);

  if (!activeSession) return null;

  const isFavorited = favorites.some(f => f.id === activeSession.id);

  const handleSave = () => {
    saveFavorite(activeSession);
    toast({
      title: "Séance sauvegardée",
      description: "Retrouvez-la dans vos favoris.",
    });
  };

  const handlePrint = () => {
    window.print();
  };

  const handleFeedback = () => {
    toast({
      title: "Merci !",
      description: "Votre retour nous aide à améliorer l'IA.",
    });
    setFeedback("sent");
  };

  return (
    <div className="min-h-screen bg-background pb-32">
      <Header />
      
      {/* Action Bar (Sticky) */}
      <div className="fixed top-20 left-0 right-0 bg-background/80 backdrop-blur-md border-b border-border z-40 print:hidden">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between overflow-x-auto">
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={handlePrint}>
              <Download className="w-4 h-4 mr-2" /> PDF / Imprimer
            </Button>
            <Button variant="outline" size="sm">
              <Share2 className="w-4 h-4 mr-2" /> Partager
            </Button>
          </div>
          <Button 
            variant={isFavorited ? "secondary" : "default"} 
            size="sm"
            onClick={handleSave}
            className={cn(isFavorited && "text-primary")}
          >
            {isFavorited ? <BookmarkCheck className="w-4 h-4 mr-2" /> : <BookmarkPlus className="w-4 h-4 mr-2" />}
            {isFavorited ? "Sauvegardé" : "Sauvegarder"}
          </Button>
        </div>
      </div>

      <main className="pt-36 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        
        {/* Session Header Card */}
        <div className="bg-card border border-border rounded-3xl p-6 md:p-8 shadow-sm mb-8 print:shadow-none print:border-2">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
            <div>
              <h1 className="text-3xl font-black font-display text-foreground mb-2">Séance personnalisée</h1>
              <p className="text-muted-foreground text-lg capitalize">{activeSession.params.sport}</p>
            </div>
            <div className="text-right">
              <div className="text-4xl font-bold text-primary">{activeSession.params.duration} <span className="text-xl text-muted-foreground font-normal">min</span></div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-border">
            <div>
              <p className="text-sm text-muted-foreground mb-1 flex items-center gap-1"><Users className="w-4 h-4"/> Joueurs</p>
              <p className="font-semibold">{activeSession.params.players}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1 flex items-center gap-1"><Target className="w-4 h-4"/> Niveau</p>
              <p className="font-semibold">{activeSession.params.ageGroup || activeSession.params.playerLevel || activeSession.params.swimLevel || "Standard"}</p>
            </div>
            <div className="col-span-2">
              <p className="text-sm text-muted-foreground mb-1 flex items-center gap-1"><CheckCircle2 className="w-4 h-4"/> Objectifs principaux</p>
              <div className="flex flex-wrap gap-2 mt-2">
                {activeSession.params.objectives.length > 0 ? activeSession.params.objectives.map(obj => (
                  <span key={obj} className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-md font-medium">{obj}</span>
                )) : <span className="text-sm">Généraux</span>}
              </div>
            </div>
          </div>
        </div>

        {/* Blocks rendering */}
        <div className="space-y-8">
          {activeSession.blocks.map((block, idx) => (
            <div key={block.id} className="print-page-break print-break-inside-avoid">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center font-bold text-foreground shrink-0 border border-border">
                  {idx + 1}
                </div>
                <h2 className="text-2xl font-bold">{block.name}</h2>
                <div className="flex-1 h-px bg-border hidden sm:block"></div>
                <div className="text-sm font-semibold bg-muted px-3 py-1 rounded-full shrink-0">
                  {block.actualDuration} min
                </div>
              </div>

              <div className="space-y-4 pl-0 sm:pl-14">
                {block.exercises.map(ex => (
                  <div key={ex.id} className="bg-card border border-border rounded-2xl p-5 hover:border-primary/50 transition-colors break-inside-avoid print:border-gray-300 print:shadow-none">
                    <div className="flex justify-between items-start gap-4 mb-4">
                      <h3 className="text-xl font-bold text-foreground leading-tight">{ex.title}</h3>
                      <div className="flex items-center gap-1 bg-background border border-border px-2 py-1 rounded-md text-sm font-medium shrink-0">
                        <Clock className="w-4 h-4 text-primary" />
                        {ex.duration}'
                      </div>
                    </div>
                    
                    <div className="mb-4">
                      <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">Instructions</h4>
                      <p className="text-foreground leading-relaxed">{ex.instructions}</p>
                    </div>

                    <AnimatePresence>
                      {expandedEx === ex.id && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="pt-4 border-t border-border mt-4 mb-2 space-y-4">
                            <div>
                              <h4 className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">Points d'attention (Détails)</h4>
                              <p className="text-muted-foreground text-sm">{ex.details}</p>
                            </div>
                            {ex.equipment.length > 0 && (
                              <div>
                                <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">Matériel requis</h4>
                                <div className="flex flex-wrap gap-2">
                                  {ex.equipment.map(eq => (
                                    <span key={eq} className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded-md">{eq}</span>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <button 
                      onClick={() => setExpandedEx(expandedEx === ex.id ? null : ex.id)}
                      className="text-primary text-sm font-semibold hover:underline mt-2 print:hidden"
                    >
                      {expandedEx === ex.id ? "Réduire" : "Voir plus de détails"}
                    </button>
                    
                    {/* For print, always show details block visibly but static */}
                    <div className="hidden print-only mt-4 pt-4 border-t border-gray-200">
                      <h4 className="text-sm font-bold mb-1">Détails:</h4>
                      <p className="text-sm text-gray-700">{ex.details}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Feedback Section */}
        {feedback !== "sent" && (
          <div className="mt-16 bg-secondary/30 border border-border rounded-3xl p-8 text-center print:hidden">
            <h3 className="text-2xl font-bold mb-2">Cette séance est-elle utile ?</h3>
            <p className="text-muted-foreground mb-6">Aidez Coach IA à s'améliorer en donnant votre avis.</p>
            
            <div className="flex justify-center gap-4 mb-6">
              <Button 
                className={cn(
                  "w-32 rounded-xl font-semibold transition-all duration-200 hover:-translate-y-0.5",
                  feedback === "yes"
                    ? "bg-green-500 hover:bg-green-600 text-white shadow-lg shadow-green-500/40"
                    : "bg-green-500/10 border border-green-500/40 text-green-500 hover:bg-green-500 hover:text-white hover:shadow-lg hover:shadow-green-500/30"
                )}
                onClick={() => setFeedback("yes")}
              >
                <ThumbsUp className="w-4 h-4 mr-2" /> Oui
              </Button>
              <Button 
                className={cn(
                  "w-32 rounded-xl font-semibold transition-all duration-200 hover:-translate-y-0.5",
                  feedback === "no"
                    ? "bg-red-500 hover:bg-red-600 text-white shadow-lg shadow-red-500/40"
                    : "bg-red-500/10 border border-red-500/40 text-red-500 hover:bg-red-500 hover:text-white hover:shadow-lg hover:shadow-red-500/30"
                )}
                onClick={() => setFeedback("no")}
              >
                <ThumbsDown className="w-4 h-4 mr-2" /> Non
              </Button>
            </div>
            
            {feedback && (
              <div className="max-w-md mx-auto animate-in fade-in slide-in-from-bottom-4">
                <label className="block text-left text-sm font-semibold mb-2 text-muted-foreground uppercase tracking-wider">Suggestions pour améliorer l'outil</label>
                <textarea 
                  className="w-full bg-background border border-border rounded-xl p-4 text-sm mb-4 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  placeholder="Décrivez vos suggestions ici..."
                  rows={3}
                  value={feedbackText}
                  onChange={(e) => setFeedbackText(e.target.value)}
                />
                <Button onClick={handleFeedback} className="w-full rounded-xl">
                  Envoyer mon retour
                </Button>
              </div>
            )}
          </div>
        )}
        
        {feedback === "sent" && (
          <div className="mt-16 bg-primary/10 border border-primary/20 rounded-3xl p-8 text-center print:hidden text-primary">
            <CheckCircle2 className="w-12 h-12 mx-auto mb-4" />
            <h3 className="text-xl font-bold">Merci pour votre retour !</h3>
          </div>
        )}
        
        <div className="mt-8 text-center print:hidden">
          <Button variant="outline" size="lg" className="rounded-xl" onClick={() => setLocation("/create")}>
            🔄 Générer une autre séance
          </Button>
        </div>
      </main>
    </div>
  );
}
