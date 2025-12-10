import { Code2, Smartphone, Wrench, Network, Layers, GraduationCap } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import ActivityCard from "@/components/ActivityCard";
import agriculture from "@/assets/agriculture.jpg";
import itTechnology from "@/assets/it technology.jpg";
import securiteIt from "@/assets/securite it.jpg";
import design from "@/assets/design.jpg";
import designIt from "@/assets/design it.jpg";
import heroCyber from "@/assets/hero-cyber.jpg";
import about3 from "@/assets/about 3.jpg";
import heroDesign from "@/assets/hero-design.jpg";
import heroPrinting from "@/assets/hero-printing.jpg";
import immobilier from "@/assets/immobilier.jpg";
import vehicules from "@/assets/vehicules.jpg";
import portfolioCv from "@/assets/portfolio-cv.jpg";
import heroBuilding from "@/assets/hero-building.jpg";
import intelligenceArtificielleVideo from "@/assets/intelligence artificielle.mp4";
import etapesDeveloppementVideo from "@/assets/etapes developpement logiciel.mp4";
import apprendreProgrammationVideo from "@/assets/apprendre programmation.mp4";
import cybersecuriteVideo from "@/assets/cybersecurite.mp4";
import cybersecurite2Video from "@/assets/cybersecurite 2.mp4";
import secteurInformatiqueVideo from "@/assets/secteur informatique.mp4";

const Activites = () => {
  const activities = [
    {
      title: "Développement Web & Applications",
      description: "Sites vitrines, e-commerce, applications web sur mesure (React, Next.js, NestJS, Laravel).",
      image: itTechnology,
      icon: <Code2 size={24} />,
    },
    {
      title: "Développement Mobile",
      description: "Applications iOS/Android natives et cross-platform (Flutter, React Native).",
      image: designIt,
      icon: <Smartphone size={24} />,
    },
    {
      title: "Maintenance Informatique",
      description: "Préventive et corrective, dépannage, optimisation PC, récupération de données.",
      image: securiteIt,
      icon: <Wrench size={24} />,
    },
    {
      title: "Installation & Réseau",
      description: "Réseaux informatiques, serveurs, sécurité, câblage structuré, WiFi pro, audit.",
      image: heroCyber,
      icon: <Network size={24} />,
    },
    {
      title: "Solutions ERP",
      description: "Mise en place et personnalisation d'ERP pour la gestion de vos opérations.",
      image: agriculture,
      icon: <Layers size={24} />,
    },
    {
      title: "Formation & Consulting IT",
      description: "MS Office, bases de programmation, stratégie IT, audit informatique.",
      image: design,
      icon: <GraduationCap size={24} />,
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      <ScrollToTop />

      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[70vh] flex items-center justify-center overflow-hidden mt-16">
        <div className="absolute inset-0">
          <img
            src={heroBuilding}
            alt="Nos services"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-foreground/95 via-foreground/85 to-foreground/75" />
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-background mb-6 animate-fade-in-up">
            Nos Services
          </h1>
          <p className="text-xl md:text-2xl text-background/95 max-w-3xl mx-auto animate-fade-in-up leading-relaxed" style={{ animationDelay: '0.2s' }}>
            Des solutions IT complètes pour accélérer votre transformation digitale
          </p>
        </div>
      </section>

      {/* Activities Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              KFG GROUP SERVICE propose une offre cohérente et complète de services informatiques 
              adaptés aux besoins des entreprises au Cameroun et à l'international.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {activities.map((activity, index) => (
              <div
                key={activity.title}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <ActivityCard {...activity} />
              </div>
            ))}
          </div>

          {/* Videos Section */}
          <div className="max-w-6xl mx-auto mb-12">
            <h2 className="text-4xl font-bold mb-8 text-center">Découvrez nos domaines d'expertise</h2>
            
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="rounded-2xl overflow-hidden shadow-xl bg-card">
                <h3 className="text-xl font-bold mb-4 p-4 text-center">Secteur Informatique</h3>
                <video 
                  src={secteurInformatiqueVideo} 
                  controls 
                  className="w-full h-auto"
                  poster={about3}
                >
                  Votre navigateur ne supporte pas la lecture de vidéos.
                </video>
              </div>
              
              <div className="rounded-2xl overflow-hidden shadow-xl bg-card">
                <h3 className="text-xl font-bold mb-4 p-4 text-center">Intelligence Artificielle</h3>
                <video 
                  src={intelligenceArtificielleVideo} 
                  controls 
                  className="w-full h-auto"
                  poster={heroDesign}
                >
                  Votre navigateur ne supporte pas la lecture de vidéos.
                </video>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="rounded-2xl overflow-hidden shadow-xl bg-card">
                <h3 className="text-xl font-bold mb-4 p-4 text-center">Étapes de Développement Logiciel</h3>
                <video 
                  src={etapesDeveloppementVideo} 
                  controls 
                  className="w-full h-auto"
                  poster={heroPrinting}
                >
                  Votre navigateur ne supporte pas la lecture de vidéos.
                </video>
              </div>
              
              <div className="rounded-2xl overflow-hidden shadow-xl bg-card">
                <h3 className="text-xl font-bold mb-4 p-4 text-center">Apprendre la Programmation</h3>
                <video 
                  src={apprendreProgrammationVideo} 
                  controls 
                  className="w-full h-auto"
                  poster={immobilier}
                >
                  Votre navigateur ne supporte pas la lecture de vidéos.
                </video>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="rounded-2xl overflow-hidden shadow-xl bg-card">
                <h3 className="text-xl font-bold mb-4 p-4 text-center">Cybersécurité</h3>
                <video 
                  src={cybersecuriteVideo} 
                  controls 
                  className="w-full h-auto"
                  poster={securiteIt}
                >
                  Votre navigateur ne supporte pas la lecture de vidéos.
                </video>
              </div>
              
              <div className="rounded-2xl overflow-hidden shadow-xl bg-card">
                <h3 className="text-xl font-bold mb-4 p-4 text-center">Sécurité IT Avancée</h3>
                <video 
                  src={cybersecurite2Video} 
                  controls 
                  className="w-full h-auto"
                  poster={vehicules}
                >
                  Votre navigateur ne supporte pas la lecture de vidéos.
                </video>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-foreground to-foreground/90 text-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Intéressé par nos services ?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-background/90">
            Contactez-nous pour discuter de vos besoins et découvrir comment nous pouvons vous aider.
          </p>
          <a href="/contact" className="inline-block">
            <button className="px-8 py-4 bg-gradient-to-r from-primary to-accent rounded-lg font-semibold text-lg hover:shadow-2xl transition-all">
              Nous contacter
            </button>
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Activites;
