import { useState, useEffect } from "react";
import { ArrowUp, MessageCircle } from "lucide-react";
import { cn } from "../lib/utils";

export function FloatingActions() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    // If using lenis, we can rely on standard scrollTo since it might hook into it, 
    // or just trigger standard scrolling which lenis handles if configured properly.
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
      {/* Scroll to top button */}
      <button
        onClick={scrollToTop}
        className={cn(
          "w-12 h-12 bg-ink border border-gold/30 rounded-full flex items-center justify-center text-gold hover:bg-gold hover:text-ink transition-all duration-300 shadow-lg",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8 pointer-events-none"
        )}
        aria-label="Remonter en haut"
      >
        <ArrowUp className="w-5 h-5" />
      </button>

      {/* WhatsApp button */}
      <a
        href="https://wa.me/41783391722"
        target="_blank"
        rel="noopener noreferrer"
        className="w-12 h-12 bg-[#25D366] text-white rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300 shadow-lg shadow-[#25D366]/20"
        aria-label="Contact WhatsApp"
      >
        <MessageCircle className="w-6 h-6" />
      </a>
    </div>
  );
}
