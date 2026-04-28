import { motion } from "motion/react";

export default function About() {
  return (
    <div className="w-full bg-ink text-paper pt-32 pb-24 min-h-screen">
      <div className="container mx-auto px-6 max-w-7xl mt-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mb-24"
        >
          <span className="text-gold text-[10px] tracking-[0.3em] font-light uppercase block mb-4">
            Notre Philosophie
          </span>
          <h1 className="font-serif text-5xl md:text-7xl mb-8 font-light text-white">
            Vision & <span className="italic text-white/50">Avant-Garde</span>
          </h1>
          <p className="font-sans text-paper/60 leading-relaxed font-light text-sm md:text-base">
            Fondée en 2025 à Genève, AVCHAUFFAGE s'impose immédiatement comme la nouvelle référence de l'excellence thermique. Notre trajectoire est dictée par une ambition claire : redéfinir les standards par l'innovation et une stratégie de croissance ciblée.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-32 items-center">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="aspect-[4/3] rounded-sm overflow-hidden border border-gold/30 p-2"
          >
            <img 
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
              alt="Bâtiment d'entreprise suisse" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 opacity-80"
            />
          </motion.div>
          
          <div className="flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-serif text-4xl mb-8 text-white font-light">Expansion & Fusions</h2>
              <div className="flex gap-6">
                <div className="w-[1px] bg-gold/50"></div>
                <div>
                  <p className="font-sans text-paper/60 font-light leading-relaxed mb-6 text-sm">
                    Notre vision dépasse nos propres frontières. Nous avons initié un programme ambitieux de fusions et acquisitions (M&amp;A) visant à consolider les meilleurs artisans et entreprises d'ingénierie sous la bannière AVCHAUFFAGE.
                  </p>
                  <p className="font-sans text-paper/60 font-light leading-relaxed text-sm">
                    Qu'elles soient locales (Suisse Romande, Zurich) ou internationales, nous intégrons les entités qui partagent notre obsession de la perfection et des standards du luxe immobilier.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="border-t border-gold/30 pt-20"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div>
              <div className="font-serif text-4xl md:text-5xl text-white font-light italic mb-4">Vision</div>
              <div className="uppercase tracking-[0.3em] text-[10px] text-gold">Innovation Thermique</div>
            </div>
            <div>
              <div className="font-serif text-4xl md:text-5xl text-white font-light italic mb-4">Précision</div>
              <div className="uppercase tracking-[0.3em] text-[10px] text-gold">Standards Horlogers</div>
            </div>
            <div>
              <div className="font-serif text-4xl md:text-5xl text-white font-light italic mb-4">Excellence</div>
              <div className="uppercase tracking-[0.3em] text-[10px] text-gold">Design & Fiabilité</div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
