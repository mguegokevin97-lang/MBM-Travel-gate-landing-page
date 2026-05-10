"use client";

import { Shield, Award, CheckCircle, Globe } from "lucide-react";

const trustFeatures = [
  {
    icon: Shield,
    title: "Sécurité & Fiabilité",
    description: "Des procédures transparentes et sécurisées à chaque étape de votre projet.",
  },
  {
    icon: Award,
    title: "Expertise Premium",
    description: "Une équipe d'experts dédiée pour maximiser vos chances d'admission et de visa.",
  },
  {
    icon: Globe,
    title: "Réseau International",
    description: "Des partenariats solides avec des établissements prestigieux à travers le monde.",
  },
  {
    icon: CheckCircle,
    title: "Accompagnement A-Z",
    description: "De l'orientation initiale jusqu'à votre installation complète dans le pays d'accueil.",
  },
];

export function Trust() {
  return (
    <section className="py-20 bg-gray-50 dark:bg-brand-onyx border-b border-gray-200 dark:border-white/5">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
            Pourquoi choisir <span className="text-brand-glacier">MBM Travel Gate</span> ?
          </h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Nous ne faisons pas que traiter des dossiers. Nous construisons des ponts vers votre avenir avec rigueur, excellence et dévouement.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {trustFeatures.map((feature, index) => (
            <div 
              key={index} 
              className="bg-white dark:bg-white/5 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-white/10 hover:shadow-md transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-xl bg-brand-nuit/5 dark:bg-brand-glacier/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="w-7 h-7 text-brand-profond dark:text-brand-glacier" />
              </div>
              <h3 className="text-xl font-heading font-semibold mb-3">{feature.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
