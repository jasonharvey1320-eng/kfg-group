import { Target, Eye, Award, Users } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import { Card, CardContent } from "@/components/ui/card";
import aboutImage from "@/assets/about.jpg";
import about2 from "@/assets/about 2.jpg";
import about3 from "@/assets/about 3.jpg";
import heroDesign from "@/assets/hero-design.jpg";

const APropos = () => {
  const values = [
    {
      icon: <Target size={32} />,
      title: "Excellence",
      description: "Nous visons l'excellence dans chaque projet et service que nous offrons à nos clients.",
    },
    {
      icon: <Eye size={32} />,
      title: "Innovation",
      description: "L'innovation est au cœur de notre stratégie pour rester leader dans tous nos secteurs.",
    },
    {
      icon: <Award size={32} />,
      title: "Qualité",
      description: "La qualité de nos produits et services est notre priorité absolue.",
    },
    {
      icon: <Users size={32} />,
      title: "Engagement",
      description: "Nous sommes engagés envers la satisfaction de nos clients et le développement de notre communauté.",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      <ScrollToTop />

      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden mt-16">
        <div className="absolute inset-0">
          <img
            src={aboutImage}
            alt="À propos de KFG GROUP SERVICE"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 to-foreground/70" />
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-background mb-4 animate-fade-in-up">
            À propos de KFG GROUP SERVICE
          </h1>
          <p className="text-xl text-background/90 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Votre partenaire technologique de confiance au Cameroun
          </p>
        </div>
      </section>

      {/* Notre Histoire */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-8 text-center">À propos de KFG</h2>
            <div className="prose prose-lg max-w-none text-muted-foreground">
              <p className="text-lg leading-relaxed mb-6">
                KFG GROUP SERVICE est une entreprise camerounaise innovante spécialisée dans les solutions 
                informatiques et le développement digital. Nous aidons les entreprises à accélérer leur 
                transformation numérique grâce à des solutions modernes, performantes et sécurisées.
              </p>
              <p className="text-lg leading-relaxed mb-6">
                Notre expertise couvre le développement web et mobile, la maintenance IT, l'installation 
                et la sécurisation des réseaux, les solutions ERP, ainsi que la formation et le consulting.
              </p>
              <p className="text-lg leading-relaxed mb-8">
                Nous mettons l'accent sur l'excellence du service, la réactivité et la transparence, 
                afin de construire des partenariats durables avec nos clients au Cameroun et à l'international.
              </p>
            </div>
            
            {/* Images Gallery */}
            <div className="grid md:grid-cols-3 gap-6 mt-12">
              <div className="rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2">
                <img
                  src={aboutImage}
                  alt="KFG GROUP SERVICE"
                  className="w-full h-64 object-cover"
                />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2">
                <img
                  src={about3}
                  alt="Équipe KFG GROUP SERVICE"
                  className="w-full h-64 object-cover"
                />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2">
                <img
                  src={heroDesign}
                  alt="Design & Innovation KFG GROUP SERVICE"
                  className="w-full h-64 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Notre Vision & Mission */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <Card className="border-0 shadow-xl">
              <CardContent className="p-8">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-6">
                  <Eye size={32} className="text-white" />
                </div>
                <h3 className="text-3xl font-bold mb-4">Notre Vision</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Devenir un acteur de référence des services informatiques en Afrique Centrale, 
                  reconnu pour notre innovation, notre excellence et notre engagement client.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-xl">
              <CardContent className="p-8">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center mb-6">
                  <Target size={32} className="text-white" />
                </div>
                <h3 className="text-3xl font-bold mb-4">Notre Mission</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Fournir des solutions technologiques de qualité supérieure qui propulsent la croissance 
                  des entreprises camerounaises et africaines dans l'ère numérique.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Nos Valeurs */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-12 text-center">Nos Valeurs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {values.map((value, index) => (
              <Card
                key={value.title}
                className="text-center border-0 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-4 text-white">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Équipe / Certifications placeholder */}
      <section className="py-20 bg-gradient-to-br from-primary via-accent to-secondary text-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Notre Équipe & Certifications</h2>
          <p className="text-background/90 max-w-3xl mx-auto">
            Fondateur/CEO : KUATE FOSSO GHISLAIN — Ingénieur Logiciel & Développeur Full-Stack, Master MIAGE, 
            certifications Microsoft & Cisco. D'autres membres seront ajoutés prochainement.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default APropos;
