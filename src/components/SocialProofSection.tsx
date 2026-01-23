import { useState } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { 
  Carousel, 
  CarouselContent, 
  CarouselItem, 
  CarouselNext, 
  CarouselPrevious 
} from "@/components/ui/carousel";
import { Star, Quote, Instagram, Facebook } from 'lucide-react';
import { Button } from './ui/button';

const SocialProofSection = () => {
  const latestWorks = [
    {
      id: 1,
      title: 'Instalação de Calha Inox - Residencial',
      image: 'https://images.unsplash.com/photo-1632759162351-140c7e436ec0?q=80&w=800&auto=format&fit=crop',
      category: 'Calhas'
    },
    {
      id: 2,
      title: 'Coifa Industrial - Restaurante',
      image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=800&auto=format&fit=crop',
      category: 'Coifas'
    },
    {
      id: 3,
      title: 'Manutenção de Dutos - Industrial',
      image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=800&auto=format&fit=crop',
      category: 'Manutenção'
    },
    {
      id: 4,
      title: 'Estrutura Inox - Comercial',
      image: 'https://images.unsplash.com/photo-1517646272486-a2c99a5438c7?q=80&w=800&auto=format&fit=crop',
      category: 'Estruturas'
    }
  ];

  const testimonials = [
    {
      name: "João Silva",
      role: "Proprietário de Restaurante",
      text: "A instalação da coifa foi rápida e o acabamento em inox ficou perfeito. O sistema de exaustão é muito eficiente!",
      rating: 5
    },
    {
      name: "Maria Oliveira",
      role: "Condomínio Residencial",
      text: "As calhas instaladas pela LA Calhas resolveram nosso problema de infiltração. Equipe técnica muito qualificada.",
      rating: 5
    },
    {
      name: "Ricardo Santos",
      role: "Indústria Metalúrgica",
      text: "Serviço de limpeza de dutos impecável. Aumentou muito a segurança da nossa cozinha industrial.",
      rating: 5
    }
  ];

  return (
    <section id="trabalhos" className="section-padding bg-background overflow-hidden">
      <div className="section-container">
        {/* Title */}
        <div className="text-center mb-16">
          <span className="section-badge mb-4">Portfólio</span>
          <h2 className="section-title text-foreground mt-4">
            Nossos <span className="gradient-text">trabalhos mais recentes</span>
          </h2>
          <p className="section-subtitle mx-auto mt-4">
            Veja instalações reais feitas pela nossa equipe em Ribeirão Preto e região.
          </p>
        </div>

        {/* Carousel of Works */}
        <div className="mb-24 px-12 relative">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {latestWorks.map((work) => (
                <CarouselItem key={work.id} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                    <Card className="border-none shadow-none bg-transparent group cursor-pointer">
                      <CardContent className="p-0">
                        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl mb-4">
                          <img 
                            src={work.image} 
                            alt={work.title}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                          <div className="absolute top-4 left-4">
                            <span className="px-3 py-1 bg-accent text-accent-foreground text-xs font-bold rounded-full">
                              {work.category}
                            </span>
                          </div>
                        </div>
                        <h3 className="font-heading font-bold text-lg text-foreground group-hover:text-accent transition-colors">
                          {work.title}
                        </h3>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-0" />
            <CarouselNext className="right-0" />
          </Carousel>
        </div>

        {/* Tangible Proof Section (Before/After & Team) */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-24">
          <div className="space-y-6">
            <h3 className="text-3xl font-heading font-bold text-foreground">
              Qualidade que você <span className="gradient-text">consegue ver</span>
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Trabalhamos com transparência e foco no resultado final. Nossas revisões completas garantem que seu sistema de calhas e coifas funcione perfeitamente por anos.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl overflow-hidden shadow-md">
                <img src="https://images.unsplash.com/photo-1590674899484-13da0d1b58f5?q=80&w=400&auto=format&fit=crop" alt="Equipe em serviço" className="h-40 w-full object-cover" />
                <p className="text-xs p-2 text-center bg-muted text-muted-foreground">Equipe em serviço</p>
              </div>
              <div className="rounded-xl overflow-hidden shadow-md">
                <img src="https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=400&auto=format&fit=crop" alt="Acabamento inox" className="h-40 w-full object-cover" />
                <p className="text-xs p-2 text-center bg-muted text-muted-foreground">Acabamento técnico</p>
              </div>
            </div>
          </div>
          <div className="bg-metal-dark p-8 rounded-3xl text-primary-foreground relative overflow-hidden">
             <div className="relative z-10">
                <blockquote className="text-2xl font-heading italic mb-6">
                  "A instalação foi rápida e sem complicações. Atendimento excelente e material de primeira."
                </blockquote>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center font-bold">L</div>
                  <div>
                    <p className="font-bold">L.A. Construtora</p>
                    <p className="text-sm text-primary-foreground/60">Parceiro Estratégico</p>
                  </div>
                </div>
             </div>
             <div className="absolute top-0 right-0 p-8 opacity-10">
                <Quote size={120} />
             </div>
          </div>
        </div>

        {/* Testimonials */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-heading font-bold text-foreground">
              O que nossos <span className="gradient-text">clientes dizem</span>
            </h3>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-muted p-6 rounded-2xl border border-border">
                <div className="flex text-yellow-500 mb-4">
                  {[...Array(t.rating)].map((_, j) => (
                    <Star key={j} size={16} fill="currentColor" />
                  ))}
                </div>
                <p className="text-foreground italic mb-6 text-sm">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-xs">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-foreground">{t.name}</h4>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Social Media Integration */}
        <div className="text-center p-12 bg-accent/5 rounded-3xl border border-accent/10">
          <h3 className="text-xl font-heading font-bold text-foreground mb-4">Siga nosso trabalho real</h3>
          <p className="text-muted-foreground mb-8">Acompanhe fotos e vídeos de nossas instalações diárias no Facebook e Instagram.</p>
          <div className="flex justify-center gap-4">
            <Button className="bg-[#1877F2] hover:bg-[#1877F2]/90 text-white">
              <Facebook className="mr-2 h-5 w-5" />
              Ver no Facebook
            </Button>
            <Button className="bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] hover:opacity-90 text-white border-none">
              <Instagram className="mr-2 h-5 w-5" />
              Ver no Instagram
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialProofSection;
