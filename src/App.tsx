/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform } from "motion/react";
import { 
  Anchor, 
  Waves, 
  Palmtree, 
  Instagram, 
  Facebook, 
  Mail, 
  Phone, 
  Menu, 
  X,
  ChevronRight,
  Quote
} from "lucide-react";
import { useState, useEffect, useRef } from "react";

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Philosophie", href: "#philosophie" },
    { name: "Offres", href: "#offres" },
    { name: "Antibes", href: "#antibes" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled ? "glass-nav py-4" : "bg-transparent py-8"}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 border border-gold flex items-center justify-center rounded-full">
            <span className="font-serif text-gold text-xl">Y</span>
          </div>
          <span className={`font-serif text-2xl tracking-widest uppercase ${isScrolled ? "text-gold" : "text-white"}`}>
            Yoga Luxe
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-12">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-xs uppercase tracking-[0.2em] transition-colors ${isScrolled ? "text-white/80 hover:text-gold" : "text-white/80 hover:text-white"}`}
            >
              {link.name}
            </a>
          ))}
          <button className="btn-gold">Réserver</button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-gold"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 w-full bg-navy border-t border-gold/10 p-8 flex flex-col gap-6 md:hidden"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-white/80 text-sm uppercase tracking-widest hover:text-gold"
            >
              {link.name}
            </a>
          ))}
          <button className="btn-gold w-full">Réserver</button>
        </motion.div>
      )}
    </nav>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image with Parallax */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-navy/40 z-10" />
        <img 
          src="https://picsum.photos/seed/riviera-yacht/1920/1080?blur=2" 
          alt="Yacht on the Riviera" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      <div className="relative z-20 text-center px-6 max-w-4xl">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="block text-gold uppercase tracking-[0.4em] text-xs mb-6"
        >
          L'Excellence du Bien-être
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-5xl md:text-7xl lg:text-8xl text-white mb-8 leading-tight"
        >
          Yoga Luxe <br />
          <span className="italic font-light">Sur la Riviera</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-white/80 text-lg md:text-xl font-light mb-12 max-w-2xl mx-auto leading-relaxed"
        >
          Expériences de yoga privées et exclusives, où le luxe rencontre la pleine conscience au cœur d'Antibes.
        </motion.p>
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-6 justify-center"
        >
          <button className="btn-gold">Réserver l'Expérience</button>
          <button className="btn-outline-gold">Découvrir nos offres</button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <span className="text-white/40 text-[10px] uppercase tracking-widest">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-gold to-transparent" />
      </motion.div>
    </section>
  );
};

const Philosophy = () => {
  return (
    <section id="philosophie" className="section-padding bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-gold uppercase tracking-widest text-xs mb-4 block">Notre Essence</span>
          <h2 className="text-4xl md:text-5xl mb-8 text-navy leading-tight">
            L'Art du Bien-Être <br /> <span className="italic">sur Mesure</span>
          </h2>
          <div className="space-y-6 text-navy/70 leading-relaxed text-lg font-light">
            <p>
              YOGA LUXE est né de la volonté d'offrir une parenthèse de sérénité absolue dans les cadres les plus prestigieux de la Côte d'Azur. Nous fusionnons l'exigence du luxe avec la profondeur millénaire du yoga.
            </p>
            <p>
              Chaque séance est une œuvre d'art, conçue pour s'harmoniser avec votre environnement — qu'il s'agisse du pont en teck d'un yacht glissant sur la Méditerranée ou de la quiétude d'une villa surplombant le Cap d'Antibes.
            </p>
            <p className="italic text-gold font-serif">
              "L'exclusivité n'est pas seulement un lieu, c'est un état d'esprit."
            </p>
          </div>
          <div className="mt-12 flex gap-8">
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center text-gold">
                <Waves size={20} />
              </div>
              <span className="text-[10px] uppercase tracking-widest text-navy/50">Sérénité</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center text-gold">
                <Anchor size={20} />
              </div>
              <span className="text-[10px] uppercase tracking-widest text-navy/50">Exclusivité</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center text-gold">
                <Palmtree size={20} />
              </div>
              <span className="text-[10px] uppercase tracking-widest text-navy/50">Nature</span>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="absolute -top-10 -right-10 w-64 h-64 border border-gold/10 rounded-full -z-10" />
          <div className="absolute -bottom-10 -left-10 w-40 h-40 border border-gold/10 rounded-full -z-10" />
          <img 
            src="https://picsum.photos/seed/yoga-luxe-essence/800/1000" 
            alt="Yoga on a yacht" 
            className="w-full h-auto rounded-sm shadow-2xl"
            referrerPolicy="no-referrer"
          />
          <div className="absolute bottom-12 -right-12 bg-navy p-8 hidden md:block max-w-xs shadow-xl border-l-4 border-gold">
            <p className="text-white text-sm font-light leading-relaxed italic">
              "Une expérience transformatrice où le temps semble s'arrêter entre ciel et mer."
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Offers = () => {
  const offers = [
    {
      title: "Yoga sur Yacht Privé",
      description: "Une pratique fluide au rythme des vagues. Nous transformons votre pont en un sanctuaire flottant au lever du soleil.",
      image: "https://picsum.photos/seed/yacht-yoga/600/800",
      icon: <Anchor size={24} />
    },
    {
      title: "Retraites Villa Luxe",
      description: "L'intimité de votre résidence sublimée par des séances personnalisées. Un accompagnement holistique dans votre jardin secret.",
      image: "https://picsum.photos/seed/villa-yoga/600/800",
      icon: <Palmtree size={24} />
    },
    {
      title: "Cures Bien-Être Riviera",
      description: "Programmes intensifs sur plusieurs jours alliant yoga, méditation guidée et rituels de soins exclusifs.",
      image: "https://picsum.photos/seed/riviera-wellness/600/800",
      icon: <Waves size={24} />
    }
  ];

  return (
    <section id="offres" className="section-padding bg-navy text-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-gold uppercase tracking-[0.3em] text-xs mb-4 block"
          >
            Nos Services
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl"
          >
            Expériences <span className="italic font-light">Signature</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {offers.map((offer, index) => (
            <motion.div 
              key={offer.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden aspect-[3/4] mb-8">
                <div className="absolute inset-0 bg-navy/20 group-hover:bg-navy/0 transition-all duration-700 z-10" />
                <img 
                  src={offer.image} 
                  alt={offer.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-0 left-0 w-full p-8 z-20 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <button className="btn-gold w-full">En savoir plus</button>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="text-gold mt-1">{offer.icon}</div>
                <div>
                  <h3 className="text-2xl mb-3 group-hover:text-gold transition-colors">{offer.title}</h3>
                  <p className="text-white/60 font-light text-sm leading-relaxed">
                    {offer.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Antibes = () => {
  return (
    <section id="antibes" className="section-padding bg-offwhite">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-20 items-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="lg:w-1/2 order-2 lg:order-1"
        >
          <img 
            src="https://picsum.photos/seed/antibes-coast/1000/700" 
            alt="Antibes Coastline" 
            className="w-full h-auto rounded-sm shadow-xl"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:w-1/2 order-1 lg:order-2"
        >
          <span className="text-gold uppercase tracking-widest text-xs mb-4 block">Notre Ancrage</span>
          <h2 className="text-4xl md:text-5xl mb-8 text-navy leading-tight">
            Antibes : <br /> <span className="italic">Le Joyau de la Riviera</span>
          </h2>
          <p className="text-navy/70 leading-relaxed text-lg font-light mb-8">
            Situé entre Nice et Cannes, Antibes offre une lumière unique qui a inspiré les plus grands artistes. C'est dans ce cadre privilégié, entre les remparts historiques et les eaux cristallines du Cap d'Antibes, que YOGA LUXE déploie son savoir-faire.
          </p>
          <div className="grid grid-cols-2 gap-8 border-t border-gold/20 pt-8">
            <div>
              <span className="text-gold font-serif text-3xl block mb-1">300+</span>
              <span className="text-[10px] uppercase tracking-widest text-navy/50">Jours de Soleil</span>
            </div>
            <div>
              <span className="text-gold font-serif text-3xl block mb-1">100%</span>
              <span className="text-[10px] uppercase tracking-widest text-navy/50">Sur Mesure</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    {
      text: "Une expérience hors du temps. Pratiquer le yoga au lever du soleil sur notre yacht a été le moment fort de notre séjour à Antibes.",
      author: "Elena R.",
      role: "Propriétaire de Yacht"
    },
    {
      text: "Le professionnalisme et la discrétion de l'équipe YOGA LUXE sont incomparables. Un service véritablement ultra-premium.",
      author: "Jean-Marc D.",
      role: "Client Villa Privée"
    },
    {
      text: "Plus qu'un simple cours de yoga, c'est une reconnexion profonde avec soi-même dans un cadre idyllique.",
      author: "Sophie L.",
      role: "Retraite Exclusive"
    }
  ];

  return (
    <section className="section-padding bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none flex items-center justify-center">
        <span className="text-[30vw] font-serif text-navy select-none">LUXE</span>
      </div>
      
      <div className="max-w-5xl mx-auto text-center relative z-10">
        <Quote className="text-gold/20 mx-auto mb-12" size={60} />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {reviews.map((review, index) => (
            <motion.div 
              key={review.author}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="flex flex-col items-center"
            >
              <p className="text-navy/80 italic font-light leading-relaxed mb-8 text-lg">
                "{review.text}"
              </p>
              <div className="w-8 h-px bg-gold mb-4" />
              <span className="text-navy font-medium tracking-widest uppercase text-xs">{review.author}</span>
              <span className="text-gold text-[10px] uppercase tracking-widest mt-1">{review.role}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="section-padding bg-navy text-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-gold uppercase tracking-widest text-xs mb-4 block">Contact</span>
          <h2 className="text-4xl md:text-5xl mb-8 leading-tight">
            Organisez Votre <br /> <span className="italic">Expérience Exclusive</span>
          </h2>
          <p className="text-white/60 font-light text-lg mb-12 leading-relaxed">
            Nous sommes à votre disposition pour concevoir une séance ou une retraite parfaitement adaptée à vos besoins et à votre environnement.
          </p>
          
          <div className="space-y-8">
            <div className="flex items-center gap-6 group">
              <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-navy transition-all">
                <Phone size={20} />
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-widest text-white/40 block">Téléphone</span>
                <span className="text-lg font-light">+33 (0)6 12 34 56 78</span>
              </div>
            </div>
            <div className="flex items-center gap-6 group">
              <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-navy transition-all">
                <Mail size={20} />
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-widest text-white/40 block">Email</span>
                <span className="text-lg font-light">contact@yogaluxe-riviera.com</span>
              </div>
            </div>
          </div>

          <div className="mt-16 flex gap-6">
            <a href="#" className="text-gold hover:text-white transition-colors"><Instagram size={24} /></a>
            <a href="#" className="text-gold hover:text-white transition-colors"><Facebook size={24} /></a>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-white/5 p-10 rounded-sm border border-white/10 backdrop-blur-sm"
        >
          <form className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-gold">Nom</label>
                <input type="text" className="w-full bg-transparent border-b border-white/20 py-2 focus:border-gold outline-none transition-colors font-light" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-gold">Prénom</label>
                <input type="text" className="w-full bg-transparent border-b border-white/20 py-2 focus:border-gold outline-none transition-colors font-light" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-gold">Email</label>
              <input type="email" className="w-full bg-transparent border-b border-white/20 py-2 focus:border-gold outline-none transition-colors font-light" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-gold">Message</label>
              <textarea rows={4} className="w-full bg-transparent border-b border-white/20 py-2 focus:border-gold outline-none transition-colors font-light resize-none" />
            </div>
            <button type="submit" className="btn-gold w-full">Envoyer la demande</button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-navy py-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 border border-gold flex items-center justify-center rounded-full">
            <span className="font-serif text-gold text-sm">Y</span>
          </div>
          <span className="font-serif text-xl tracking-widest uppercase text-gold">
            Yoga Luxe
          </span>
        </div>
        
        <div className="flex gap-8">
          <a href="#" className="text-[10px] uppercase tracking-widest text-white/40 hover:text-gold transition-colors">Mentions Légales</a>
          <a href="#" className="text-[10px] uppercase tracking-widest text-white/40 hover:text-gold transition-colors">Confidentialité</a>
        </div>

        <p className="text-[10px] uppercase tracking-widest text-white/20">
          © {new Date().getFullYear()} Yoga Luxe Riviera. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="relative">
      <Navbar />
      <main>
        <Hero />
        <Philosophy />
        <Offers />
        <Antibes />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
