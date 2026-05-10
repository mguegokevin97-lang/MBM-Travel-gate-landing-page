"use client";

import { motion } from "framer-motion";
import { Search, FileCheck, Stamp, PlaneTakeoff, Home } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Analyse du Profil",
    description: "Évaluation de votre dossier académique et définition de votre projet d'études selon vos ambitions et votre budget."
  },
  {
    icon: FileCheck,
    title: "Admission Universitaire",
    description: "Constitution du dossier, choix des établissements, lettres de motivation et soumission des candidatures."
  },
  {
    icon: Stamp,
    title: "Procédure Consulaire",
    description: "Préparation du dossier financier, simulation d'entretien et demande de visa étudiant."
  },
  {
    icon: PlaneTakeoff,
    title: "Préparation au Départ",
    description: "Briefing pré-départ, réservation de billets d'avion et conseils pratiques pour votre nouvelle vie."
  },
  {
    icon: Home,
    title: "Accueil & Installation",
    description: "Accueil à l'aéroport, aide au logement, ouverture de compte bancaire et démarches administratives locales."
  }
];

export function Process() {
  return (
    <section id="processus" className="py-24 bg-white dark:bg-[#08182B] overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-brand-glacier font-semibold tracking-wider uppercase text-sm">Comment ça marche ?</span>
          <h2 className="text-3xl md:text-5xl font-heading font-extrabold mt-3 mb-6 tracking-tight">
            Votre réussite en <span className="text-brand-or">5 étapes</span>
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-base md:text-lg">
            Un processus clair, transparent et éprouvé pour transformer votre rêve d'étudier à l'étranger en réalité.
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Desktop connecting line */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-gray-100 dark:bg-white/5 -translate-y-1/2" />
          
          {/* Mobile connecting line */}
          <div className="md:hidden absolute top-0 left-[35px] w-1 h-full bg-gray-100 dark:bg-white/5" />

          <div className="flex flex-col md:flex-row justify-between gap-12 md:gap-4 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="flex md:flex-col items-start md:items-center relative"
              >
                {/* Number indicator / Icon */}
                <div className="relative shrink-0">
                  <div className="w-[70px] h-[70px] rounded-full bg-white dark:bg-brand-onyx border-4 border-gray-50 dark:border-brand-nuit flex items-center justify-center shadow-lg relative z-10 group transition-all duration-300 hover:scale-110 hover:border-brand-glacier">
                    <step.icon className="w-8 h-8 text-brand-profond dark:text-brand-glacier" />
                  </div>
                  {/* Step number badge */}
                  <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-brand-or text-brand-nuit font-bold text-xs flex items-center justify-center z-20 shadow-sm">
                    {index + 1}
                  </div>
                </div>

                {/* Content */}
                <div className="ml-6 md:ml-0 md:mt-8 md:text-center flex-1">
                  <h3 className="text-xl font-heading font-bold mb-2 tracking-tight text-brand-nuit dark:text-white group-hover:text-brand-glacier transition-colors duration-300">
                    {step.title}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
