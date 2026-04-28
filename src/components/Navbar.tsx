import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";
import { cn } from "../lib/utils";

const navLinks = [
  { name: "Accueil", path: "/" },
  { name: "Services", path: "/services" },
  { name: "À Propos", path: "/about" },
  { name: "Contact", path: "/contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 w-full z-50 transition-all duration-500",
          isScrolled
            ? "bg-ink/80 backdrop-blur-md border-b border-gold/30 py-4"
            : "bg-transparent py-8"
        )}
      >
        <div className="flex justify-between items-center px-6 md:px-12">
          <Link to="/" className="flex flex-col">
            <span className="text-2xl font-serif tracking-[0.2em] font-light uppercase text-white hover:text-gold transition-colors">AVCHAUFFAGE</span>
            <span className="text-[10px] tracking-[0.4em] text-gold uppercase mt-1 hidden md:block">Genève • Excellence Thermique</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex flex-1 justify-center gap-10 text-[11px] uppercase tracking-[0.2em] font-light">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={cn(
                  "hover:text-white transition-colors relative group",
                  location.pathname === link.path ? "text-gold" : "text-white/70"
                )}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="hidden md:block">
            <Link to="/contact" className="border border-gold/30 px-6 py-2 text-[10px] uppercase tracking-[0.2em] text-paper hover:bg-gold hover:text-ink transition-all">
              Prendre RDV
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-paper hover:text-gold transition-colors"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Ouvrir le menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 bg-ink flex flex-col items-center justify-center"
          >
            <button
              className="absolute top-6 right-6 text-paper hover:text-gold p-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              <X className="w-8 h-8" />
            </button>
            <nav className="flex flex-col items-center gap-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
                >
                  <Link
                    to={link.path}
                    className="font-serif text-4xl tracking-widest text-paper hover:text-gold transition-colors"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="absolute bottom-10 left-0 right-0 text-center"
            >
              <p className="text-sm text-white/50 tracking-widest font-serif">
                L'EXCELLENCE THERMIQUE
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
