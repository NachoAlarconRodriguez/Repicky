import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Phone, Mail, MapPin, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { productsData } from './Productos';

interface FormState {
  name: string;
  email: string;
  phone: string;
  company: string;
  reason: string;
  product: string;
  caudal: string;
  presion: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
}

export const Contacto: React.FC = () => {
  const [searchParams] = useSearchParams();
  const selectedProductParam = searchParams.get('producto') || '';

  const [formState, setFormState] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    company: '',
    reason: selectedProductParam ? 'cotizar' : 'cotizar',
    product: selectedProductParam,
    caudal: '',
    presion: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Sync param to state if changed
  useEffect(() => {
    if (selectedProductParam) {
      setFormState((prev) => ({
        ...prev,
        reason: 'cotizar',
        product: selectedProductParam,
      }));
    }
  }, [selectedProductParam]);

  const validateField = (name: string, value: string) => {
    let error = '';
    if (name === 'name' && !value.trim()) {
      error = 'El nombre es obligatorio.';
    } else if (name === 'email') {
      if (!value.trim()) {
        error = 'El correo electrónico es obligatorio.';
      } else if (!/\S+@\S+\.\S+/.test(value)) {
        error = 'El formato del correo es inválido.';
      }
    } else if (name === 'phone' && !value.trim()) {
      error = 'El teléfono de contacto es obligatorio.';
    } else if (name === 'company' && !value.trim()) {
      error = 'El nombre de la empresa es obligatorio.';
    }
    return error;
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const error = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    
    // Clear error immediately on typing
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Trigger full validation
    const newErrors: FormErrors = {};
    Object.keys(formState).forEach((key) => {
      const error = validateField(key, formState[key as keyof FormState]);
      if (error) {
        newErrors[key as keyof FormErrors] = error;
      }
    });

    setErrors(newErrors);
    
    const allTouched = Object.keys(formState).reduce((acc, curr) => {
      acc[curr] = true;
      return acc;
    }, {} as Record<string, boolean>);
    setTouched(allTouched);

    if (Object.keys(newErrors).length > 0) {
      // Focus on the first invalid element
      const firstErrorKey = Object.keys(newErrors)[0];
      const element = document.getElementById(firstErrorKey);
      if (element) {
        element.focus();
      }
      return;
    }

    setIsSubmitting(true);

    // Simulate API Submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormState({
        name: '',
        email: '',
        phone: '',
        company: '',
        reason: 'cotizar',
        product: '',
        caudal: '',
        presion: '',
        message: '',
      });
      setTouched({});
    }, 1500);
  };

  return (
    <div className="flex-1 bg-slate-50 w-full py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-amber-600 font-display font-bold tracking-widest text-sm uppercase">
            ATENCIÓN A REGIONES Y SANTIAGO
          </span>
          <h1 className="font-display font-extrabold text-4xl text-primary-navy tracking-tight">
            Póngase en Contacto
          </h1>
          <p className="text-gray-600">
            Envíenos sus requerimientos de diseño de aireación, solicitudes de servicio de reparación o cotizaciones de sopladores.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Column 1 - Contact Details */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-primary-navy text-white rounded-3xl p-8 space-y-8 shadow-xl relative overflow-hidden">
              <div className="absolute inset-0 bg-white/5 skew-y-6 transform origin-top-left -z-10" />
              
              <h3 className="font-display font-bold text-xl text-white">
                Información de Ventas
              </h3>

              <div className="space-y-6 text-sm text-gray-300">
                
                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="bg-white/10 p-3 rounded-lg text-accent-yellow shrink-0">
                    <Phone size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">Llámenos Directo</h4>
                    <a href="tel:+5622277992" className="block hover:text-white mt-1 transition-colors">
                      +56 2 2277 992 (Oficina)
                    </a>
                    <a href="tel:+56993333081" className="block hover:text-white mt-0.5 transition-colors">
                      +56 9 9333 3081 (Móvil)
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="bg-white/10 p-3 rounded-lg text-accent-yellow shrink-0">
                    <Mail size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">Correos de Atención</h4>
                    <a href="mailto:sopladores_difusores@vtr.net" className="block hover:text-white mt-1 transition-colors break-all">
                      sopladores_difusores@vtr.net
                    </a>
                    <a href="mailto:rcuraz@gmail.com" className="block hover:text-white mt-0.5 transition-colors break-all">
                      rcuraz@gmail.com
                    </a>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="bg-white/10 p-3 rounded-lg text-accent-yellow shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">Dirección de Oficina</h4>
                    <a 
                      href="https://maps.google.com/?q=Av.+Irarrazaval+4888,+Nunoa,+Santiago,+Chile"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block mt-1 leading-relaxed text-gray-300 hover:text-white transition-colors underline decoration-dotted"
                    >
                      Av. Irarrázaval #4888, Oficina 209, Ñuñoa, Santiago, Chile.
                    </a>
                  </div>
                </div>

              </div>
            </div>

            {/* Map Placeholder */}
            <div className="bg-white rounded-3xl p-4 border border-slate-100 shadow-md space-y-3">
              <h4 className="font-display font-bold text-xs text-primary-navy uppercase tracking-wider pl-2">
                Ubicación del Taller
              </h4>
              <a 
                href="https://maps.google.com/?q=Av.+Irarrazaval+4888,+Nunoa,+Santiago,+Chile"
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-slate-100 hover:bg-slate-200/80 rounded-2xl h-48 overflow-hidden relative border border-slate-200 flex flex-col items-center justify-center p-4 text-center transition-all group"
              >
                <MapPin className="text-amber-600 group-hover:scale-110 animate-bounce mb-2 transition-transform" size={32} />
                <span className="font-bold text-xs text-primary-navy">Santiago de Chile (Ñuñoa)</span>
                <span className="text-[10px] text-gray-500 max-w-[200px] mt-1 leading-snug">
                  Av. Irarrázaval #4888. Clic para ver en Google Maps.
                </span>
                {/* Styled vector art lines simulating streets */}
                <div className="absolute inset-0 bg-street-lines opacity-10 pointer-events-none" />
              </a>
            </div>
          </div>

          {/* Column 2 - Interactive Form */}
          <div className="lg:col-span-2 bg-white rounded-3xl p-8 border border-slate-100 shadow-xl">
            {isSubmitted ? (
              <div className="text-center py-16 space-y-6 animate-fade-in">
                <div className="bg-green-50 text-green-500 p-4 rounded-full w-20 h-20 mx-auto flex items-center justify-center shadow-lg shadow-green-100">
                  <CheckCircle2 size={44} />
                </div>
                <div className="space-y-2">
                  <h2 className="font-display font-extrabold text-2xl text-primary-navy">
                    ¡Cotización Enviada Exitosamente!
                  </h2>
                  <p className="text-gray-500 max-w-md mx-auto text-sm leading-relaxed text-pretty">
                    Hemos recibido sus requerimientos técnicos. Un ingeniero especialista revisará su caso y se comunicará con usted dentro de las próximas 4 horas hábiles.
                  </p>
                </div>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="bg-primary-navy hover:bg-slate-800 text-white font-display font-bold px-6 py-2.5 rounded-lg text-xs transition-all shadow-md"
                >
                  Enviar otro requerimiento
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                <h3 className="font-display font-bold text-lg text-primary-navy border-b border-gray-100 pb-3">
                  Formulario de Solicitud de Ingeniería y Equipamiento B2B
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="space-y-2">
                    <label htmlFor="name" className="block text-xs font-bold text-gray-500 uppercase tracking-wider">
                      Nombre Completo *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formState.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      required
                      placeholder="Ej: Juan Pérez"
                      className={`w-full p-3 text-sm border rounded-lg bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                        touched.name && errors.name
                          ? 'border-red-400 focus:ring-red-100'
                          : 'border-slate-200 focus:ring-accent-yellow/20 focus:border-accent-yellow'
                      }`}
                    />
                    {touched.name && errors.name && (
                      <span className="flex items-center gap-1 text-[11px] text-red-500 font-medium">
                        <AlertCircle size={12} /> {errors.name}
                      </span>
                    )}
                  </div>

                  {/* Company */}
                  <div className="space-y-2">
                    <label htmlFor="company" className="block text-xs font-bold text-gray-500 uppercase tracking-wider">
                      Empresa / Institución *
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formState.company}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      required
                      placeholder="Nombre de la empresa"
                      className={`w-full p-3 text-sm border rounded-lg bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                        touched.company && errors.company
                          ? 'border-red-400 focus:ring-red-100'
                          : 'border-slate-200 focus:ring-accent-yellow/20 focus:border-accent-yellow'
                      }`}
                    />
                    {touched.company && errors.company && (
                      <span className="flex items-center gap-1 text-[11px] text-red-500 font-medium">
                        <AlertCircle size={12} /> {errors.company}
                      </span>
                    )}
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <label htmlFor="email" className="block text-xs font-bold text-gray-500 uppercase tracking-wider">
                      Correo Electrónico *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formState.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      required
                      placeholder="ejemplo@empresa.cl"
                      className={`w-full p-3 text-sm border rounded-lg bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                        touched.email && errors.email
                          ? 'border-red-400 focus:ring-red-100'
                          : 'border-slate-200 focus:ring-accent-yellow/20 focus:border-accent-yellow'
                      }`}
                    />
                    {touched.email && errors.email && (
                      <span className="flex items-center gap-1 text-[11px] text-red-500 font-medium">
                        <AlertCircle size={12} /> {errors.email}
                      </span>
                    )}
                  </div>

                  {/* Phone */}
                  <div className="space-y-2">
                    <label htmlFor="phone" className="block text-xs font-bold text-gray-500 uppercase tracking-wider">
                      Teléfono de Contacto *
                    </label>
                    <input
                      type="text"
                      id="phone"
                      name="phone"
                      value={formState.phone}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      required
                      placeholder="Ej: +56 9 1234 5678"
                      className={`w-full p-3 text-sm border rounded-lg bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                        touched.phone && errors.phone
                          ? 'border-red-400 focus:ring-red-100'
                          : 'border-slate-200 focus:ring-accent-yellow/20 focus:border-accent-yellow'
                      }`}
                    />
                    {touched.phone && errors.phone && (
                      <span className="flex items-center gap-1 text-[11px] text-red-500 font-medium">
                        <AlertCircle size={12} /> {errors.phone}
                      </span>
                    )}
                  </div>

                  {/* Reason for inquiry */}
                  <div className="space-y-2">
                    <label htmlFor="reason" className="block text-xs font-bold text-gray-500 uppercase tracking-wider">
                      Motivo del Contacto
                    </label>
                    <select
                      id="reason"
                      name="reason"
                      value={formState.reason}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className="w-full p-3 text-sm border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent-yellow/20 focus:border-accent-yellow transition-all"
                    >
                      <option value="cotizar">Cotizar Equipamiento</option>
                      <option value="reparacion">Servicio Técnico / Reparación</option>
                      <option value="asesoria">Asesoría en Proyectos de Aireación</option>
                      <option value="otro">Otras Consultas</option>
                    </select>
                  </div>

                  {/* Selected Product (only if cotizar is chosen) */}
                  {formState.reason === 'cotizar' && (
                    <div className="space-y-2">
                      <label htmlFor="product" className="block text-xs font-bold text-gray-500 uppercase tracking-wider">
                        Equipo a Cotizar
                      </label>
                      <select
                        id="product"
                        name="product"
                        value={formState.product}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className="w-full p-3 text-sm border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent-yellow/20 focus:border-accent-yellow transition-all"
                      >
                        <option value="">Seleccione un equipo...</option>
                        {productsData.map((p) => (
                          <option key={p.id} value={p.id}>{p.title}</option>
                        ))}
                      </select>
                    </div>
                  )}
                </div>

                {/* Technical details for quotes */}
                {formState.reason === 'cotizar' && (
                  <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200/50 space-y-4">
                    <h4 className="font-display font-bold text-xs text-primary-navy uppercase tracking-wider">
                      Datos Técnicos de Diseño (Opcional)
                    </h4>
                    <p className="text-[11px] text-gray-500">
                      Facilita a nuestros ingenieros el dimensionamiento del soplador agregando las especificaciones requeridas si las conoce:
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label htmlFor="caudal" className="block text-[10px] font-bold text-gray-400 uppercase">
                          Caudal Requerido (m³/min o m³/h)
                        </label>
                        <input
                          type="text"
                          id="caudal"
                          name="caudal"
                          value={formState.caudal}
                          onChange={handleChange}
                          placeholder="Ej: 15 m3/min"
                          className="w-full p-2.5 text-xs border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-accent-yellow/20 focus:border-accent-yellow transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="presion" className="block text-[10px] font-bold text-gray-400 uppercase">
                          Presión / Contrapresión (mbar o m.c.a)
                        </label>
                        <input
                          type="text"
                          id="presion"
                          name="presion"
                          value={formState.presion}
                          onChange={handleChange}
                          placeholder="Ej: 500 mbar o 5 m.c.a."
                          className="w-full p-2.5 text-xs border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-accent-yellow/20 focus:border-accent-yellow transition-all"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Message */}
                <div className="space-y-2">
                  <label htmlFor="message" className="block text-xs font-bold text-gray-500 uppercase tracking-wider">
                    Mensaje / Detalles Adicionales
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formState.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Escriba los detalles de su requerimiento aquí..."
                    className="w-full p-3 text-sm border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent-yellow/20 focus:border-accent-yellow transition-all resize-y"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex justify-center items-center gap-2 bg-accent-yellow hover:bg-yellow-500 disabled:bg-slate-300 text-primary-navy font-display font-bold py-4 rounded-xl shadow-lg hover:shadow-yellow-500/10 transition-all text-sm transform hover:-translate-y-0.5 disabled:transform-none disabled:pointer-events-none"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Procesando Solicitud...
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      Enviar Solicitud Técnica
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
