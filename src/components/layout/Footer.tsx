import Link from "next/link";
import { Plane, Globe, MessageCircle, Share2, Users, MapPin, Mail, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-brand-nuit text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="bg-brand-glacier text-white p-2 rounded-lg">
                <Plane size={24} className="transform -rotate-45" />
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-xl leading-none text-white">
                  MBM Travel Gate
                </span>
                <span className="text-[10px] tracking-widest uppercase text-white/70">
                  L'excellence
                </span>
              </div>
            </Link>
            <p className="text-white/70 text-sm leading-relaxed">
              Votre partenaire premium pour l'admission, le visa et l'installation étudiante en France, Canada, Belgique et États-Unis.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-glacier transition-colors">
                <Globe size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-glacier transition-colors">
                <MessageCircle size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-glacier transition-colors">
                <Share2 size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-glacier transition-colors">
                <Users size={18} />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-6 text-brand-or">Nos Services</h4>
            <ul className="flex flex-col gap-4 text-sm text-white/80">
              <li><Link href="#services" className="hover:text-white transition-colors">Orientation académique</Link></li>
              <li><Link href="#services" className="hover:text-white transition-colors">Procédures d'admission</Link></li>
              <li><Link href="#services" className="hover:text-white transition-colors">Accompagnement Visa</Link></li>
              <li><Link href="#services" className="hover:text-white transition-colors">Campus France</Link></li>
              <li><Link href="#services" className="hover:text-white transition-colors">Recherche de logement</Link></li>
            </ul>
          </div>

          {/* Destinations */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-6 text-brand-or">Destinations</h4>
            <ul className="flex flex-col gap-4 text-sm text-white/80">
              <li><Link href="#destinations" className="hover:text-white transition-colors">Étudier en France</Link></li>
              <li><Link href="#destinations" className="hover:text-white transition-colors">Étudier au Canada</Link></li>
              <li><Link href="#destinations" className="hover:text-white transition-colors">Étudier en Belgique</Link></li>
              <li><Link href="#destinations" className="hover:text-white transition-colors">Étudier aux États-Unis</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-6 text-brand-or">Contact</h4>
            <ul className="flex flex-col gap-4 text-sm text-white/80">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-brand-glacier shrink-0 mt-0.5" />
                <span>123 Avenue de l'Excellence, Dakar, Sénégal</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-brand-glacier shrink-0" />
                <span>+221 77 123 45 67</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-brand-glacier shrink-0" />
                <span>contact@mbmtravelgate.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/50 text-center md:text-left">
            © {new Date().getFullYear()} MBM Travel Gate. Tous droits réservés.
          </p>
          <div className="flex items-center gap-6 text-sm text-white/50">
            <Link href="#" className="hover:text-white transition-colors">Mentions légales</Link>
            <Link href="#" className="hover:text-white transition-colors">Politique de confidentialité</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
