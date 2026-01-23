import { ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import serviceCalhas from '@/assets/service-calhas.jpg';
import serviceCoifas from '@/assets/service-coifas.jpg';
import serviceRufos from '@/assets/service-rufos.jpg';
import serviceEstruturas from '@/assets/service-estruturas.jpg';

const ServicesSection = () => {
  const services = [
    {
      image: serviceCalhas,
      title: 'Instalação de Calhas em Aço Inox',
      description:
        'Fabricação e instalação de calhas em aço inox com medidas sob medida para garantir o escoamento perfeito da água.',
      features: ['Medidas sob medida', 'Sistema sem emendas', 'Fixação técnica com garantia'],
    },
    {
      image: serviceCoifas,
      title: 'Fabricação de Coifas Industriais',
      description:
        'Coifas em aço inox de alta resistência, projetadas para atender às normas sanitárias e garantir eficiência térmica.',
      features: ['Compatíveis com normas sanitárias', 'Materiais resistentes à corrosão', 'Acabamento profissional'],
    },
    {
      image: serviceRufos,
      title: 'Limpeza e Manutenção de Coifas',
      description:
        'Serviço especializado de limpeza de coifas, filtros e dutos para aumentar a segurança e a vida útil do sistema.',
      features: ['Retira gordura e resíduos', 'Limpeza técnica de filtros', 'Manutenção preventiva e corretiva'],
    },
  ];

  return (
    <section id="servicos" className="section-padding bg-background">
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="section-badge mb-4">Nossos Serviços</span>
          <h2 className="section-title text-foreground mt-4">
            Excelência em <span className="gradient-text">Calhas e Coifas</span>
          </h2>
          <p className="section-subtitle mx-auto mt-4">
            Soluções completas sob medida para residências, comércios e indústrias em Ribeirão Preto.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="card-service group">
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-metal-dark/80 via-transparent to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-heading font-bold text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-2 text-sm text-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a href="https://wa.me/5516999999999" target="_blank" rel="noopener noreferrer">
                  <Button variant="ghost" className="text-accent hover:text-accent hover:bg-accent/10 p-0 h-auto font-semibold">
                    Solicitar orçamento pelo WhatsApp
                    <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                  </Button>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="mt-16 p-8 rounded-2xl bg-gradient-to-r from-primary to-primary/80 text-primary-foreground text-center">
          <h3 className="text-2xl font-heading font-bold mb-2">
            Precisa de uma visita técnica gratuita?
          </h3>
          <p className="text-primary-foreground/80 mb-6 max-w-2xl mx-auto">
            Nossa equipe técnica está pronta para avaliar sua necessidade e oferecer a melhor solução em aço inox.
          </p>
          <a href="https://wa.me/5516999999999" target="_blank" rel="noopener noreferrer">
            <Button className="btn-primary">
              Agendar visita técnica gratuita
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
