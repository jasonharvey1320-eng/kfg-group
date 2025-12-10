import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Code2, Smartphone, Wrench, Network, Layers, GraduationCap } from "lucide-react";
import AnimatedMarquee from "@/components/AnimatedMarquee";
import Typewriter from "@/components/Typewriter";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import ActivityCard from "@/components/ActivityCard";
import heroImage from "@/assets/hero-building.jpg";
import services from "@/assets/vehicules.jpg";
import itTechnology from "@/assets/it technology.jpg";
import securiteIt from "@/assets/securite it.jpg";
import design from "@/assets/design.jpg";
import designIt from "@/assets/design it.jpg";
import about from "@/assets/about.jpg";
import about2 from "@/assets/about 2.jpg";
import heroCyber from "@/assets/hero-cyber.jpg";
import heroDesign from "@/assets/hero-design.jpg";
import heroPrinting from "@/assets/hero-printing.jpg";
import agriculture from "@/assets/agriculture.jpg";
import immobilier from "@/assets/immobilier.jpg";
import portfolioCv from "@/assets/portfolio-cv.jpg";
import secteurInformatiqueVideo from "@/assets/secteur informatique.mp4";
import intelligenceArtificielleVideo from "@/assets/intelligence artificielle.mp4";
import cybersecuriteVideo from "@/assets/cybersecurite.mp4";
import ImageCarousel from "@/components/ImageCarousel";
import OrbitalParticles from "@/components/OrbitalParticles";

const Index = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const featuredActivities = [
    {
      title: "Développement Web & Applications",
      description: "Sites vitrine, e-commerce et applications web modernes, performants et sécurisés.",
      image: itTechnology,
      icon: <Code2 size={24} />,
    },
    {
      title: "Développement Mobile",
      description: "Applications iOS et Android natives ou cross-platform adaptées à vos besoins.",
      image: designIt,
      icon: <Smartphone size={24} />,
    },
    {
      title: "Maintenance Informatique",
      description: "Maintenance préventive et corrective, dépannage et optimisation de vos systèmes.",
      image: securiteIt,
      icon: <Wrench size={24} />,
    },
    {
      title: "Installation & Réseau",
      description: "Conception, installation et sécurisation de vos infrastructures réseau et serveurs.",
      image: heroCyber,
      icon: <Network size={24} />,
    },
    {
      title: "Solutions ERP",
      description: "Outils de gestion intégrée pour piloter vos opérations en temps réel.",
      image: services,
      icon: <Layers size={24} />,
    },
    {
      title: "Formation & Consulting IT",
      description: "Formations Microsoft/programmation et accompagnement à la transformation digitale.",
      image: portfolioCv,
      icon: <GraduationCap size={24} />,
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      <ScrollToTop />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="KFG GROUP SERVICE Building"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-foreground/50" />
        </div>
        <div className="absolute inset-0 pointer-events-none">
          <OrbitalParticles className="w-full h-full" />
        </div>
        
        <div className={`relative z-10 container mx-auto px-4 text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h1 className="text-5xl md:text-7xl font-bold text-background mb-4 animate-fade-in-up">
            KFG GROUP SERVICE
          </h1>
          <Typewriter
            className="block text-xl md:text-2xl text-background/90 mb-4 max-w-3xl mx-auto animate-fade-in-up"
            words={[
              "Votre partenaire technologique de confiance",
              "Développement Web & Mobile",
              "Maintenance IT, Réseau & ERP",
            ]}
            typingSpeedMs={55}
            pauseMs={1100}
          />
          <p className="text-lg text-background/80 mb-8 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            Transformez votre vision digitale en réalité | Solutions IT innovantes au Cameroun.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <Link to="/activites">
              <Button size="lg" className="bg-gradient-to-r from-primary to-accent hover:shadow-2xl transition-all hover:-translate-y-0.5 text-lg px-8">
                Découvrir nos services
                <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" className="bg-white/10 backdrop-blur-sm border-2 border-white text-white hover:bg-white hover:text-foreground transition-all hover:shadow-2xl hover:-translate-y-0.5 text-lg px-8 font-semibold">
                Demander un devis gratuit
              </Button>
            </Link>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
          <div className="w-6 h-10 border-2 border-background/50 rounded-full p-1">
            <div className="w-1.5 h-3 bg-background/50 rounded-full mx-auto animate-pulse" />
          </div>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="py-20 bg-gradient-to-b from-background to-muted">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 items-center mb-12">
            <ImageCarousel
              className="h-[260px] md:h-[320px]"
              images={[
                { src: heroDesign, alt: "Design & Innovation" },
                { src: agriculture, alt: "Agriculture" },
                { src: heroPrinting, alt: "Impression & Services" },
                { src: immobilier, alt: "Immobilier" },
              ]}
            />
            <div className="text-center md:text-left">
              <AnimatedMarquee
                className="mb-4 text-sm md:text-base text-muted-foreground/80"
                items={["Innovation technologique", "Excellence du service", "Partenaire de confiance", "Support 24/7"]}
              />
              <p className="text-lg text-muted-foreground leading-relaxed">
                Nous concevons, développons et maintenons des solutions digitales performantes qui 
                accélèrent la croissance des entreprises.
              </p>
            </div>
          </div>
          
          {/* Video Section */}
          <div className="max-w-4xl mx-auto mb-12">
            <h3 className="text-2xl font-bold mb-6 text-center">Découvrez notre secteur d'activité</h3>
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <video 
                src={secteurInformatiqueVideo} 
                controls 
                className="w-full h-auto"
                poster={design}
              >
                Votre navigateur ne supporte pas la lecture de vidéos.
              </video>
            </div>
          </div>

          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Bienvenue chez KFG GROUP SERVICE
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Basée à Douala, KFG GROUP SERVICE est une entreprise camerounaise spécialisée dans les services 
              informatiques et technologiques : développement web/mobile, maintenance IT, réseaux, ERP, formation et consulting.
              Nous accompagnons les entreprises dans leur transformation digitale avec exigence et réactivité.
            </p>
            <Link to="/a-propos">
              <Button variant="outline" size="lg" className="group">
                En savoir plus
                <ArrowRight className="ml-2 transition-transform group-hover:translate-x-1" size={20} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Activities */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Nos Services Principaux</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Découvrez l'étendue de notre expertise à travers nos solutions IT clés
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredActivities.map((activity, index) => (
              <div
                key={activity.title}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <ActivityCard {...activity} />
              </div>
            ))}
          </div>

          {/* Videos Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-12 max-w-5xl mx-auto">
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <h3 className="text-xl font-bold mb-4 text-center">Intelligence Artificielle</h3>
              <video 
                src={intelligenceArtificielleVideo} 
                controls 
                className="w-full h-auto"
                poster={about}
              >
                Votre navigateur ne supporte pas la lecture de vidéos.
              </video>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <h3 className="text-xl font-bold mb-4 text-center">Cybersécurité</h3>
              <video 
                src={cybersecuriteVideo} 
                controls 
                className="w-full h-auto"
                poster={about2}
              >
                Votre navigateur ne supporte pas la lecture de vidéos.
              </video>
            </div>
          </div>

          <div className="text-center">
            <Link to="/activites">
              <Button size="lg" className="bg-gradient-to-r from-primary to-accent hover:-translate-y-0.5 transition-all">
                Voir tous nos services
                <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary via-accent to-secondary text-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Prêt à collaborer avec nous ?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-background/90">
            Contactez-nous dès aujourd'hui pour discuter de votre projet et découvrir comment 
            KFG GROUP SERVICE peut vous accompagner vers le succès.
          </p>
          <Link to="/contact">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90 hover:scale-105 transition-all text-lg px-8 font-semibold shadow-lg">
              Commencer maintenant
              <ArrowRight className="ml-2" size={20} />
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
