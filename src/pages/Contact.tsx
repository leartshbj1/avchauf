import { motion } from "motion/react";
import { ArrowRight, MapPin, Mail, Phone } from "lucide-react";

export default function Contact() {
  return (
    <div className="w-full bg-ink text-paper pt-32 pb-24 min-h-screen">
      <div className="container mx-auto px-6 max-w-7xl mt-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16 md:mb-24"
        >
          <span className="text-gold text-[10px] tracking-[0.3em] font-light uppercase block mb-4">
            Demande d'Étude
          </span>
          <h1 className="font-serif text-5xl md:text-7xl mb-6 font-light text-white">Contact</h1>
          <p className="font-sans text-paper/60 leading-relaxed max-w-2xl font-light">
            Discutons de vos projets les plus ambitieux. Notre équipe vous accueille sur rendez-vous à Genève.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <form className="flex flex-col gap-12" onSubmit={(e) => e.preventDefault()}>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="group"
              >
                <label className="block text-[10px] uppercase tracking-[0.2em] mb-4 text-white/50">Nom complet</label>
                <input 
                  type="text" 
                  className="w-full bg-transparent border-b border-gold/30 py-3 outline-none focus:border-gold transition-colors font-serif text-xl text-white placeholder-white/20"
                  placeholder="Jean Dupont"
                />
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="group"
              >
                <label className="block text-[10px] uppercase tracking-[0.2em] mb-4 text-white/50">Email</label>
                <input 
                  type="email" 
                  className="w-full bg-transparent border-b border-gold/30 py-3 outline-none focus:border-gold transition-colors font-serif text-xl text-white placeholder-white/20"
                  placeholder="jean@entreprise.com"
                />
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="group"
              >
                <label className="block text-[10px] uppercase tracking-[0.2em] mb-4 text-white/50">Message</label>
                <textarea 
                  rows={4}
                  className="w-full bg-transparent border-b border-gold/30 py-3 outline-none focus:border-gold transition-colors font-serif text-xl text-white resize-none placeholder-white/20"
                  placeholder="Décrivez votre projet..."
                />
              </motion.div>
              <motion.button 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="flex items-center gap-4 bg-transparent border border-gold/30 text-white px-8 py-4 text-[10px] uppercase tracking-[0.2em] hover:bg-gold hover:text-ink transition-colors duration-300 w-fit"
              >
                <span>Envoyer le message</span>
                <ArrowRight className="w-3 h-3" />
              </motion.button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col gap-12"
          >
            <div className="bg-ink-light border border-gold/10 p-10 md:p-14 rounded-sm flex flex-col gap-8 h-full">
              <h2 className="font-serif text-3xl mb-4 font-light text-white">Bureau de Genève</h2>
              
              <div className="flex gap-4 items-start">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-1" />
                <div>
                  <p className="font-sans font-light text-white/50 uppercase tracking-[0.2em] text-[10px] mb-2">Siège Social</p>
                  <p className="font-light text-paper/80 font-serif text-xl">Avenue d'Aïre 7</p>
                  <p className="font-light text-paper/80 font-serif text-xl">1203 Genève, Suisse</p>
                </div>
              </div>

              <div className="flex gap-4 items-center">
                <Mail className="w-4 h-4 text-gold shrink-0" />
                <a href="mailto:info@av-chauffage.com" className="font-light text-paper/80 font-serif text-xl hover:text-gold transition-colors cursor-pointer">info@av-chauffage.com</a>
              </div>

              <div className="flex gap-4 items-center">
                <Phone className="w-4 h-4 text-gold shrink-0" />
                <a href="tel:+41783391722" className="font-light text-paper/80 font-serif text-xl hover:text-gold transition-colors cursor-pointer">+41 78 339 17 22</a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
