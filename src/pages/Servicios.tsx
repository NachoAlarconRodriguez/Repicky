import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Settings, 
  RefreshCw, 
  Eye, 
  ArrowRight, 
  Wrench, 
  Cpu, 
  Activity, 
  Layers, 
  Compass, 
  FileCheck, 
  ShieldCheck, 
  MapPin, 
  Truck
} from 'lucide-react';

interface ServiceItem {
  icon: React.ComponentType<{ size: number }>;
  title: string;
  desc: string;
}

export const Servicios: React.FC = () => {
  const steps = [
    {
      num: "01",
      title: "Recepción y Desarmado",
      desc: "Inspección visual inicial, desarme completo del soplador y limpieza por ultrasonido de todas las piezas críticas."
    },
    {
      num: "02",
      title: "Diagnóstico y Cotización",
      desc: "Metrología de precisión de ejes, rotores y carcasas. Elaboramos un reporte técnico detallado y presupuesto antes de intervenir."
    },
    {
      num: "03",
      title: "Reparación y Rectificado",
      desc: "Reemplazo de rodamientos y sellos de laberinto, rectificado de lóbulos, balanceo dinámico y ajuste de holguras según especificaciones de fábrica."
    },
    {
      num: "04",
      title: "Pruebas y Entrega",
      desc: "Prueba de funcionamiento en banco de rodaje a velocidad de operación nominal, medición de temperatura y nivel de vibración final."
    }
  ];

  // The 16 services from the legacy website grouped and represented in detail
  const detailedServices: ServiceItem[] = [
    {
      icon: Wrench,
      title: "Instalación y Montaje",
      desc: "Servicio especializado de instalación, montaje y desmontaje en terreno para sopladores de aire y difusores."
    },
    {
      icon: Cpu,
      title: "Manutención de Bombas de Elevación",
      desc: "Mantenimiento preventivo, alineación y calibración operativa de bombas de elevación hidráulicas."
    },
    {
      icon: Settings,
      title: "Reparación de Bombas de Elevación",
      desc: "Servicio técnico correctivo, reconstrucción de impulsores y cambio de componentes mecánicos."
    },
    {
      icon: RefreshCw,
      title: "Mantención de Sopladores",
      desc: "Planes periódicos de calibración, cambios de aceite de alta temperatura, filtros y correas en terreno."
    },
    {
      icon: Activity,
      title: "Mantención de Aireadores Superficiales",
      desc: "Mantención mecánica e hidráulica de aireadores superficiales en estanques biológicos y lagunas."
    },
    {
      icon: Layers,
      title: "Ingeniería Básica y de Detalle",
      desc: "Cálculo y diseño de pérdidas de carga, piping de distribución de aire y dimensionamiento hidráulico."
    },
    {
      icon: Compass,
      title: "Desarrollo de Proyectos",
      desc: "Ejecución de proyectos de aireación llave en mano para plantas sanitarias e industriales."
    },
    {
      icon: FileCheck,
      title: "Diseño y Valorizaciones de Proyectos",
      desc: "Estudios de factibilidad técnica, presupuestos y cotizaciones de equipamiento hidráulico a medida."
    },
    {
      icon: Eye,
      title: "Puesta en Marcha de Sopladores",
      desc: "Comisionamiento, control de sentido de giro, ajustes de válvulas de seguridad y puesta en marcha formal."
    },
    {
      icon: ShieldCheck,
      title: "Soporte Post-Venta Repicky",
      desc: "Soporte exclusivo post-venta para todos los modelos de sopladores Repicky con repuestos en stock."
    },
    {
      icon: MapPin,
      title: "Servicio con Personal en Terreno",
      desc: "Ingenieros y técnicos especialistas listos para intervenir directamente en las instalaciones del cliente."
    },
    {
      icon: Layers,
      title: "Repuestos Originales en Plaza",
      desc: "Amplio stock disponible de rodamientos, sellos, correas y filtros en Santiago de Chile para atención inmediata."
    },
    {
      icon: Truck,
      title: "Despacho a todo Chile",
      desc: "Logística y distribución segura de equipos sopladores y repuestos críticos a cualquier región del país."
    },
    {
      icon: Compass,
      title: "Atención Especializada Nacional",
      desc: "Atención de emergencias y visitas de levantamiento técnico en cualquier parte de Chile."
    },
    {
      icon: FileCheck,
      title: "Asesorías en Tratamiento de Aguas",
      desc: "Consultorías en tratamiento de aguas, Riles, lodos activos y sistemas de transporte neumático industrial."
    },
    {
      icon: Cpu,
      title: "Ingeniería de Aire Completa",
      desc: "Diseño conceptual, desarrollo metalmecánico y montaje final de equipos de impulsión de aire."
    }
  ];

  return (
    <div className="flex-1 bg-slate-50 w-full">
      {/* Header */}
      <section className="bg-primary-navy py-16 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-accent-yellow font-display font-bold tracking-widest text-sm uppercase">
            SOPORTE TÉCNICO AUTORIZADO
          </span>
          <h1 className="font-display font-extrabold text-4xl text-white tracking-tight">
            Servicios y Mantenimiento
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto text-sm sm:text-base">
            Talleres especializados en Chile para garantizar la continuidad operativa de sus sistemas de soplado de cualquier marca.
          </p>
        </div>
      </section>

      {/* Services Grid (Main Categories) */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Service 1 */}
          <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-md space-y-6">
            <div className="bg-amber-50 text-amber-600 p-4 rounded-xl w-fit">
              <Settings size={32} />
            </div>
            <h3 className="font-display font-bold text-xl text-primary-navy">
              Mantenimiento Preventivo y Correctivo
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed text-pretty">
              Realizamos mantenciones periódicas programadas en terreno o en nuestros talleres. Cambios de aceite lubricante especial para alta temperatura, filtros de aspiración, correas de transmisión y alineación láser de poleas.
            </p>
          </div>

          {/* Service 2 */}
          <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-md space-y-6">
            <div className="bg-amber-50 text-amber-600 p-4 rounded-xl w-fit">
              <RefreshCw size={32} />
            </div>
            <h3 className="font-display font-bold text-xl text-primary-navy">
              Overhaul Completo Multimarca
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed text-pretty">
              Reparación integral de sopladores desgastados. Recuperamos holguras nominales internas, cambiamos retenes de vitón, rodamientos SKF/FAG de precisión de juego C3, balanceo dinámico de rotores y rectificado de carcasas dañadas.
            </p>
          </div>

          {/* Service 3 */}
          <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-md space-y-6">
            <div className="bg-amber-50 text-amber-600 p-4 rounded-xl w-fit">
              <Eye size={32} />
            </div>
            <h3 className="font-display font-bold text-xl text-primary-navy">
              Puesta en Marcha y Diagnóstico
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed text-pretty">
              Nuestros ingenieros se desplazan a terreno en cualquier región de Chile para realizar la supervisión de montaje, puesta en marcha y medición de parámetros críticos de operación (amperaje, contrapresión y temperatura).
            </p>
          </div>
        </div>
      </section>

      {/* New Detailed Services Listing Grid */}
      <section className="bg-white py-20 border-t border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-amber-600 font-display font-bold tracking-widest text-sm uppercase">
              COBERTURA COMPLETA
            </span>
            <h2 className="font-display font-extrabold text-3xl text-primary-navy tracking-tight">
              Cartera Integral de Servicios de Ingeniería
            </h2>
            <p className="text-gray-600">
              Listado detallado de todas las soluciones operativas, técnicas y logísticas que entregamos a lo largo del país.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {detailedServices.map((service, index) => (
              <div 
                key={index} 
                className="bg-slate-50 p-6 rounded-2xl border border-slate-100 hover:border-accent-yellow/30 hover:bg-white hover:shadow-lg transition-all duration-300 flex flex-col space-y-3"
              >
                <div className="bg-white text-amber-600 p-2.5 rounded-xl w-fit shadow-sm border border-slate-200/50">
                  <service.icon size={20} />
                </div>
                <h4 className="font-display font-bold text-sm text-primary-navy leading-snug">
                  {service.title}
                </h4>
                <p className="text-xs text-gray-500 leading-relaxed text-pretty">
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Repair Methodology */}
      <section className="bg-slate-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-amber-600 font-display font-bold tracking-widest text-sm uppercase">
              METODOLOGÍA DE TRABAJO
            </span>
            <h2 className="font-display font-extrabold text-3xl text-primary-navy tracking-tight">
              Proceso de Reparación en Taller
            </h2>
            <p className="text-gray-600">
              Garantizamos la trazabilidad completa del servicio técnico con altos estándares de precisión industrial.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-4 relative overflow-hidden group">
                <span className="absolute right-4 top-4 font-display font-extrabold text-4xl text-slate-100 group-hover:text-amber-50 transition-colors duration-300">
                  {step.num}
                </span>
                <h3 className="font-display font-bold text-lg text-primary-navy relative z-10">
                  {step.title}
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed relative z-10 text-pretty">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brands Callout */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
        <div className="space-y-4">
          <span className="text-amber-600 font-display font-bold tracking-widest text-sm uppercase">
            COMPATIBILIDAD
          </span>
          <h2 className="font-display font-extrabold text-3xl text-primary-navy tracking-tight">
            Reparación de Todas las Marcas de Sopladores
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-sm leading-relaxed">
            Aunque proveemos equipos Repicky de fábrica, contamos con repuestos, herramientas y planos de calibración para marcas industriales globales.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 text-sm font-display font-semibold text-gray-500">
          {["AERZEN", "ROBUSCHI", "KAESER", "GARDNER DENVER", "BUSCH", "TUTHILL", "ROOTS", "SUTORBILT"].map((brand, i) => (
            <span key={i} className="bg-white border border-gray-200/80 px-6 py-3.5 rounded-xl shadow-sm text-primary-navy">
              {brand}
            </span>
          ))}
        </div>
      </section>

      {/* CTA Box */}
      <section className="bg-primary-navy text-white py-16 text-center">
        <div className="max-w-4xl mx-auto px-4 space-y-6">
          <h2 className="font-display font-extrabold text-3xl">
            ¿Su soplador presenta ruidos o temperatura fuera de lo común?
          </h2>
          <p className="text-gray-300 text-sm max-w-xl mx-auto">
            Agende un diagnóstico preventivo en nuestro taller. Retiramos y entregamos equipos en Santiago o despachamos a regiones.
          </p>
          <div className="pt-2">
            <NavLink
              to="/contacto"
              className="inline-flex items-center gap-2 bg-accent-yellow hover:bg-yellow-500 text-primary-navy font-display font-bold px-8 py-3.5 rounded-lg shadow-lg hover:shadow-yellow-500/20 transition-all"
            >
              Agendar Diagnóstico Técnico
              <ArrowRight size={18} />
            </NavLink>
          </div>
        </div>
      </section>
    </div>
  );
};
