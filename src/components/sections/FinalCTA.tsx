"use client";

import { motion } from "framer-motion";
import { MessageCircle, ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
export function FinalCTA() {
  return (
    <section className="relative py-24 overflow-hidden bg-brand-nuit">
      {/* Background glow effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-5xl pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-brand-glacier/20 blur-[120px] rounded-[100%]" />
      </div>
      
      {/* Abstract lines pattern */}
      <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />

      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto bg-white/5 border border-white/10 backdrop-blur-md rounded-3xl p-8 md:p-16 shadow-2xl"
        >
          <span className="inline-block py-1 px-4 rounded-full bg-brand-or/20 text-brand-or text-sm font-bold mb-6 tracking-widest uppercase">
            Passez à l'action
          </span>
          
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-heading font-extrabold text-white mb-6 leading-[1.1] tracking-tight">
            Votre avenir international commence <span className="text-brand-glacier italic font-serif tracking-normal">aujourd'hui.</span>
          </h2>
          
          <p className="text-base md:text-lg text-white/70 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            Les places dans les meilleures universités sont limitées. Ne laissez pas la complexité des démarches freiner vos ambitions. Contactez-nous maintenant pour une analyse gratuite de votre profil.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <a
              href="https://wa.me/221771234567"
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ size: "lg" }),
                "w-full sm:w-auto h-16 px-10 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xl rounded-full transition-all duration-300 shadow-[0_0_20px_rgba(37,211,102,0.3)] hover:shadow-[0_0_40px_rgba(37,211,102,0.5)] hover:-translate-y-1 group"
              )}
            >
              <MessageCircle className="w-6 h-6 mr-3 group-hover:scale-110 transition-transform duration-300" />
              Discuter sur WhatsApp
            </a>
            <a
              href="#services"
              className={cn(
                buttonVariants({ size: "lg", variant: "outline" }),
                "w-full sm:w-auto h-16 px-8 bg-transparent text-white border-white/20 hover:bg-white/10 hover:border-white/40 hover:text-white font-semibold text-lg rounded-full transition-all duration-300 hover:-translate-y-1 group"
              )}
            >
              Commencer le processus
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
            </a>
          </div>
          
          <p className="text-sm text-white/50 mt-8 flex items-center justify-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Nos experts sont en ligne
          </p>
        </motion.div>
      </div>
    </section>
  );
}
