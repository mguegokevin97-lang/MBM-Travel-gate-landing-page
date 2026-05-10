"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const pricingPlans = [
  {
    name: "Standard",
    description: "L'essentiel pour démarrer votre projet d'études sereinement.",
    price: "Sur devis",
    features: [
      { name: "Analyse du profil", included: true },
      { name: "Orientation académique", included: true },
      { name: "Procédure d'admission (3 choix)", included: true },
      { name: "Assistance Visa basique", included: true },
      { name: "Assistance Campus France", included: true },
      { name: "Recherche de logement", included: false },
      { name: "Accueil à l'aéroport", included: false },
      { name: "Démarches d'installation (Banque, etc.)", included: false },
    ],
    popular: false,
    buttonVariant: "outline" as const,
  },
  {
    name: "Premium",
    description: "L'accompagnement VIP de A à Z pour une tranquillité d'esprit totale.",
    price: "Sur devis",
    features: [
      { name: "Analyse approfondie du profil", included: true },
      { name: "Orientation académique illimitée", included: true },
      { name: "Procédure d'admission (Choix illimités)", included: true },
      { name: "Assistance Visa prioritaire & Simulation", included: true },
      { name: "Assistance Campus France VIP", included: true },
      { name: "Recherche de logement garantie", included: true },
      { name: "Accueil VIP à l'aéroport", included: true },
      { name: "Démarches d'installation complètes", included: true },
    ],
    popular: true,
    buttonVariant: "default" as const,
  }
];

export function Pricing() {
  return (
    <section id="packs" className="py-24 bg-gray-50 dark:bg-brand-onyx">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-glacier font-semibold tracking-wider uppercase text-sm">Nos Packs</span>
          <h2 className="text-3xl md:text-5xl font-heading font-extrabold mt-3 mb-6 tracking-tight">
            Des formules adaptées à <span className="text-brand-or">vos besoins</span>
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-base md:text-lg">
            Choisissez le niveau d'accompagnement qui correspond le mieux à vos attentes et à votre budget.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto items-center">
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className={`relative ${plan.popular ? 'md:-mt-4 md:mb-4 z-10' : 'mt-4'}`}
            >
              <Card 
                className={`h-full flex flex-col transition-all duration-300 ${
                  plan.popular 
                    ? 'border-brand-or shadow-2xl bg-white dark:bg-brand-nuit relative overflow-hidden' 
                    : 'border-gray-200 dark:border-white/10 bg-white dark:bg-[#08182B] hover:shadow-lg'
                }`}
              >
                {plan.popular && (
                  <>
                    <div className="absolute top-0 right-0 bg-brand-or text-brand-nuit font-bold text-xs px-4 py-1.5 rounded-bl-lg z-10 tracking-wider uppercase">
                      Le plus choisi
                    </div>
                    {/* Glow effect */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[2px] bg-gradient-to-r from-transparent via-brand-or to-transparent" />
                  </>
                )}
                
                <CardHeader className={`${plan.popular ? 'pt-10 pb-8' : 'pt-8 pb-6'} text-center border-b border-gray-100 dark:border-white/5`}>
                  <CardTitle className={`text-2xl font-heading mb-2 ${plan.popular ? 'text-brand-or' : ''}`}>
                    {plan.name}
                  </CardTitle>
                  <CardDescription className="text-sm md:text-base text-gray-500 mx-auto max-w-xs leading-relaxed">
                    {plan.description}
                  </CardDescription>
                  <div className="mt-6">
                    <span className="text-4xl font-bold font-heading">{plan.price}</span>
                  </div>
                </CardHeader>
                
                <CardContent className="flex-1 pt-8">
                  <ul className="flex flex-col gap-4">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        {feature.included ? (
                          <div className={`mt-0.5 rounded-full p-0.5 shrink-0 ${plan.popular ? 'bg-brand-or/20 text-brand-or' : 'bg-brand-glacier/20 text-brand-glacier'}`}>
                            <Check className="w-4 h-4" />
                          </div>
                        ) : (
                          <div className="mt-0.5 rounded-full p-0.5 shrink-0 bg-gray-100 dark:bg-white/5 text-gray-400">
                            <X className="w-4 h-4" />
                          </div>
                        )}
                        <span className={`text-sm ${feature.included ? 'text-gray-700 dark:text-gray-200 font-medium' : 'text-gray-400 dark:text-gray-500 line-through'}`}>
                          {feature.name}
                        </span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                
                <CardFooter className={`${plan.popular ? 'pb-10 pt-6' : 'pb-8 pt-4'}`}>
                  <a
                    href="https://wa.me/221771234567"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      buttonVariants({ variant: plan.buttonVariant }),
                      `w-full h-14 rounded-full font-bold text-base transition-all duration-300 hover:-translate-y-1 ${
                        plan.popular 
                          ? 'bg-brand-or hover:bg-brand-or/90 text-brand-nuit shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:shadow-[0_0_30px_rgba(212,175,55,0.6)]' 
                          : 'bg-white hover:bg-gray-50 text-brand-nuit border border-gray-200 shadow-sm hover:shadow-md'
                      }`
                    )}
                  >
                    Obtenir un devis via WhatsApp
                  </a>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
