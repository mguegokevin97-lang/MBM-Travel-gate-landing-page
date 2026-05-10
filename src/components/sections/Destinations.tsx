"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

const destinations = [
  {
    name: "France",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1000&auto=format&fit=crop",
    description: "L'excellence académique au cœur de l'Europe. Un patrimoine culturel riche et un système éducatif de renommée mondiale.",
    features: ["Grandes Écoles", "Bourses d'études", "Aides au logement (CAF)"]
  },
  {
    name: "Canada",
    image: "https://images.unsplash.com/photo-1517935706615-2717063c2225?q=80&w=1000&auto=format&fit=crop",
    description: "Une qualité de vie exceptionnelle et des opportunités professionnelles post-diplôme attractives.",
    features: ["Environnement bilingue", "Permis de travail", "Immigration facilitée"]
  },
  {
    name: "Belgique",
    image: "https://images.unsplash.com/photo-1550504505-1a221f7dbbe0?q=80&w=1000&auto=format&fit=crop",
    description: "Un hub européen dynamique avec des universités prestigieuses et un coût de la vie abordable.",
    features: ["Au cœur de l'Europe", "Frais de scolarité abordables", "Multiculturel"]
  },
  {
    name: "États-Unis",
    image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=1000&auto=format&fit=crop",
    description: "Les campus les plus innovants du monde. Une expérience étudiante incomparable et des diplômes valorisés.",
    features: ["Campus de classe mondiale", "Flexibilité académique", "Réseau global"]
  }
];

export function Destinations() {
  const containerRef = useRef(null);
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
                
                <div className="opacity-0 translate-y-8 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-100">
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
                  
                  <Button className="rounded-full bg-brand-or hover:bg-brand-or/90 text-brand-nuit w-full sm:w-auto transition-transform hover:scale-105 group/btn shadow-[0_0_15px_rgba(212,175,55,0.3)]">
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
    </section>
  );
}
