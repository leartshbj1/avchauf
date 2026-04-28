import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section ref={heroRef} className="relative h-screen w-full overflow-hidden flex items-center bg-ink">
        <div className="container relative z-10 mx-auto px-6 md:px-12 flex items-center h-full pt-20">
          
          {/* Text Content */}
          <div className="w-full lg:w-1/2 z-10 flex flex-col justify-center">
            <div className="overflow-hidden mb-4">
              <motion.span
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="text-gold text-sm tracking-[0.3em] font-light uppercase block"
              >
                L'Art de la Thermique Haute-Couture
              </motion.span>
            </div>
            
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-serif font-light leading-none mb-8 text-white">
              <div className="overflow-hidden py-1">
                <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}>
                  L'Excellence
                </motion.div>
              </div>
              <div className="overflow-hidden py-1">
                <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}>
                  <span className="italic">au cœur</span>
                </motion.div>
              </div>
              <div className="overflow-hidden py-1">
                <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}>
                  de Genève
                </motion.div>
              </div>
            </h1>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
            >
              <p className="max-w-md text-sm text-paper/60 leading-relaxed font-light mb-12">
                Spécialiste de l'ingénierie thermique de luxe, AVCHAUFFAGE fusionne technologie de pointe et design pour des intérieurs d'exception. De l'Avenue d'Aïre à l'international.
              </p>
              <div className="flex items-center gap-6">
                <div className="h-[1px] w-12 bg-gold"></div>
                <Link to="/services" className="text-[10px] text-white hover:text-gold transition-colors tracking-[0.3em] uppercase">
                  Découvrir l'expérience
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Visual Placeholder (Right Side) */}
          <motion.div 
            style={{ y }}
            className="hidden lg:block w-1/2 h-full absolute right-0 top-0 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-l from-transparent to-ink z-10 pointer-events-none"></div>
            <div className="w-full h-full bg-gradient-to-br from-gold to-gold-dark opacity-20 blur-3xl rounded-full scale-150 absolute -right-1/4 top-1/4"></div>
            
            <div className="relative w-full h-full flex items-center justify-center p-20 mt-16">
              <div className="w-full h-[500px] border border-gold/30 relative overflow-hidden group">
                <img 
                  src="https://images.unsplash.com/photo-1600607686527-6fb886090705?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                  alt="Intérieur design"
                  className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-ink/50"></div>
                
                {/* Abstract architectural lines */}
                <div className="absolute top-1/4 left-0 w-full h-[1px] bg-gold opacity-30"></div>
                <div className="absolute top-2/4 left-0 w-full h-[1px] bg-gold opacity-30"></div>
                <div className="absolute top-0 left-1/3 w-[1px] h-full bg-gold opacity-30"></div>
                
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-32 h-32 border border-gold rotate-45 opacity-40"></div>
                </div>
                <div className="absolute bottom-8 left-8 text-white font-serif italic text-3xl z-20">
                  Rénovation <br/> de Prestige
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-20 bg-ink relative z-20 border-t border-gold/30">
        <div className="mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24 max-w-7xl mx-auto pt-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-serif text-4xl leading-tight md:text-5xl mb-8 font-light text-white">Un confort absolu, <br /><span className="italic text-white/50">sans compromis.</span></h2>
              <p className="text-paper/60 font-light leading-relaxed mb-6 font-sans text-sm">
                Installés à l'Avenue d'Aïre 7, nous sommes les maîtres d'œuvre de votre confort. De l'installation sanitaire de pointe au chauffage intelligent, jusqu'au facility management de grands ensembles, nous façonnons des environnements où l'excellence est la norme.
              </p>
              <Link to="/about" className="inline-flex items-center gap-2 text-gold hover:text-white transition-colors tracking-widest uppercase text-[10px] mt-4">
                Notre Vision <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative aspect-square md:aspect-[3/4]"
            >
              <div className="absolute inset-4 border border-gold/30 z-10 rounded-t-full" />
              <img 
                src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Détail architectural" 
                className="w-full h-full object-cover rounded-t-full opacity-60"
              />
            </motion.div>
          </div>

          {/* Service Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-gold/30 mt-20">
            <Link to="/services" className="border-b md:border-b-0 md:border-r border-gold/30 p-8 md:p-12 flex flex-col justify-between group hover:bg-ink-light transition-all min-h-[250px]">
              <span className="text-[10px] tracking-[0.2em] text-gold uppercase">01. Chauffage & Sanitaire</span>
              <p className="text-xs text-paper/60 leading-relaxed font-light mt-4 mb-8">Solutions d'ingénierie de précision pour résidences privées et espaces professionnels.</p>
              <span className="text-[10px] uppercase tracking-[0.1em] text-white/50 group-hover:text-white transition-colors">En savoir plus →</span>
            </Link>
            <Link to="/services" className="border-b md:border-b-0 md:border-r border-gold/30 p-8 md:p-12 flex flex-col justify-between group hover:bg-ink-light transition-all min-h-[250px]">
              <span className="text-[10px] tracking-[0.2em] text-gold uppercase">02. Facility Management</span>
              <p className="text-xs text-paper/60 leading-relaxed font-light mt-4 mb-8">Maintenance globale prédictive et gestion technique de bâtiments à haute valeur.</p>
              <span className="text-[10px] uppercase tracking-[0.1em] text-white/50 group-hover:text-white transition-colors">En savoir plus →</span>
            </Link>
            <Link to="/services" className="p-8 md:p-12 flex flex-col justify-between group hover:bg-ink-light transition-all min-h-[250px]">
              <span className="text-[10px] tracking-[0.2em] text-gold uppercase">03. Modernisation Énergétique</span>
              <p className="text-xs text-paper/60 leading-relaxed font-light mt-4 mb-8">Audit et rénovation complète pour une transition vers le luxe durable.</p>
              <span className="text-[10px] uppercase tracking-[0.1em] text-white/50 group-hover:text-white transition-colors">En savoir plus →</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
