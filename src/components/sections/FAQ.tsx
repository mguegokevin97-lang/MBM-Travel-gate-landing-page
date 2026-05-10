"use client";

import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Quelles sont les conditions générales d'admission ?",
    answer: "Les conditions varient selon le pays et l'établissement. Généralement, il faut un bon dossier académique (bulletins, diplômes), une lettre de motivation pertinente, et parfois un test de langue (TCF, IELTS, TOEFL). Notre équipe analyse votre profil pour vous orienter vers les meilleures options."
  },
  {
    question: "Combien de temps prend la procédure d'obtention de visa ?",
    answer: "Le délai varie considérablement selon la destination : de 3 à 6 semaines pour la France ou la Belgique, jusqu'à plusieurs mois pour le Canada. Nous vous recommandons de commencer les démarches au moins 6 mois avant la rentrée prévue."
  },
  {
    question: "Garantissez-vous l'obtention du visa ?",
    answer: "Aucune agence ne peut garantir l'obtention d'un visa, car la décision finale appartient toujours au consulat. Cependant, notre expertise nous permet de monter des dossiers solides et conformes aux exigences consulaires, maximisant ainsi considérablement vos chances de succès (taux de réussite proche de 100%)."
  },
  {
    question: "Comment fonctionne l'assistance pour la recherche de logement ?",
    answer: "Dès que votre admission est confirmée, nous activons notre réseau de partenaires pour vous proposer des options de logement (résidences étudiantes, appartements partagés) adaptées à votre budget et proches de votre campus. Nous vous assistons également dans la constitution du dossier de location ou de garant (Studapart, Garantme)."
  },
  {
    question: "Puis-je travailler pendant mes études ?",
    answer: "Oui, la plupart des pays (France, Canada, Belgique) autorisent les étudiants internationaux à travailler à temps partiel (généralement 20h par semaine) pendant les périodes de cours, et à temps plein pendant les vacances scolaires. Nous vous expliquons les réglementations spécifiques lors de la préparation au départ."
  }
];

export function FAQ() {
  return (
    <section id="faq" className="py-24 bg-white dark:bg-[#08182B]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-glacier font-semibold tracking-wider uppercase text-sm">FAQ</span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold mt-3 mb-6">
            Questions <span className="text-brand-glacier">Fréquentes</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-300 text-lg">
            Tout ce que vous devez savoir pour préparer votre projet d'études à l'étranger sereinement.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Accordion className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="border-b border-gray-200 dark:border-white/10 py-2">
                  <AccordionTrigger className="text-left font-heading font-semibold text-lg hover:text-brand-glacier transition-colors">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-600 dark:text-gray-400 leading-relaxed text-base">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
