import React from 'react';
import { NavLink } from 'react-router-dom';
import { Award, PenTool as Tool, CheckSquare, Shield } from 'lucide-react';

export const Empresa: React.FC = () => {
  return (
    <div className="flex-1 bg-slate-50 w-full">
      {/* Page Header */}
      <section className="bg-primary-navy py-20 text-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-accent-yellow font-display font-bold tracking-widest text-sm uppercase">
            REPICKY CHILE
          </span>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-white tracking-tight leading-tight">
            Quiénes Somos
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto text-sm sm:text-base">
            Comprometidos con el desarrollo de la ingeniería de aireación en Chile y Sudamérica por más de una década.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Column 1 - Story */}
          <div className="space-y-6">
            <h2 className="font-display font-extrabold text-3xl text-primary-navy tracking-tight">
              Una década entregando confianza y soporte técnico en aireación
            </h2>
            <p className="text-gray-600 leading-relaxed text-pretty">
              <strong>Repicky Chile</strong> nace de la necesidad de proveer equipamiento de aireación industrial robusto y con un servicio de posventa real en el país. A lo largo de estos 10 años, nos hemos consolidado como un partner clave para empresas sanitarias, consultoras ambientales, la industria acuícola y plantas químicas.
            </p>
            <p className="text-gray-600 leading-relaxed text-pretty">
              Nuestra filosofía comercial no consiste solo en vender equipos, sino en garantizar que cada soplador y difusor funcione de manera óptima en las condiciones climáticas y geográficas de cada cliente, desde el desierto de Atacama hasta la Patagonia.
            </p>
            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3">
                <CheckSquare className="text-amber-600 shrink-0 mt-1" size={18} />
                <span className="text-sm text-gray-700">
                  Importación directa y control de calidad riguroso en fábrica.
                </span>
              </div>
              <div className="flex items-start gap-3">
                <CheckSquare className="text-amber-600 shrink-0 mt-1" size={18} />
                <span className="text-sm text-gray-700">
                  Asesoría en dimensionamiento hidráulico y neumático.
                </span>
              </div>
              <div className="flex items-start gap-3">
                <CheckSquare className="text-amber-600 shrink-0 mt-1" size={18} />
                <span className="text-sm text-gray-700">
                  Compromiso con la eficiencia energética y la reducción de huella de carbono.
                </span>
              </div>
            </div>
          </div>

          {/* Column 2 - Workshop Highlight */}
          <div className="relative">
            <div className="absolute -inset-4 bg-amber-500/10 rounded-2xl -rotate-1 transform pointer-events-none" />
            <div className="relative bg-white rounded-2xl p-8 border border-slate-100 shadow-xl space-y-6">
              <div className="flex items-center gap-4 border-b border-gray-100 pb-4">
                <div className="bg-amber-50 text-amber-600 p-3 rounded-lg">
                  <Award size={24} />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-primary-navy">
                    Taller de Servicio Técnico Autorizado
                  </h3>
                  <p className="text-xs text-gray-400">Ubicado en Santiago, Ñuñoa</p>
                </div>
              </div>

              <p className="text-sm text-gray-600 leading-relaxed text-pretty">
                Contamos con talleres locales equipados con balanceadores dinámicos, bancos de prueba hidráulicos y herramientas especializadas para la reparación de sopladores bilobulares y trilobulares de **todas las marcas líderes del mercado** (como Aerzen, Kaeser, Robuschi, Busch, Gardner Denver, entre otras).
              </p>

              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="bg-slate-50 p-4 rounded-xl border border-gray-100">
                  <span className="block font-display font-extrabold text-2xl text-amber-600">100%</span>
                  <span className="text-xs text-gray-500 font-medium uppercase">Repuestos Originales</span>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-gray-100">
                  <span className="block font-display font-extrabold text-2xl text-amber-600">24h</span>
                  <span className="text-xs text-gray-500 font-medium uppercase">Respuesta de Emergencia</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values & Team */}
      <section className="bg-slate-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-amber-600 font-display font-bold tracking-widest text-sm uppercase">
              PILARES CORPORATIVOS
            </span>
            <h2 className="font-display font-extrabold text-3xl text-primary-navy tracking-tight">
              Nuestros Valores
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 space-y-4 text-center flex flex-col items-center">
              <div className="bg-amber-50 text-amber-600 p-3.5 rounded-full w-fit">
                <Shield size={24} />
              </div>
              <h3 className="font-display font-bold text-lg text-primary-navy">Excelencia Técnica</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Cada equipo es sometido a un exigente protocolo de pruebas antes del despacho. No dejamos espacio para fallas mecánicas.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 space-y-4 text-center flex flex-col items-center">
              <div className="bg-amber-50 text-amber-600 p-3.5 rounded-full w-fit">
                <Tool size={24} />
              </div>
              <h3 className="font-display font-bold text-lg text-primary-navy">Soporte Local Integral</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Brindamos un servicio de acompañamiento real post-venta. Si ocurre una detención imprevista, nuestro equipo de soporte técnico responde rápidamente.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 space-y-4 text-center flex flex-col items-center">
              <div className="bg-amber-50 text-amber-600 p-3.5 rounded-full w-fit">
                <Award size={24} />
              </div>
              <h3 className="font-display font-bold text-lg text-primary-navy">Compromiso Sustentable</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Ayudamos a optimizar el consumo eléctrico de plantas de tratamiento en Chile mediante sistemas de aireación eficientes y regulados.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        <h2 className="font-display font-extrabold text-3xl text-primary-navy max-w-2xl mx-auto leading-tight">
          ¿Quieres cotizar o necesitas realizar mantención a tus sopladores?
        </h2>
        <div className="flex justify-center gap-4">
          <NavLink
            to="/contacto"
            className="bg-accent-yellow hover:bg-yellow-500 text-primary-navy font-display font-bold px-8 py-3.5 rounded-lg shadow-lg hover:shadow-yellow-500/20 transition-all transform hover:-translate-y-0.5"
          >
            Formulario de Cotización
          </NavLink>
        </div>
      </section>
    </div>
  );
};
