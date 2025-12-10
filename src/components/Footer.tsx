import { Mail, Phone, MapPin, Facebook, Linkedin, Instagram } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-foreground to-foreground/90 text-background">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-xl">
                SG
              </div>
              <div>
                <h3 className="font-bold text-lg">KFG GROUP SERVICE</h3>
                <p className="text-sm text-background/70">Excellence & Innovation</p>
              </div>
            </div>
            <p className="text-sm text-background/80 leading-relaxed">
              Leader multisectoriel au Cameroun, KFG GROUP SERVICE se distingue par son excellence 
              et son engagement envers l'innovation dans tous ses domaines d'activité.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Navigation</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-sm text-background/80 hover:text-primary transition-colors">
                  Accueil
                </Link>
              </li>
              <li>
                <Link to="/a-propos" className="text-sm text-background/80 hover:text-primary transition-colors">
                  À propos
                </Link>
              </li>
              <li>
                <Link to="/activites" className="text-sm text-background/80 hover:text-primary transition-colors">
                  Nos activités
                </Link>
              </li>
              <li>
                <Link to="/galerie" className="text-sm text-background/80 hover:text-primary transition-colors">
                  Galerie
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm text-background/80 hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-background/80">
                <MapPin size={18} className="flex-shrink-0 mt-1 text-accent" />
                <span>AKWA-NORD (après station Bocom)<br />Douala – Cameroun</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-background/80">
                <Mail size={18} className="flex-shrink-0 text-accent" />
                <a href="mailto:ghislainubuntu@gmail.com" className="hover:text-primary transition-colors">
                  ghislainubuntu@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm text-background/80">
                <Phone size={18} className="flex-shrink-0 text-accent" />
                <span>+237 693 37 87 12</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Suivez-nous</h4>
            <div className="flex gap-3 mb-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary/20 hover:bg-primary flex items-center justify-center transition-all hover:scale-110"
              >
                <Facebook size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary/20 hover:bg-primary flex items-center justify-center transition-all hover:scale-110"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-primary/20 hover:bg-primary flex items-center justify-center transition-all hover:scale-110"
              >
                <Instagram size={18} />
              </a>
            </div>
            <p className="text-sm text-background/80">
              PDG: <span className="font-semibold text-accent">KFG GROUP SERVICE</span>
            </p>
          </div>
        </div>

        <div className="border-t border-background/20 mt-8 pt-6 text-center text-sm text-background/70">
          <p>&copy; {currentYear} KFG GROUP SERVICE. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
