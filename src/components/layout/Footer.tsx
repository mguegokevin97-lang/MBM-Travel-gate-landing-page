import Link from "next/link";
import { Plane, MapPin, Mail, Phone } from "lucide-react";

// Custom Social Icons
const FacebookIcon = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
);
const InstagramIcon = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
);
const YoutubeIcon = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>
);
const TiktokIcon = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" /></svg>
);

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
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-glacier transition-colors">
                <FacebookIcon size={18} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-glacier transition-colors">
                <InstagramIcon size={18} />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-glacier transition-colors">
                <YoutubeIcon size={18} />
              </a>
              <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-glacier transition-colors">
                <TiktokIcon size={18} />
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
                <span>Paris, France</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-brand-glacier shrink-0" />
                <a href="tel:+33758440092" className="hover:text-white transition-colors">+33 7 58 44 00 92</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-brand-glacier shrink-0" />
                <a href="mailto:contact@mbmtravelgate.com" className="hover:text-white transition-colors">contact@mbmtravelgate.com</a>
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
