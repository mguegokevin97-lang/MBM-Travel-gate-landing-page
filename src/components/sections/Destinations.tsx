"use client";

import { useState, useRef } from "react";
import { motion, useScroll, AnimatePresence } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import { buttonVariants, Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Image from "next/image";

const destinations = [
  {
    name: "France",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1000&auto=format&fit=crop",
    description: "L'excellence académique au cœur de l'Europe. Un patrimoine culturel riche et un système éducatif de renommée mondiale.",
    features: ["Grandes Écoles", "Bourses d'études", "Aides au logement (CAF)"],
    procedure: [
      "Inscription sur Campus France et choix des formations",
      "Préparation et passage des tests de langue (TCF/DELF)",
      "Entretien pédagogique Campus France",
      "Réception des accords d'admission",
      "Demande de visa étudiant (VLS-TS) et recherche de logement"
    ]
  },
  {
    name: "Canada",
    image: "https://images.unsplash.com/photo-1517935706615-2717063c2225?q=80&w=1000&auto=format&fit=crop",
    description: "Une qualité de vie exceptionnelle et des opportunités professionnelles post-diplôme attractives.",
    features: ["Environnement bilingue", "Permis de travail", "Immigration facilitée"],
    procedure: [
      "Demande d'admission auprès d'un établissement d'enseignement désigné (EED)",
      "Réception de la lettre d'acceptation officielle",
      "Demande de Certificat d'acceptation du Québec (CAQ) si études au Québec",
      "Demande de permis d'études fédéral",
      "Données biométriques et visite médicale"
    ]
  },
  {
    name: "Belgique",
    image: "https://images.unsplash.com/photo-1534068305886-df414cd918ce?q=80&w=1000&auto=format&fit=crop",
    description: "Un hub européen dynamique avec des universités prestigieuses et un coût de la vie abordable.",
    features: ["Au cœur de l'Europe", "Frais de scolarité abordables", "Multiculturel"],
    procedure: [
      "Demande d'équivalence du diplôme de fin d'études secondaires",
      "Demande d'admission auprès de l'université ou haute école",
      "Paiement des frais de scolarité et réception de l'autorisation d'inscription",
      "Preuve de moyens de subsistance (garant ou compte bloqué)",
      "Demande de visa d'études (Article 58) à l'ambassade"
    ]
  },
  {
    name: "États-Unis",
    image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=1000&auto=format&fit=crop",
    description: "Les campus les plus innovants du monde. Une expérience étudiante incomparable et des diplômes valorisés.",
    features: ["Campus de classe mondiale", "Flexibilité académique", "Réseau global"],
    procedure: [
      "Passage des tests requis (TOEFL/IELTS, SAT/ACT)",
      "Candidature universitaire et acceptation",
      "Réception du formulaire I-20 de l'université",
      "Paiement des frais SEVIS I-901",
      "Demande de visa F-1 et entretien à l'ambassade"
    ]
  }
];

export function Destinations() {
  const containerRef = useRef(null);
  const [selectedDestination, setSelectedDestination] = useState<typeof destinations[0] | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const customEase: [number, number, number, number] = [0.16, 1, 0.3, 1];

  return (
    <section ref={containerRef} id="destinations" className="py-24 bg-gray-50 dark:bg-brand-onyx overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-brand-glacier font-semibold tracking-wider uppercase text-sm">Où étudier ?</span>
            <h2 className="text-3xl md:text-5xl font-heading font-extrabold mt-3 tracking-tight">
              Des destinations de <span className="text-brand-glacier">premier choix</span>
            </h2>
          </div>
          <Button variant="outline" className="hidden md:flex items-center rounded-full border-gray-300 dark:border-white/10 hover:bg-brand-nuit hover:text-white dark:hover:bg-white dark:hover:text-brand-nuit transition-all duration-300 hover:-translate-y-1 group">
            Voir toutes les destinations
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {destinations.map((dest, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.15, ease: customEase }}
              className="group relative rounded-3xl overflow-hidden h-[400px] md:h-[500px]"
            >
              {/* Background Image using next/image */}
              <div className="absolute inset-0 transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110">
                <Image
                  src={dest.image}
                  alt={dest.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-nuit via-brand-nuit/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
              
              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <h3 className="text-3xl md:text-4xl font-heading font-extrabold text-white mb-3 translate-y-6 group-hover:translate-y-0 transition-transform duration-500 tracking-tight">
                  {dest.name}
                </h3>
                
                <div className="opacity-100 translate-y-0 md:opacity-0 md:translate-y-8 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 md:delay-100">
                  <p className="text-white/80 mb-5 max-w-md line-clamp-2 text-sm leading-relaxed font-light">
                    {dest.description}
                  </p>
                  
                  <ul className="flex flex-wrap gap-2 mb-6">
                    {dest.features.map((feature, i) => (
                      <li key={i} className="text-[10px] uppercase tracking-wider font-semibold bg-white/10 text-white backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  <Button 
                    onClick={() => setSelectedDestination(dest)}
                    className="rounded-full bg-brand-or hover:bg-brand-or/90 text-brand-nuit w-full sm:w-auto transition-transform hover:scale-105 group/btn shadow-[0_0_15px_rgba(212,175,55,0.3)]"
                  >
                    Découvrir
                    <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <Button variant="outline" className="mt-8 w-full md:hidden flex items-center justify-center rounded-full border-gray-300 dark:border-white/20">
          Voir toutes les destinations
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>

      <AnimatePresence>
        {selectedDestination && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedDestination(null)}
              className="absolute inset-0 bg-brand-nuit/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-white dark:bg-brand-onyx rounded-3xl overflow-hidden shadow-2xl z-10 max-h-[90vh] flex flex-col"
            >
              <div className="relative h-48 md:h-64 w-full shrink-0">
                <Image src={selectedDestination.image} alt={selectedDestination.name} fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-nuit/90 to-transparent" />
                <button 
                  onClick={() => setSelectedDestination(null)}
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white backdrop-blur-md transition-colors"
                >
                  <X size={20} />
                </button>
                <h3 className="absolute bottom-6 left-6 md:left-8 text-3xl md:text-4xl font-heading font-extrabold text-white">
                  Étudier en {selectedDestination.name}
                </h3>
              </div>
              <div className="p-6 md:p-8 overflow-y-auto flex-1">
                <h4 className="text-xl font-heading font-bold text-brand-nuit dark:text-white mb-6">
                  Procédure d'admission pas à pas
                </h4>
                <ul className="space-y-4">
                  {selectedDestination.procedure.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-4">
                      <div className="w-8 h-8 rounded-full bg-brand-glacier/10 text-brand-glacier flex items-center justify-center shrink-0 font-bold text-sm">
                        {idx + 1}
                      </div>
                      <p className="text-gray-700 dark:text-gray-300 mt-1">{step}</p>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 pt-6 border-t border-gray-100 dark:border-white/10 flex justify-end">
                  <a 
                    href="https://wa.me/33758440092" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className={cn(buttonVariants(), "rounded-full bg-brand-or hover:bg-brand-or/90 text-brand-nuit font-bold px-6")}
                  >
                    Démarrer cette procédure
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
