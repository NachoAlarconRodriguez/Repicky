import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { ArrowRight, Settings, ShieldCheck, PenTool as Tool, CheckCircle } from 'lucide-react';

interface Slide {
  image: string;
  title: string;
  subtitle: string;
  description: string;
  cta: string;
  link: string;
}

export const Home: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides: Slide[] = [
    {
      image: '/images/soplador-roots.png',
      title: 'Sopladores de Lóbulos Rotativos',
      subtitle: 'TECNOLOGÍA ROOTS DE ALTA EFICIENCIA',
      description: 'Equipos robustos de alto caudal para plantas de tratamiento de aguas, transporte neumático y procesos industriales exigentes.',
      cta: 'Ver Sopladores',
      link: '/productos'
    },
    {
      image: '/images/soplador-canal.png',
      title: 'Sopladores de Canal Lateral',
      subtitle: 'RENDIMIENTO COMPACTO Y SILENCIOSO',
      description: 'Perfectos para aplicaciones de vacío y presión media con requerimiento continuo de aire exento de aceite.',
      cta: 'Ver Canal Lateral',
      link: '/productos'
    },
    {
      image: '/images/difusores.png',
      title: 'Sistemas de Difusión de Aire',
      subtitle: 'MÁXIMA TRANSFERENCIA DE OXÍGENO',
      description: 'Difusores de burbuja fina tipo plato y tubulares con membranas de EPDM y silicona de alta durabilidad.',
      cta: 'Ver Difusores',
      link: '/productos'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="flex-1 w-full bg-slate-50">
      {/* Hero Section */}
      <section className="relative h-[600px] w-full bg-primary-navy overflow-hidden">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            {/* Dark gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary-navy via-primary-navy/85 to-transparent z-10" />
            
            {/* Background image */}
            <img
              src={slide.image}
              alt={slide.title}
              className="absolute inset-0 w-full h-full object-cover object-center transform scale-105 transition-transform duration-10000 ease-linear"
            />

            {/* Slide Content */}
            <div className="absolute inset-0 z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
              <div className="max-w-2xl text-white space-y-6">
                <span className="inline-block text-accent-yellow font-display font-bold text-xs sm:text-sm tracking-widest uppercase bg-white/10 px-3 py-1 rounded-full">
                  {slide.subtitle}
                </span>
                <h1 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-tight text-balance">
                  {slide.title}
                </h1>
                <p className="text-gray-300 text-base sm:text-lg leading-relaxed text-pretty">
                  {slide.description}
                </p>
                <div className="flex flex-wrap gap-4 pt-2">
                  <NavLink
                    to={slide.link}
                    className="inline-flex items-center gap-2 bg-accent-yellow hover:bg-yellow-500 text-primary-navy font-display font-bold px-6 py-3 rounded-lg shadow-lg hover:shadow-yellow-500/20 transition-all"
                  >
                    {slide.cta}
                    <ArrowRight size={18} />
                  </NavLink>
                  <NavLink
                    to="/contacto"
                    className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-display font-bold px-6 py-3 rounded-lg transition-all"
                  >
                    Cotizar Ahora
                  </NavLink>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Slide Indicators */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-30 flex gap-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-12 h-1.5 rounded-full transition-all duration-300 ${
                index === currentSlide ? 'bg-accent-yellow' : 'bg-white/30 hover:bg-white/50'
              }`}
              aria-label={`Ir al slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Welcome & Value Proposition */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-amber-600 font-display font-bold tracking-widest text-sm uppercase">
              REPICKY CHILE
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-primary-navy tracking-tight leading-tight">
              Líderes en Sopladores, Aireadores y Difusores de Aireación
            </h2>
            <p className="text-gray-600 leading-relaxed text-pretty">
              Con más de 10 años en el mercado chileno, nos caracterizamos por proveer soluciones integrales de aireación de alta fiabilidad. Contamos con talleres locales en Santiago equipados con maquinaria especializada para realizar mantenciones preventivas y correctivas de cualquier marca de sopladores.
            </p>
            <p className="text-gray-600 leading-relaxed text-pretty">
              Nuestro personal calificado acompaña su proyecto desde el inicio: desde la asesoría de ingeniería sin costo hasta la puesta en marcha final en terreno.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="flex gap-3">
                <CheckCircle className="text-amber-600 shrink-0 mt-1" size={20} />
                <div>
                  <h4 className="font-bold text-primary-navy">+10 Años</h4>
                  <p className="text-xs text-gray-500">De experiencia local</p>
                </div>
              </div>
              <div className="flex gap-3">
                <CheckCircle className="text-amber-600 shrink-0 mt-1" size={20} />
                <div>
                  <h4 className="font-bold text-primary-navy">Taller Local</h4>
                  <p className="text-xs text-gray-500">Servicio técnico multimarca</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Decorative image card */}
          <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
            <img
              src="/images/taller.png"
              alt="Taller técnico Repicky Chile"
              className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary-navy/80 via-transparent to-transparent flex items-end p-8">
              <div className="text-white">
                <span className="text-xs text-accent-yellow font-bold uppercase tracking-widest">Taller en Santiago</span>
                <h3 className="font-display font-bold text-xl mt-1">Soporte Técnico Especializado</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Categories Section */}
      <section className="bg-slate-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-amber-600 font-display font-bold tracking-widest text-sm uppercase">
              NUESTRO CATÁLOGO
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-primary-navy tracking-tight">
              Equipos de Alta Ingeniería para Procesos de Aire
            </h2>
            <p className="text-gray-600">
              Ofrecemos sopladores y difusores diseñados bajo estrictas normas de calidad industrial para asegurar continuidad operativa y bajo consumo de energía.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col group">
              <div className="relative h-64 overflow-hidden">
                <img
                  src="/images/soplador-roots.png"
                  alt="Sopladores Bilobulares"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="font-display font-bold text-xl text-primary-navy">
                    Sopladores Bilobulares (Tipo Roots)
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">
                    Equipos de lóbulos rotativos para trabajo pesado. Ideales para aireación biológica en plantas de tratamiento y sistemas de transporte neumático.
                  </p>
                </div>
                <NavLink
                  to="/productos"
                  className="inline-flex items-center gap-1 text-amber-600 hover:text-amber-700 font-bold text-sm"
                >
                  Ver especificaciones
                  <ArrowRight size={16} />
                </NavLink>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col group">
              <div className="relative h-64 overflow-hidden">
                <img
                  src="/images/soplador-canal.png"
                  alt="Sopladores de Canal Lateral"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="font-display font-bold text-xl text-primary-navy">
                    Soplador de Canal Lateral
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">
                    Turbinas regenerativas compactas. Diseñadas para proporcionar flujo de aire libre de aceite, con bajo nivel de ruido y mínimo mantenimiento.
                  </p>
                </div>
                <NavLink
                  to="/productos"
                  className="inline-flex items-center gap-1 text-amber-600 hover:text-amber-700 font-bold text-sm"
                >
                  Ver especificaciones
                  <ArrowRight size={16} />
                </NavLink>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col group">
              <div className="relative h-64 overflow-hidden">
                <img
                  src="/images/difusores.png"
                  alt="Difusores de Burbuja Fina"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="font-display font-bold text-xl text-primary-navy">
                    Difusores de Burbuja Fina y Tubulares
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">
                    Componentes de alta eficiencia para transferencia de oxígeno. Membranas microperforadas que garantizan una distribución uniforme de burbujas.
                  </p>
                </div>
                <NavLink
                  to="/productos"
                  className="inline-flex items-center gap-1 text-amber-600 hover:text-amber-700 font-bold text-sm"
                >
                  Ver especificaciones
                  <ArrowRight size={16} />
                </NavLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-amber-600 font-display font-bold tracking-widest text-sm uppercase">
            VALOR AGREGADO
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-primary-navy tracking-tight">
            ¿Por qué confiar en Repicky Chile?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm space-y-4">
            <div className="bg-amber-50 text-amber-600 p-3.5 rounded-xl w-fit">
              <Settings size={28} />
            </div>
            <h3 className="font-display font-bold text-lg text-primary-navy">Asesoría Técnica Gratuita</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Analizamos sus requerimientos de caudal y contrapresión para recomendar el equipo idóneo para su planta, sin costo adicional.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm space-y-4">
            <div className="bg-amber-50 text-amber-600 p-3.5 rounded-xl w-fit">
              <Tool size={28} />
            </div>
            <h3 className="font-display font-bold text-lg text-primary-navy">Servicio Técnico Local</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Talleres propios y técnicos en terreno en todo Chile. Realizamos mantenciones rápidas utilizando repuestos originales de fábrica.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm space-y-4">
            <div className="bg-amber-50 text-amber-600 p-3.5 rounded-xl w-fit">
              <ShieldCheck size={28} />
            </div>
            <h3 className="font-display font-bold text-lg text-primary-navy">Garantía Operativa</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Nuestros sopladores son testeados antes del despacho para asegurar que cumplan con la curva de rendimiento y caudal requerida.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary-navy py-16 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-white/5 skew-y-3 transform origin-top-left -z-10" />
        <div className="max-w-4xl mx-auto px-4 space-y-6">
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white">
            ¿Necesitas un sistema de aireación a medida?
          </h2>
          <p className="text-gray-300 text-base max-w-2xl mx-auto">
            Cuéntanos sobre tu proyecto y uno de nuestros ingenieros especialistas en sopladores y difusores se pondrá en contacto para entregarte una propuesta óptima.
          </p>
          <div className="pt-2">
            <NavLink
              to="/contacto"
              className="inline-flex items-center gap-2 bg-accent-yellow hover:bg-yellow-500 text-primary-navy font-display font-bold px-8 py-3.5 rounded-lg shadow-lg hover:shadow-yellow-500/20 transition-all transform hover:-translate-y-0.5"
            >
              Contactar un Ingeniero Especialista
            </NavLink>
          </div>
        </div>
      </section>
    </div>
  );
};
