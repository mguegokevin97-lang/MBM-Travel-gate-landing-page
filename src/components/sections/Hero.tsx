"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Phone, MessageCircle } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Hero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const yBackground = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const yContent = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacityContent = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const customEase: [number, number, number, number] = [0.16, 1, 0.3, 1]; // Apple-like smooth ease out

  const textVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 1, ease: customEase }
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  return (
    <section ref={containerRef} id="hero" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-brand-nuit">
      {/* Background with overlay */}
      <motion.div style={{ y: yBackground }} className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-nuit/90 via-brand-nuit/70 to-brand-nuit z-10" />
        {/* Parallax Image */}
        <motion.div 
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 15, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
          className="absolute inset-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1541336032412-2048a678540d?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center" 
        />
        
        {/* Glow effect */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-glacier/10 rounded-full blur-[150px] mix-blend-screen pointer-events-none" />
      </motion.div>

      <motion.div 
        style={{ y: yContent, opacity: opacityContent }} 
        className="container mx-auto px-4 md:px-6 relative z-20 pt-24 pb-12"
      >
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl mx-auto text-center"
        >
          <motion.div variants={textVariants}>
            <span className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-white/5 border border-white/10 text-brand-or text-xs font-semibold mb-8 uppercase tracking-[0.2em] backdrop-blur-md shadow-2xl">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-or animate-pulse" />
              Premium Education Agency
            </span>
          </motion.div>

          <motion.h1
            variants={textVariants}
            className="text-4xl md:text-6xl lg:text-7xl font-heading font-extrabold text-white leading-[1.1] tracking-tight mb-6"
          >
            Votre porte d'accès au <span className="text-brand-glacier italic font-serif tracking-normal">monde.</span>
          </motion.h1>

          <motion.p
            variants={textVariants}
            className="text-base md:text-lg text-white/70 mb-10 max-w-2xl mx-auto font-light leading-relaxed"
          >
            Un accompagnement d'excellence pour vos études en France, au Canada, en Belgique et aux États-Unis. Réalisez votre projet d'études avec sérénité et sécurité.
          </motion.p>

          <motion.div
            variants={textVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
          >
            <a
              href="https://wa.me/221771234567"
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ size: "lg" }),
                "w-full sm:w-auto h-14 px-8 bg-brand-or hover:bg-brand-or/90 text-brand-nuit font-bold text-base rounded-full transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.2)] hover:shadow-[0_0_40px_rgba(212,175,55,0.4)] hover:-translate-y-1 group"
              )}
            >
              <MessageCircle className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform duration-300" />
              Nous contacter via WhatsApp
            </a>
            <a
              href="#services"
              className={cn(
                buttonVariants({ size: "lg", variant: "outline" }),
                "w-full sm:w-auto h-14 px-8 bg-transparent text-white border-white/20 hover:bg-white/10 hover:border-white/40 hover:text-white font-semibold text-base rounded-full transition-all duration-300 hover:-translate-y-1 group"
              )}
            >
              <Phone className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform duration-300" />
              Découvrir nos services
            </a>
          </motion.div>

          {/* Stats/Badges */}
          <motion.div
            variants={textVariants}
            className="mt-20 md:mt-24 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-4xl mx-auto"
          >
            {[
              { number: "100%", label: "Taux de réussite" },
              { number: "500+", label: "Étudiants placés" },
              { number: "4", label: "Destinations Premium" },
              { number: "24/7", label: "Accompagnement" },
            ].map((stat, index) => (
              <div key={index} className="flex flex-col items-center justify-center p-6 bg-white/[0.02] border border-white/[0.05] rounded-2xl backdrop-blur-md hover:bg-white/[0.04] transition-colors duration-300">
                <span className="text-3xl md:text-4xl font-heading font-extrabold text-white mb-2 tracking-tight">{stat.number}</span>
                <span className="text-[10px] md:text-xs text-brand-glacier uppercase tracking-[0.15em] font-medium text-center">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
