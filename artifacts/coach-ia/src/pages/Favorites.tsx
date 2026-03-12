import { Link, useLocation } from "wouter";
import { Header } from "../components/layout/Header";
import { useStore } from "../store/useStore";
import { Button } from "../components/ui/button";
import { Trash2, Calendar, Activity, Waves, Clock, Users } from "lucide-react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";

export default function Favorites() {
  const [, setLocation] = useLocation();
  const { favorites, removeFavorite, setActiveSession } = useStore();

  const handleOpen = (session: any) => {
    setActiveSession(session);
    setLocation("/session");
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="mb-10">
          <h1 className="text-4xl font-black font-display mb-4">Mes Séances Sauvegardées</h1>
          <p className="text-muted-foreground text-lg">Retrouvez toutes vos créations Coach IA ici.</p>
        </div>

        {favorites.length === 0 ? (
          <div className="bg-card border border-dashed border-border rounded-3xl p-12 text-center flex flex-col items-center justify-center min-h-[400px]">
            <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mb-6">
              <Calendar className="w-10 h-10 text-muted-foreground" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Aucune séance sauvegardée</h2>
            <p className="text-muted-foreground mb-8 max-w-md">
              Générez votre première séance d'entraînement personnalisée et sauvegardez-la pour y accéder plus tard.
            </p>
            <Button size="lg" onClick={() => setLocation("/create")} className="rounded-xl">
              Créer une séance
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {favorites.map((session) => (
              <div 
                key={session.id} 
                className="bg-card border border-border rounded-2xl p-6 hover:shadow-lg hover:border-primary/30 transition-all group flex flex-col"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${session.params.sport === 'football' ? 'bg-green-500/10' : 'bg-blue-500/10'}`}>
                      {session.params.sport === 'football' ? (
                        <Activity className="w-5 h-5 text-green-500" />
                      ) : (
                        <Waves className="w-5 h-5 text-blue-500" />
                      )}
                    </div>
                    <div>
                      <h3 className="font-bold capitalize">{session.params.sport}</h3>
                      <p className="text-xs text-muted-foreground">
                        {format(new Date(session.createdAt), "dd MMM yyyy 'à' HH:mm", { locale: fr })}
                      </p>
                    </div>
                  </div>
                  <button 
                    onClick={(e) => { e.stopPropagation(); removeFavorite(session.id); }}
                    className="text-muted-foreground hover:text-destructive p-2 opacity-0 group-hover:opacity-100 transition-opacity"
                    title="Supprimer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="bg-background rounded-lg p-3 border border-border flex flex-col justify-center">
                    <span className="text-xs text-muted-foreground flex items-center gap-1"><Clock className="w-3 h-3"/> Durée</span>
                    <span className="font-semibold">{session.params.duration} min</span>
                  </div>
                  <div className="bg-background rounded-lg p-3 border border-border flex flex-col justify-center">
                    <span className="text-xs text-muted-foreground flex items-center gap-1"><Users className="w-3 h-3"/> Joueurs</span>
                    <span className="font-semibold">{session.params.players}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1 mb-6 flex-grow">
                  {session.params.objectives.slice(0, 3).map(obj => (
                    <span key={obj} className="text-xs px-2 py-1 bg-muted rounded text-foreground">{obj}</span>
                  ))}
                  {session.params.objectives.length > 3 && (
                    <span className="text-xs px-2 py-1 bg-muted rounded text-muted-foreground">+{session.params.objectives.length - 3}</span>
                  )}
                </div>

                <Button 
                  onClick={() => handleOpen(session)}
                  className="w-full rounded-xl"
                  variant="secondary"
                >
                  Ouvrir la séance
                </Button>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
