import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const services = [
  {
    id: "01",
    title: "Chauffage & Sanitaire",
    description: "Des installations de pointe alliant performance énergétique, durabilité et design. Nous concevons des systèmes thermiques silencieux et invisibles pour les résidences de luxe et locaux commerciaux exigeants.",
    image: "/regenerated_image_1777393738108.png"
  },
  {
    id: "02",
    title: "Facility Management",
    description: "Maintenance globale de bâtiments prestigieux. Notre équipe assure une surveillance proactive et une gestion optimisée de vos infrastructures, garantissant leur longévité et un accompagnement 24/7.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "03",
    title: "Rénovation Complète",
    description: "Modernisation énergétique et restructuration complète. De l'audit initial à la remise des clés, nous transformons des propriétés existantes en modèles d'efficacité thermique et de raffinement.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
  }
];

export default function Services() {
  return (
    <div className="w-full bg-ink text-paper pt-32 pb-24 min-h-screen">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-24 md:flex items-end justify-between border-b border-gold/30 pb-12"
        >
          <div className="max-w-2xl mt-12">
            <span className="text-gold text-[10px] tracking-[0.3em] font-light uppercase block mb-4">
              Piliers d'intervention
            </span>
            <h1 className="font-serif text-5xl md:text-7xl mb-6 text-white font-light font-serif">Notre Expertise</h1>
            <p className="font-sans text-paper/60 font-light leading-relaxed">
              Une maîtrise technique transversale au service de propriétés d'exception.
            </p>
          </div>
        </motion.div>

        <div className="flex flex-col gap-32">
          {services.map((service, index) => (
            <motion.div 
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className={`flex flex-col ${index % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-12 lg:gap-24 items-center`}
            >
              <div className="w-full md:w-1/2 relative group">
                <div className="aspect-[4/5] overflow-hidden rounded-sm border border-gold/20 relative">
                  <div className="absolute inset-0 bg-ink/40 z-10 transition-opacity duration-700 group-hover:opacity-0 mix-blend-multiply"></div>
                  <motion.div 
                    initial={{ scale: 1.2 }}
                    whileInView={{ scale: 1 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    viewport={{ once: true }}
                    className="w-full h-full"
                  >
                    <img 
                      src={service.image} 
                      alt={service.title} 
                      className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110 opacity-70 group-hover:opacity-100" 
                    />
                  </motion.div>
                </div>
              </div>
              <div className="w-full md:w-1/2 flex flex-col justify-center relative z-20">
                <h2 className="font-serif text-4xl lg:text-5xl mb-6 font-light text-white">{service.title}</h2>
                <p className="font-sans text-paper/60 font-light leading-relaxed mb-8 text-sm md:text-base">
                  {service.description}
                </p>
                <Link to="/contact" className="inline-flex items-center gap-4 uppercase tracking-[0.2em] text-[10px] text-white hover:text-gold transition-colors pb-1 w-fit border-b border-gold/30">
                  Demander une consultation <ArrowUpRight className="w-3 h-3" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
