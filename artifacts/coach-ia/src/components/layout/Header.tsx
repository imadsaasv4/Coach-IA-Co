import { Link, useLocation } from "wouter";
import { useStore } from "../../store/useStore";
import { Dumbbell, Sun, Moon, Menu, X, Waves, Activity } from "lucide-react";
import { Button } from "../ui/button";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export function Header() {
  const [location, setLocation] = useLocation();
  const { theme, setTheme } = useStore();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Update HTML class for dark mode
  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove("light", "dark");
    root.classList.add(theme);
  }, [theme]);

  const navLinks = [
    { name: "Accueil", path: "/" },
    { name: "Favoris", path: "/favorites" },
  ];

  return (
    <header 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 print:hidden",
        isScrolled ? "bg-background/90 backdrop-blur-md border-b border-border shadow-sm dark:bg-background/90 dark:backdrop-blur-md" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div className="flex-shrink-0 cursor-pointer" onClick={() => setLocation("/")}>
            <div className="flex items-center gap-2.5 group">
              <div className="relative p-2 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 shadow-lg shadow-primary/10 group-hover:shadow-primary/25 group-hover:border-primary/30 transition-all duration-300">
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary/20 to-transparent opacity-80" />
                <Activity className="relative w-5 h-5 text-primary drop-shadow-[0_0_6px_rgba(34,197,94,0.6)]" />
              </div>
              <span className="font-display font-bold text-xl tracking-tight">
                Coach <span className="text-primary drop-shadow-[0_0_8px_rgba(34,197,94,0.4)]">IA</span>
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link key={link.path} href={link.path} className={cn(
                "text-sm font-medium transition-colors hover:text-primary",
                location === link.path ? "text-foreground font-bold" : "text-muted-foreground"
              )}>
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="rounded-full text-muted-foreground hover:text-foreground"
            >
              {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </Button>
            
            <Button 
              onClick={() => setLocation("/create")}
              className="rounded-full font-semibold shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all"
            >
              Générer une séance
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            >
              {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </Button>
            <button 
              className="text-foreground p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 right-0 bg-background border-b border-border shadow-xl p-4 flex flex-col gap-4 animate-in slide-in-from-top-2">
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              href={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                "p-3 rounded-lg text-base font-medium",
                location === link.path ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted"
              )}
            >
              {link.name}
            </Link>
          ))}
          <Button 
            onClick={() => {
              setLocation("/create");
              setMobileMenuOpen(false);
            }}
            className="w-full mt-2"
          >
            Générer une séance
          </Button>
        </div>
      )}
    </header>
  );
}
