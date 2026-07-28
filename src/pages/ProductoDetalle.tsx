import React from 'react';
import { useParams, useNavigate, NavLink } from 'react-router-dom';
import { ArrowLeft, FileText, PhoneCall, Check, MessageSquare } from 'lucide-react';
import { productsData } from './Productos';

export const ProductoDetalle: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  // Find product
  const product = productsData.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="flex-1 bg-slate-50 flex flex-col items-center justify-center py-20 px-4 text-center space-y-6">
        <h2 className="font-display font-extrabold text-2xl text-primary-navy">Producto no encontrado</h2>
        <p className="text-gray-500 max-w-md">
          El equipo solicitado no existe o ha sido modificado. Vuelve a nuestro catálogo general para revisar los productos disponibles.
        </p>
        <button
          onClick={() => navigate('/productos')}
          className="inline-flex items-center gap-2 bg-primary-navy text-white px-6 py-3 rounded-lg font-bold text-sm shadow hover:bg-slate-800 transition-colors"
        >
          <ArrowLeft size={16} />
          Volver al Catálogo
        </button>
      </div>
    );
  }

  // Common benefits for industrial B2B clients
  const technicalBenefits = [
    "Diseño de bajo consumo energético para reducir gastos operativos en planta.",
    "Bajo nivel de vibraciones y emisiones acústicas gracias a la precisión del rotor.",
    "Lubricación mejorada para garantizar funcionamiento continuo 24/7 sin sobrecalentamientos.",
    "Soporte local en Chile con stock de repuestos originales de fábrica inmediato."
  ];

  return (
    <div className="flex-1 bg-slate-50 w-full py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation Actions */}
        <div className="mb-8 flex items-center justify-between">
          <button
            onClick={() => navigate('/productos')}
            className="inline-flex items-center gap-2 text-primary-navy hover:text-amber-600 font-display font-bold text-sm transition-colors"
          >
            <ArrowLeft size={18} />
            Volver al Catálogo
          </button>
          
          <div className="text-xs text-gray-400">
            <NavLink to="/" className="hover:text-primary-navy">Inicio</NavLink> /{' '}
            <NavLink to="/productos" className="hover:text-primary-navy">Productos</NavLink> /{' '}
            <span className="text-gray-600 font-medium">{product.title}</span>
          </div>
        </div>

        {/* Product Summary Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white rounded-3xl p-6 sm:p-10 border border-slate-100 shadow-xl items-start">
          
          {/* Column 1 - Image */}
          <div className="space-y-6">
            <div className="bg-slate-50 rounded-2xl overflow-hidden border border-slate-100 p-2 shadow-inner">
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-auto max-h-[450px] object-cover rounded-xl"
              />
            </div>
            
            {/* Technical Downloads */}
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 space-y-4">
              <h3 className="font-display font-bold text-sm text-primary-navy uppercase tracking-wider">
                Documentación Técnica
              </h3>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    alert("Ficha técnica simulada: Descargando catálogo técnico de Repicky en formato PDF...");
                  }}
                  className="flex-1 inline-flex justify-center items-center gap-2 bg-white border border-slate-200 text-gray-700 hover:text-amber-600 font-bold text-xs px-4 py-3 rounded-lg shadow-sm hover:border-accent-yellow transition-colors"
                >
                  <FileText size={16} className="text-amber-600" />
                  Descargar Ficha PDF
                </a>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    alert("Manual de operación simulado: Descargando manual de instalación y mantenimiento en formato PDF...");
                  }}
                  className="flex-1 inline-flex justify-center items-center gap-2 bg-white border border-slate-200 text-gray-700 hover:text-amber-600 font-bold text-xs px-4 py-3 rounded-lg shadow-sm hover:border-accent-yellow transition-colors"
                >
                  <FileText size={16} className="text-amber-600" />
                  Manual de Operación
                </a>
              </div>
            </div>
          </div>

          {/* Column 2 - Details */}
          <div className="space-y-8">
            <div className="space-y-3">
              <span className="inline-block bg-amber-50 text-amber-600 text-xs font-display font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                {product.subCategory}
              </span>
              <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-primary-navy tracking-tight leading-tight">
                {product.title}
              </h1>
            </div>

            <div className="prose prose-slate text-sm text-gray-600 leading-relaxed text-pretty space-y-4">
              <p>{product.description}</p>
            </div>

            {/* Specifications Table */}
            <div className="space-y-4">
              <h3 className="font-display font-bold text-base text-primary-navy tracking-wide uppercase border-b border-gray-100 pb-2">
                Especificaciones Técnicas
              </h3>
              <div className="overflow-hidden border border-slate-100 rounded-xl shadow-sm">
                <table className="min-w-full divide-y divide-slate-100 text-xs">
                  <tbody className="divide-y divide-slate-100 bg-white">
                    <tr className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 font-bold text-primary-navy uppercase tracking-wider w-1/3 bg-slate-50/50">
                        Caudal Nominal
                      </td>
                      <td className="px-6 py-4 text-gray-700 font-medium">
                        {product.specifications.caudal}
                      </td>
                    </tr>
                    <tr className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 font-bold text-primary-navy uppercase tracking-wider bg-slate-50/50">
                        Presión de Trabajo
                      </td>
                      <td className="px-6 py-4 text-gray-700 font-medium">
                        {product.specifications.presion}
                      </td>
                    </tr>
                    <tr className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 font-bold text-primary-navy uppercase tracking-wider bg-slate-50/50">
                        Rango de Potencia
                      </td>
                      <td className="px-6 py-4 text-gray-700 font-medium">
                        {product.specifications.potencia}
                      </td>
                    </tr>
                    <tr className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 font-bold text-primary-navy uppercase tracking-wider bg-slate-50/50">
                        Material de Construcción
                      </td>
                      <td className="px-6 py-4 text-gray-700 font-medium">
                        {product.specifications.material}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Industrial Benefits List */}
            <div className="space-y-4">
              <h3 className="font-display font-bold text-sm text-primary-navy tracking-wide uppercase">
                Ventajas Operativas
              </h3>
              <ul className="space-y-2 text-xs text-gray-600">
                {technicalBenefits.map((benefit, i) => (
                  <li key={i} className="flex gap-2 items-start">
                    <Check size={16} className="text-green-600 shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-slate-100">
              <NavLink
                to={`/contacto?producto=${product.id}`}
                className="flex-1 inline-flex justify-center items-center gap-2 bg-accent-yellow hover:bg-yellow-500 text-primary-navy font-display font-bold py-3.5 rounded-lg shadow-lg hover:shadow-yellow-500/20 transition-all text-sm"
              >
                <PhoneCall size={18} />
                Solicitar Cotización Web
              </NavLink>
              
              <a
                href={`https://wa.me/56993333081?text=Hola,%20estoy%20interesado%20en%20cotizar%20el%20equipo:%20${encodeURIComponent(product.title)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex justify-center items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-display font-bold py-3.5 rounded-lg shadow-lg transition-all text-sm"
              >
                <MessageSquare size={18} />
                Consultar por WhatsApp
              </a>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
