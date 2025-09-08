import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section[id]');
      const navLinks = document.querySelectorAll('nav a[href^="#"]');
      
      let current = '';
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.pageYOffset >= sectionTop - 200) {
          current = section.getAttribute('id') || '';
        }
      });

      navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === `#${current}`) {
          link.classList.add('text-primary');
        } else {
          link.classList.remove('text-primary');
        }
      });
    };

    const handleLinkClick = (e: Event) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'A' && target.getAttribute('href')?.startsWith('#')) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    document.addEventListener('click', handleLinkClick);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('click', handleLinkClick);
    };
  }, []);

  return (
    <div className="bg-background text-foreground font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-background/80 backdrop-blur-xl border-b border-border/50 z-50" data-testid="navigation">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center">
              <div className="text-2xl font-bold text-primary" data-testid="logo">
                <i className="fas fa-car mr-3"></i>Pólvora
              </div>
            </div>
            <div className="hidden md:block">
              <div className="flex items-center space-x-12">
                <a href="#inicio" className="text-foreground/80 hover:text-foreground text-sm font-medium transition-colors duration-300" data-testid="nav-inicio">Início</a>
                <a href="#sobre" className="text-foreground/80 hover:text-foreground text-sm font-medium transition-colors duration-300" data-testid="nav-sobre">Sobre</a>
                <a href="#avaliacoes" className="text-foreground/80 hover:text-foreground text-sm font-medium transition-colors duration-300" data-testid="nav-avaliacoes">Avaliações</a>
                <a href="#servicos" className="text-foreground/80 hover:text-foreground text-sm font-medium transition-colors duration-300" data-testid="nav-servicos">Serviços</a>
                <a href="#contacto" className="bg-primary text-primary-foreground px-6 py-2.5 rounded-full text-sm font-medium hover:bg-primary/90 transition-colors duration-300" data-testid="nav-contacto">Contacto</a>
              </div>
            </div>
            <div className="md:hidden">
              <button 
                className="text-foreground hover:text-primary p-2" 
                onClick={toggleMobileMenu}
                data-testid="mobile-menu-toggle"
              >
                <i className="fas fa-bars text-lg"></i>
              </button>
            </div>
          </div>
        </div>
        {/* Mobile menu */}
        <div className={`${isMobileMenuOpen ? 'block' : 'hidden'} md:hidden bg-background/95 backdrop-blur-xl border-t border-border/50`} data-testid="mobile-menu">
          <div className="px-6 py-4 space-y-2">
            <a href="#inicio" className="block px-4 py-3 text-base font-medium text-foreground/80 hover:text-foreground rounded-lg transition-colors" data-testid="mobile-nav-inicio">Início</a>
            <a href="#sobre" className="block px-4 py-3 text-base font-medium text-foreground/80 hover:text-foreground rounded-lg transition-colors" data-testid="mobile-nav-sobre">Sobre</a>
            <a href="#avaliacoes" className="block px-4 py-3 text-base font-medium text-foreground/80 hover:text-foreground rounded-lg transition-colors" data-testid="mobile-nav-avaliacoes">Avaliações</a>
            <a href="#servicos" className="block px-4 py-3 text-base font-medium text-foreground/80 hover:text-foreground rounded-lg transition-colors" data-testid="mobile-nav-servicos">Serviços</a>
            <a href="#contacto" className="block px-4 py-3 text-base font-medium text-foreground/80 hover:text-foreground rounded-lg transition-colors" data-testid="mobile-nav-contacto">Contacto</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="inicio" className="relative pt-20 min-h-screen flex items-center overflow-hidden" data-testid="hero-section">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/20"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="space-y-6">
                <h1 className="text-5xl lg:text-7xl font-bold text-foreground leading-tight" data-testid="hero-title">
                  Pólvora
                  <span className="block text-4xl lg:text-5xl text-primary font-medium mt-2">Automotive Solutions</span>
                </h1>
                <p className="text-xl lg:text-2xl text-muted-foreground leading-relaxed" data-testid="hero-subtitle">
                  Oficina multimarcas especializada em mecânica e mecatrónica, com 30 anos de experiência e tecnologia de topo.
                </p>
              </div>
              
              <div className="flex items-center gap-6" data-testid="hero-rating">
                <div className="flex text-yellow-500 text-2xl">
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                </div>
                <div className="text-foreground">
                  <span className="text-2xl font-bold" data-testid="rating-score">4.9</span>
                  <span className="text-muted-foreground ml-2" data-testid="rating-count">(36 avaliações)</span>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="#contacto" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl" data-testid="button-contact">
                  <i className="fas fa-phone mr-3"></i>Contactar Agora
                </a>
                <a href="#servicos" className="border-2 border-primary/20 hover:border-primary/40 text-foreground px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-300 hover:bg-primary/5" data-testid="button-services">
                  <i className="fas fa-tools mr-3"></i>Nossos Serviços
                </a>
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-square relative overflow-hidden rounded-3xl shadow-2xl">
                <img 
                  src="/attached_assets/2023-12-21_1757353567001.jpg" 
                  alt="Instalações TOPCAR Auto Tojal" 
                  className="w-full h-full object-cover"
                  data-testid="hero-image"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
              </div>
              <div className="absolute -bottom-6 -right-6 bg-background rounded-2xl p-6 shadow-xl border border-border">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">15+</div>
                  <div className="text-sm text-muted-foreground">Anos de experiência</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="py-20 bg-background" data-testid="about-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground" data-testid="about-title">Sobre Nós</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto" data-testid="about-description">
              A Pólvora Automotive Solutions é uma oficina multimarcas especializada em mecânica e mecatrónica, 
              fundada em 2019 com base em 30 anos de experiência do responsável Nuno Pólvora.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-6">
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                    <img 
                      src="/attached_assets/IMG_7369_1757353567001.jpg" 
                      alt="Serviços especializados Pólvora Automotive" 
                      className="w-full h-full object-cover"
                      data-testid="about-image-1"
                    />
                  </div>
                  <div className="bg-primary rounded-2xl p-8 text-primary-foreground">
                    <div className="text-3xl font-bold mb-2">8+</div>
                    <div className="text-sm opacity-90">Máquinas de diagnóstico</div>
                  </div>
                </div>
                <div className="space-y-6 pt-12">
                  <div className="bg-card rounded-2xl p-8 border border-border shadow-lg">
                    <div className="text-3xl font-bold text-primary mb-2">30</div>
                    <div className="text-sm text-muted-foreground">Anos de experiência</div>
                  </div>
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
                    <img 
                      src="/attached_assets/IMG_7389_1757353567000.jpg" 
                      alt="Cabine de pintura profissional" 
                      className="w-full h-full object-cover"
                      data-testid="about-image-2"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="flex items-start space-x-4" data-testid="feature-experience">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                    <i className="fas fa-award text-primary-foreground text-xl"></i>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Experiência e Qualidade</h3>
                  <p className="text-muted-foreground">
                    Com anos de experiência no mercado automóvel, oferecemos serviços de alta qualidade 
                    e soluções personalizadas para cada cliente.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4" data-testid="feature-equipment">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                    <i className="fas fa-tools text-primary-foreground text-xl"></i>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Equipamento Moderno</h3>
                  <p className="text-muted-foreground">
                    Utilizamos equipamento de diagnóstico de última geração e ferramentas especializadas 
                    para garantir reparações precisas e eficientes.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4" data-testid="feature-service">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                    <i className="fas fa-handshake text-primary-foreground text-xl"></i>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Atendimento Personalizado</h3>
                  <p className="text-muted-foreground">
                    Priorizamos um atendimento próximo e transparente, explicando sempre 
                    os serviços necessários e respetivos orçamentos.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="avaliacoes" className="py-20 bg-secondary/50" data-testid="reviews-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground" data-testid="reviews-title">Avaliações dos Clientes</h2>
            <p className="text-lg text-muted-foreground" data-testid="reviews-description">
              Veja o que os nossos clientes dizem sobre os nossos serviços
            </p>
            <div className="flex items-center justify-center mt-6 gap-4" data-testid="reviews-summary">
              <div className="flex text-yellow-400 text-2xl">
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
              </div>
              <span className="text-2xl font-bold" data-testid="reviews-score">4.9</span>
              <span className="text-lg text-muted-foreground" data-testid="reviews-count">(36 avaliações no Google)</span>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Review 1 - Real from Google Maps */}
            <Card className="p-6" data-testid="review-pieter">
              <div className="flex items-center mb-4">
                <img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&w=40&h=40&fit=crop&crop=face" 
                  alt="Pieter Oliehoek" 
                  className="w-10 h-10 rounded-full mr-3"
                  data-testid="review-avatar-pieter"
                />
                <div>
                  <h4 className="font-semibold" data-testid="review-name-pieter">Helena F.</h4>
                  <div className="flex text-yellow-400 text-sm">
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                  </div>
                </div>
              </div>
              <p className="text-muted-foreground" data-testid="review-text-pieter">
                "Um serviço e uma equipa do que há de mais profissional que já tive a oportunidade de experimentar. 
                Sem dúvida absolutamente nenhuma que devem confiar e divulgar Pólvora Automotive mais do que 5 estrelas uma equipa de excelência!!"
              </p>
              <span className="text-sm text-muted-foreground mt-2 block" data-testid="review-date-pieter">Há 2 anos</span>
            </Card>
            
            {/* Review 2 - Real from Google Maps */}
            <Card className="p-6" data-testid="review-antonio">
              <div className="flex items-center mb-4">
                <img 
                  src="https://images.unsplash.com/photo-1556157382-97eda2d62296?ixlib=rb-4.0.3&w=40&h=40&fit=crop&crop=face" 
                  alt="Antonio Teixeira" 
                  className="w-10 h-10 rounded-full mr-3"
                  data-testid="review-avatar-antonio"
                />
                <div>
                  <h4 className="font-semibold" data-testid="review-name-antonio">Fausto S.</h4>
                  <div className="flex text-yellow-400 text-sm">
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                  </div>
                </div>
              </div>
              <p className="text-muted-foreground" data-testid="review-text-antonio">
                "Excelentes profissionais! Simpatia e disponibilidade no atendimento! Serviço efectuado dentro do prazo, 
                e, informação regular no desenvolvimento das intervenções necessárias! Recomendo!"
              </p>
              <span className="text-sm text-muted-foreground mt-2 block" data-testid="review-date-antonio">Há 2 anos</span>
            </Card>
            
            {/* Review 3 - Real from Google Maps */}
            <Card className="p-6" data-testid="review-admin">
              <div className="flex items-center mb-4">
                <img 
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&w=40&h=40&fit=crop&crop=face" 
                  alt="Admin Local" 
                  className="w-10 h-10 rounded-full mr-3"
                  data-testid="review-avatar-admin"
                />
                <div>
                  <h4 className="font-semibold" data-testid="review-name-admin">José M.</h4>
                  <div className="flex text-yellow-400 text-sm">
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                  </div>
                </div>
              </div>
              <p className="text-muted-foreground" data-testid="review-text-admin">
                "Profissionalismo, excelência, tecnologia, seriedade. Tanto o cliente como a viatura sai a ganhar. 
                Serviço muito eficiente. Equipa muito competente, de confiança, e simpática."
              </p>
              <span className="text-sm text-muted-foreground mt-2 block" data-testid="review-date-admin">Há 2 semanas</span>
            </Card>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicos" className="py-24 bg-background" data-testid="services-section">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-foreground" data-testid="services-title">Serviços Premium</h2>
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed" data-testid="services-description">
              Oferecemos uma gama completa de serviços automóveis com tecnologia de ponta 
              para manter o seu veículo em condições excecionais
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="group p-10 border-0 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2" data-testid="service-repair">
              <div className="w-20 h-20 bg-gradient-to-br from-primary to-primary/80 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300">
                <i className="fas fa-tools text-primary-foreground text-2xl"></i>
              </div>
              <h3 className="text-2xl font-bold mb-6 text-foreground">Reparações Gerais</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Reparação e manutenção completa de automóveis com diagnóstico preciso e substituição de peças originais.
              </p>
            </Card>
            
            <Card className="group p-10 border-0 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2" data-testid="service-oil">
              <div className="w-20 h-20 bg-gradient-to-br from-primary to-primary/80 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300">
                <i className="fas fa-tint text-primary-foreground text-2xl"></i>
              </div>
              <h3 className="text-2xl font-bold mb-6 text-foreground">Mudança de Óleo</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Serviço completo de mudança de óleo motor e filtros, utilizando produtos premium adequados ao seu veículo.
              </p>
            </Card>
            
            <Card className="group p-10 border-0 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2" data-testid="service-electrical">
              <div className="w-20 h-20 bg-gradient-to-br from-primary to-primary/80 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300">
                <i className="fas fa-bolt text-primary-foreground text-2xl"></i>
              </div>
              <h3 className="text-2xl font-bold mb-6 text-foreground">Sistema Elétrico</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Diagnóstico avançado e reparação completa do sistema elétrico, alternador, motor de arranque e bateria.
              </p>
            </Card>
            
            <Card className="group p-10 border-0 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2" data-testid="service-brakes">
              <div className="w-20 h-20 bg-gradient-to-br from-primary to-primary/80 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300">
                <i className="fas fa-shield-alt text-primary-foreground text-2xl"></i>
              </div>
              <h3 className="text-2xl font-bold mb-6 text-foreground">Sistema de Travões</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Revisão completa e reparação do sistema de travagem com substituição profissional de pastilhas e discos.
              </p>
            </Card>
            
            <Card className="group p-10 border-0 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2" data-testid="service-ac">
              <div className="w-20 h-20 bg-gradient-to-br from-primary to-primary/80 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300">
                <i className="fas fa-snowflake text-primary-foreground text-2xl"></i>
              </div>
              <h3 className="text-2xl font-bold mb-6 text-foreground">Ar Condicionado</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Manutenção especializada e reparação de sistemas de ar condicionado e climatização automotiva.
              </p>
            </Card>
            
            <Card className="group p-10 border-0 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2" data-testid="service-diagnostics">
              <div className="w-20 h-20 bg-gradient-to-br from-primary to-primary/80 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300">
                <i className="fas fa-laptop-code text-primary-foreground text-2xl"></i>
              </div>
              <h3 className="text-2xl font-bold mb-6 text-foreground">Diagnóstico Avançado</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Diagnóstico computorizado de última geração para identificação precisa e rápida de qualquer problema.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacto" className="py-20 bg-secondary/30" data-testid="contact-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground" data-testid="contact-title">Contacto</h2>
            <p className="text-lg text-muted-foreground" data-testid="contact-description">
              Entre em contacto connosco para mais informações ou para agendar uma visita
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <Card className="p-6" data-testid="contact-info">
                <h3 className="text-2xl font-semibold mb-6 flex items-center">
                  <i className="fas fa-info-circle text-primary mr-3"></i>
                  Informações de Contacto
                </h3>
                
                <div className="space-y-4">
                  <div className="flex items-start space-x-4" data-testid="contact-address">
                    <i className="fas fa-map-marker-alt text-primary text-xl mt-1"></i>
                    <div>
                      <h4 className="font-semibold mb-1">Morada</h4>
                      <p className="text-muted-foreground">R. de Tourinhas<br />5000-662 Vila Real, Portugal</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4" data-testid="contact-phone">
                    <i className="fas fa-phone text-primary text-xl mt-1"></i>
                    <div>
                      <h4 className="font-semibold mb-1">Telefone</h4>
                      <p className="text-muted-foreground">
                        Contacto através do website ou visita presencial
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4" data-testid="contact-website">
                    <i className="fas fa-globe text-primary text-xl mt-1"></i>
                    <div>
                      <h4 className="font-semibold mb-1">Website</h4>
                      <a href="https://polvora-automotive-solutions.negocio.site/" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/80 transition-colors duration-200">
                        polvora-automotive-solutions.negocio.site
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4" data-testid="contact-hours">
                    <i className="fas fa-clock text-primary text-xl mt-1"></i>
                    <div>
                      <h4 className="font-semibold mb-3">Horário de Funcionamento</h4>
                      <div className="space-y-2 text-sm text-muted-foreground">
                        <div className="flex justify-between">
                          <span>Segunda a Sexta:</span>
                          <span>8:30 - 13:00, 14:30 - 18:30</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Sábado e Domingo:</span>
                          <span className="text-accent">Fechado</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
              
              <Card className="p-8 bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20" data-testid="contact-credentials">
                <h3 className="text-2xl font-bold mb-6 text-foreground">A Nossa Credibilidade</h3>
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
                        <i className="fas fa-users text-primary-foreground text-xl"></i>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-primary">1500+</div>
                        <div className="text-sm text-muted-foreground">Clientes Satisfeitos</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
                        <i className="fas fa-calendar-alt text-primary-foreground text-xl"></i>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-primary">30</div>
                        <div className="text-sm text-muted-foreground">Anos de Experiência</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
                        <i className="fas fa-star text-primary-foreground text-xl"></i>
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <div className="flex text-yellow-500">
                            <i className="fas fa-star"></i>
                            <i className="fas fa-star"></i>
                            <i className="fas fa-star"></i>
                            <i className="fas fa-star"></i>
                            <i className="fas fa-star"></i>
                          </div>
                          <span className="text-lg font-bold text-primary">4.9</span>
                        </div>
                        <div className="text-sm text-muted-foreground">Avaliação Google</div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
            
            <Card className="overflow-hidden" data-testid="contact-map">
              <div className="p-4 bg-muted">
                <h3 className="text-lg font-semibold">Localização no Mapa</h3>
              </div>
              <div className="h-96">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3009.2623425959587!2d-7.740821923504014!3d41.29236299765439!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd3b4b5da251d237%3A0xaada3e53cb7dc907!2sP%C3%B3lvora%20automotive%20solutions!5e0!3m2!1sen!2spt!4v1703875920000!5m2!1sen!2spt" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                  title="Pólvora Automotive Solutions Location"
                  data-testid="google-maps-embed"
                />
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-12" data-testid="footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="text-2xl font-bold mb-4" data-testid="footer-logo">
              <i className="fas fa-car mr-2"></i>Pólvora Automotive Solutions
            </div>
            <p className="text-background/80 mb-6" data-testid="footer-description">
              Oficina Multimarcas Especializada em Mecânica e Mecatrónica
            </p>
            <div className="flex justify-center space-x-6 mb-8" data-testid="footer-links">
              <a href="mailto:info@polvora-automotive.pt" className="text-background/80 hover:text-background transition-colors duration-200" data-testid="footer-email">
                <i className="fas fa-envelope text-xl"></i>
              </a>
              <a href="https://polvora-automotive-solutions.negocio.site/" target="_blank" rel="noopener noreferrer" className="text-background/80 hover:text-background transition-colors duration-200" data-testid="footer-website">
                <i className="fas fa-globe text-xl"></i>
              </a>
              <a href="https://maps.app.goo.gl/yourPolvora" target="_blank" rel="noopener noreferrer" className="text-background/80 hover:text-background transition-colors duration-200" data-testid="footer-maps">
                <i className="fas fa-map-marker-alt text-xl"></i>
              </a>
            </div>
            <div className="border-t border-background/20 pt-8">
              <p className="text-background/60 text-sm" data-testid="footer-copyright">
                © 2024 Pólvora Automotive Solutions. Todos os direitos reservados.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
