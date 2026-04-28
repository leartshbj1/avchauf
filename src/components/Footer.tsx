import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="border-t border-gold/30 bg-ink pt-20 pb-10">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2 flex flex-col">
            <span className="text-2xl font-serif tracking-[0.2em] font-light uppercase text-white mb-2">AVCHAUFFAGE</span>
            <span className="text-[10px] tracking-[0.4em] text-gold uppercase mb-6">Genève • Excellence Thermique</span>
            <p className="text-paper/50 font-light max-w-sm font-sans leading-relaxed text-sm">
              L'excellence thermique au cœur de Genève. Spécialistes en ingénierie, facility management et rénovation de prestige.
            </p>
          </div>
          <div>
            <h3 className="text-[10px] uppercase tracking-[0.2em] mb-6 text-white/50">Navigation</h3>
            <ul className="flex flex-col gap-4 text-paper/80 font-light text-sm">
              <li><Link to="/" className="hover:text-gold transition-colors block">Accueil</Link></li>
              <li><Link to="/services" className="hover:text-gold transition-colors block">Services</Link></li>
              <li><Link to="/about" className="hover:text-gold transition-colors block">Vision</Link></li>
              <li><Link to="/contact" className="hover:text-gold transition-colors block">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-[10px] uppercase tracking-[0.2em] mb-6 text-white/50">Bureau</h3>
            <ul className="flex flex-col gap-2 text-paper/80 font-light text-sm">
              <li>Avenue d'Aïre 7</li>
              <li>1203 Genève • Switzerland</li>
              <li className="mt-6">
                <Link to="/contact" className="text-[10px] tracking-[0.2em] uppercase text-gold hover:text-white transition-colors border-b border-gold/30 pb-1">
                  Prendre RDV &rarr;
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center border-t border-gold/10 pt-8 text-[10px] text-white/30 tracking-[0.2em] uppercase">
          <p>&copy; {new Date().getFullYear()} AVCHAUFFAGE. Tous droits réservés.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link to="#" className="hover:text-white transition-colors">Mentions Légales</Link>
            <Link to="#" className="hover:text-white transition-colors">Confidentialité</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
