"use client";

import { motion } from "framer-motion";
import { GraduationCap, FileText, Landmark, Home, Map, Briefcase } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const services = [
  {
    title: "Admission Universitaire",
    description: "Orientation, constitution du dossier et obtention d'inscriptions dans les meilleures universités et grandes écoles.",
    icon: GraduationCap,
    color: "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400"
  },
  {
    title: "Procédure Visa",
    description: "Accompagnement complet pour la demande de visa étudiant, préparation à l'entretien consulaire.",
    icon: FileText,
    color: "bg-brand-or/10 text-brand-or"
  },
  {
    title: "Campus France",
    description: "Assistance personnalisée pour la procédure Campus France et Études en France.",
    icon: Landmark,
    color: "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400"
  },
  {
    title: "Démarches CAQ",
    description: "Accompagnement pour l'obtention du Certificat d'Acceptation du Québec pour étudier au Canada.",
    icon: Map,
    color: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400"
  },
  {
    title: "Recherche de Logement",
    description: "Assistance pour trouver un logement étudiant adapté à votre budget et proche de votre campus.",
    icon: Home,
    color: "bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400"
  },
  {
    title: "Installation & Intégration",
    description: "Accueil à l'aéroport, aide pour l'ouverture de compte bancaire, souscription assurance et forfaits.",
    icon: Briefcase,
    color: "bg-brand-glacier/10 text-brand-glacier"
  }
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-white dark:bg-[#08182B]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-glacier font-semibold tracking-wider uppercase text-sm">Nos Services</span>
          <h2 className="text-3xl md:text-5xl font-heading font-extrabold mt-3 mb-6 tracking-tight">
            Un accompagnement <span className="text-brand-or">sur-mesure</span>
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-base md:text-lg">
            Nous gérons l'intégralité de vos démarches pour que vous puissiez vous concentrer sur l'essentiel : votre réussite académique.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <Card className="h-full border-gray-100 dark:border-white/5 shadow-sm hover:shadow-2xl hover:shadow-brand-nuit/5 dark:hover:shadow-brand-glacier/5 hover:-translate-y-1.5 transition-all duration-500 group overflow-hidden bg-white dark:bg-white/[0.02]">
                <CardHeader className="relative">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 ${service.color} group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500`}>
                    <service.icon size={26} strokeWidth={1.5} />
                  </div>
                  <CardTitle className="text-xl font-heading font-bold tracking-tight">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm md:text-base text-gray-500 dark:text-gray-400 leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
