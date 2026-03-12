import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card mt-auto print:hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="font-display font-bold text-lg text-muted-foreground">
              Coach IA
            </span>
          </div>
          
          <div className="text-sm text-muted-foreground">
            L'intelligence artificielle au service des coachs sportifs.
          </div>
          
          <div className="text-sm font-medium text-foreground bg-secondary px-4 py-2 rounded-full shadow-sm border border-border">
            Built by <span className="text-primary font-bold">Imad</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
