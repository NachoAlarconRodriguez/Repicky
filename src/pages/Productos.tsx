import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Search, ArrowRight, Settings } from 'lucide-react';

export interface Product {
  id: string;
  title: string;
  category: 'sopladores' | 'difusores' | 'tratamiento';
  subCategory: string;
  image: string;
  summary: string;
  description: string;
  specifications: {
    caudal: string;
    presion: string;
    potencia: string;
    material: string;
  };
}

export const productsData: Product[] = [
  {
    id: 'soplador',
    title: 'Soplador Centrífugo Industrial',
    category: 'sopladores',
    subCategory: 'Sopladores Industriales',
    image: '/images/soplador-roots.png',
    summary: 'Sopladores de aire centrífugos industriales para ventilación, extracción y procesos industriales continuos.',
    description: 'Nuestros sopladores centrífugos estándar están diseñados para aplicaciones de ventilación forzada, extracción de gases no corrosivos e inyección de aire en hornos y calderas. Su construcción balanceada dinámicamente reduce vibraciones y asegura un óptimo paso de caudal con bajo nivel de ruido.',
    specifications: {
      caudal: 'Hasta 80 m³/min',
      presion: 'Hasta 300 mbar',
      potencia: 'Desde 1.1 kW hasta 45 kW',
      material: 'Chapa de acero al carbono soldada y pintada.'
    }
  },
  {
    id: 'sopladores-bilobulares',
    title: 'Soplador Bilobular (Tipo Roots)',
    category: 'sopladores',
    subCategory: 'Sopladores de Lóbulos',
    image: '/images/soplador-roots.png',
    summary: 'Sopladores volumétricos de dos lóbulos rotativos diseñados para alto caudal continuo y prolongada durabilidad.',
    description: 'Los sopladores de lóbulos rotativos bilobulares de Repicky están diseñados para el manejo de grandes volúmenes de aire y gases limpios a presiones medias. Su construcción robusta en hierro fundido y engranajes de sincronización rectificados garantizan un funcionamiento continuo con un desgaste mínimo en plantas de tratamiento y transporte neumático.',
    specifications: {
      caudal: 'Hasta 120 m³/min (7200 m³/h)',
      presion: 'Hasta 1.0 kg/cm² (1000 mbar)',
      potencia: 'Desde 1.5 kW hasta 200 kW',
      material: 'Cuerpo de hierro fundido, rotores de hierro nodular.'
    }
  },
  {
    id: 'soplador-canal-lateral',
    title: 'Soplador Canal Lateral',
    category: 'sopladores',
    subCategory: 'Sopladores Regenerativos',
    image: '/images/soplador-canal.png',
    summary: 'Sopladores compactos exentos de mantenimiento, ideales para media presión y vacío continuo.',
    description: 'Nuestros sopladores de canal lateral (también conocidos como soplantes regenerativos) proveen aire comprimido o vacío de forma completamente exenta de aceite. Al no tener piezas en contacto dinámico directo (excepto los rodamientos), tienen una vida útil sumamente larga sin necesidad de mantenciones frecuentes. Ideales para laboratorios, acuicultura y automatización.',
    specifications: {
      caudal: 'Hasta 20 m³/min (1200 m³/h)',
      presion: 'Hasta 450 mbar (vacío o presión)',
      potencia: 'Desde 0.2 kW hasta 25 kW',
      material: 'Carcasa e impulsor de aluminio inyectado.'
    }
  },
  {
    id: 'soplador-compresor',
    title: 'Soplador Compresor de Tornillo',
    category: 'sopladores',
    subCategory: 'Compresores de Baja Presión',
    image: '/images/soplador-roots.png',
    summary: 'Compresores de tornillo rotativo helicoidal para aplicaciones B2B de alta eficiencia energética.',
    description: 'El soplador compresor de tornillo representa la tecnología de punta en eficiencia energética para baja presión. A través de su compresión interna helicoidal continua, reduce las pérdidas de energía por reflujo, ahorrando hasta un 30% en consumo eléctrico comparado con sopladores de lóbulos tradicionales en plantas de gran caudal.',
    specifications: {
      caudal: 'Hasta 90 m³/min',
      presion: 'Hasta 1.2 bar',
      potencia: 'Desde 11 kW hasta 160 kW',
      material: 'Carcasa de hierro fundido, rotores helicoidales de acero de alta resistencia.'
    }
  },
  {
    id: 'soplador-diafragma',
    title: 'Soplador de Diafragma',
    category: 'sopladores',
    subCategory: 'Equipos Especiales',
    image: '/images/soplador-canal.png',
    summary: 'Bombas electromagnéticas de diafragma de flujo constante y ultra silenciosas para pequeños caudales.',
    description: 'Los sopladores de diafragma (bombas de aire lineales) son ideales para aplicaciones que requieren bajo caudal de aire de manera constante y libre de ruido. Son muy comunes en plantas de tratamiento domiciliarias, estanques de acuicultura pequeños, clínicas y equipos médicos.',
    specifications: {
      caudal: 'Desde 20 L/min hasta 250 L/min (15 m³/h)',
      presion: 'Hasta 200 mbar',
      potencia: 'Desde 15W hasta 250W',
      material: 'Carcasa de aleación de aluminio / ABS técnico.'
    }
  },
  {
    id: 'soplador-aire',
    title: 'Soplador de Aire Centrífugo Alta Presión',
    category: 'sopladores',
    subCategory: 'Sopladores Industriales',
    image: '/images/soplador-roots.png',
    summary: 'Sopladores de aire diseñados para vencer altas contrapresiones en procesos de combustión e inyección.',
    description: 'Sopladores de aire centrífugos de alta velocidad desarrollados específicamente para inyección forzada de comburente en quemadores industriales, secado por cuchillas de aire y transporte de partículas finas. Ofrecen un flujo estable con gran capacidad de regulación.',
    specifications: {
      caudal: 'Hasta 50 m³/min',
      presion: 'Hasta 500 mbar',
      potencia: 'Desde 3 kW hasta 55 kW',
      material: 'Álabes de acero balanceados electrónicamente.'
    }
  },
  {
    id: 'soplador-regenerativo',
    title: 'Soplador Regenerativo',
    category: 'sopladores',
    subCategory: 'Sopladores Regenerativos',
    image: '/images/soplador-canal.png',
    summary: 'Equipos regenerativos de simple y doble etapa para aireación industrial y plantas de vacío.',
    description: 'Los sopladores regenerativos ofrecen una excelente alternativa para sistemas que requieren presiones más elevadas que un ventilador tradicional pero sin el costo de un soplador Roots. Disponibles en designs de etapa simple y doble etapa para maximizar el rango de presión diferencial.',
    specifications: {
      caudal: 'Hasta 22 m³/min',
      presion: 'Hasta 650 mbar',
      potencia: 'Desde 0.4 kW hasta 30 kW',
      material: 'Aluminio fundido anticorrosión.'
    }
  },
  {
    id: 'soplador-vacio',
    title: 'Soplador de Vacío (Bomba Booster)',
    category: 'sopladores',
    subCategory: 'Sopladores de Lóbulos',
    image: '/images/soplador-roots.png',
    summary: 'Sopladores volumétricos configurados para procesos industriales de alto vacío y desgasificación.',
    description: 'Sopladores Roots modificados y sellados herméticamente para operar en sistemas de vacío industrial. Utilizados comúnmente como bombas aceleradoras (booster) en combinación con bombas de vacío de anillo líquido o de paletas para alcanzar altos niveles de vacío rápidamente.',
    specifications: {
      caudal: 'Hasta 100 m³/min',
      presion: 'Vacío final hasta 100 mbar absolutos',
      potencia: 'Desde 2.2 kW hasta 110 kW',
      material: 'Sellos de teflón de alta temperatura y rodamientos reforzados.'
    }
  },
  {
    id: 'soplantes-lobulos-rotativos',
    title: 'Soplantes de Lóbulos Rotativos (Trilobulares)',
    category: 'sopladores',
    subCategory: 'Sopladores de Lóbulos',
    image: '/images/soplador-roots.png',
    summary: 'Soplantes volumétricas de tres lóbulos con canales reductores de pulsaciones mecánicas.',
    description: 'Sopladores volumétricos modernos equipados con rotores de tres lóbulos (trilobulares) y canales de precarga integrados en la carcasa. Este diseño minimiza drásticamente las pulsaciones del flujo de aire, lo que reduce las vibraciones mecánicas y el ruido estructural, prolongando la vida de rodamientos y engranajes.',
    specifications: {
      caudal: 'Hasta 150 m³/min',
      presion: 'Hasta 1.0 bar (10,000 mmH2O)',
      potencia: 'Desde 2.2 kW hasta 250 kW',
      material: 'Hierro gris perlítico GG20 de alta dureza.'
    }
  },
  {
    id: 'compresor-aire',
    title: 'Compresor de Aire a Tornillo',
    category: 'sopladores',
    subCategory: 'Equipos Especiales',
    image: '/images/soplador-roots.png',
    summary: 'Compresores de tornillo lubricado industriales para redes de aire comprimido de planta y herramientas.',
    description: 'Compresores industriales de tornillo rotativo lubricado diseñados para suministrar aire comprimido estable y de alta calidad a redes industriales de talleres, accionamientos neumáticos y válvulas de control. Equipados con controlador microprocesado para monitorización del consumo.',
    specifications: {
      caudal: 'Desde 1.0 m³/min hasta 40 m³/min',
      presion: '7.0 bar - 13.0 bar',
      potencia: 'Desde 7.5 kW hasta 250 kW',
      material: 'Unidad de compresión de tornillo asimétrico, cabina insonorizada.'
    }
  },
  {
    id: 'ventiladores-canal-lateral',
    title: 'Ventiladores Canal Lateral',
    category: 'sopladores',
    subCategory: 'Sopladores Regenerativos',
    image: '/images/soplador-canal.png',
    summary: 'Soplantes de canal lateral monobloc idóneas para transporte de gases e inyección en acuicultura.',
    description: 'Ventiladores regenerativos de canal lateral tipo monobloc (motor directo acoplado). Son equipos libres de mantenimiento de fácil montaje, capaces de operar tanto en orientación horizontal como vertical, ideales para proyectos de aireación en estanques de peces y camarones.',
    specifications: {
      caudal: 'Hasta 18 m³/min',
      presion: 'Hasta 400 mbar',
      potencia: 'Desde 0.4 kW hasta 18.5 kW',
      material: 'Turbina de aluminio de álabes curvos.'
    }
  },
  {
    id: 'difusor-burbuja-fina',
    title: 'Difusor de Burbuja Fina',
    category: 'difusores',
    subCategory: 'Difusores de Disco',
    image: '/images/difusores.png',
    summary: 'Difusores microperforados de disco para plantas de tratamiento de riles y aguas servidas domésticas.',
    description: 'Los difusores de burbuja fina tipo disco están diseñados para maximizar la disolución de oxígeno en el agua y reducir el consumo de energía en los procesos de lodos activos. La membrana microperforada en EPDM de alta resistencia cuenta con una válvula antirretorno integrada para evitar la entrada de líquido a la tubería de aire.',
    specifications: {
      caudal: '1.5 - 7 m³/h por difusor (Diámetro 9" y 12")',
      presion: 'Pérdida de carga típica de 15 - 35 mbar',
      potencia: 'N/A (Componente pasivo)',
      material: 'Membrana de EPDM / Silicona / Vitón, soporte de PP reforzado.'
    }
  },
  {
    id: 'difusor-aire-membrana',
    title: 'Difusor de Aire de Membrana',
    category: 'difusores',
    subCategory: 'Difusores de Disco',
    image: '/images/difusores.png',
    summary: 'Difusores de membrana fina circulares intercambiables para tratamiento biológico continuo.',
    description: 'Sistemas de difusores de aire circulares de alta duración. Permiten un reemplazo rápido de membranas y ofrecen un excelente coeficiente de transferencia de oxígeno debido a su patrón optimizado de perforaciones mediante punzonado mecánico láser.',
    specifications: {
      caudal: '1.0 - 8 m³/h por unidad',
      presion: 'Pérdida de carga de 10 - 30 mbar',
      potencia: 'N/A (Componente pasivo)',
      material: 'Cuerpo de PP + fibra de vidrio, membrana de EPDM especial de larga duración.'
    }
  },
  {
    id: 'difusor-tubular',
    title: 'Difusor Tubular',
    category: 'difusores',
    subCategory: 'Difusores Tubulares',
    image: '/images/difusores.png',
    summary: 'Difusores tubulares cilíndricos para parrillas de aireación continua de alta densidad.',
    description: 'Los difusores tubulares ofrecen una gran superficie activa de aireación y son ideales para estanques rectangulares estrechos o canales de mezcla. Su diseño tubular reduce la resistencia hidráulica y la decantación de sólidos sobre el cuerpo del difusor. Fáciles de instalar en parrillas fijas o de extracción rápida.',
    specifications: {
      caudal: '2 - 12 m³/h por metro de longitud (L=500mm, 750mm, 1000mm)',
      presion: 'Pérdida de carga típica de 20 - 40 mbar',
      potencia: 'N/A (Componente pasivo)',
      material: 'Membrana de EPDM microperforado sobre tubo de soporte de PVC/PP.'
    }
  },
  
  // The 12 wastewater treatment products (Otros Equipos)
  {
    id: 'bombas-sumergibles-centrifugas',
    title: 'Bombas Sumergibles y Centrífugas',
    category: 'tratamiento',
    subCategory: 'Equipos de Tratamiento',
    image: '/images/equipos-tratamiento.png',
    summary: 'Bombas de impulsión de fluidos para el manejo de riles, lodos activos y efluentes cargados de sólidos.',
    description: 'Sistemas de bombeo centrífugo de alto rendimiento y bombas sumergibles diseñadas específicamente para el trasvase de líquidos con sólidos en suspensión en plantas depuradoras de agua y procesos industriales pesados.',
    specifications: {
      caudal: 'Hasta 250 m³/h',
      presion: 'Altura manométrica hasta 45 m',
      potencia: 'Desde 1.5 kW hasta 55 kW',
      material: 'Cuerpo de hierro fundido e impulsor de acero inoxidable.'
    }
  },
  {
    id: 'bombas-tornillo-arquimedes',
    title: 'Bombas Tornillo de Arquímedes',
    category: 'tratamiento',
    subCategory: 'Equipos de Tratamiento',
    image: '/images/equipos-tratamiento.png',
    summary: 'Tornillos helicoidales de elevación de gran caudal a baja altura sin dañar los sólidos biológicos.',
    description: 'El tornillo de Arquímedes es un equipo altamente eficiente para la elevación de aguas servidas crudas o lodos de retorno. Permite transportar grandes volúmenes con baja velocidad angular, evitando el desgaste por abrasión y el cizallamiento del lodo.',
    specifications: {
      caudal: 'Hasta 3500 m³/h',
      presion: 'Altura de elevación hasta 6 m',
      potencia: 'Desde 5.5 kW hasta 110 kW',
      material: 'Tornillo de acero al carbono galvanizado o inoxidable.'
    }
  },
  {
    id: 'daf',
    title: 'Sistema DAF (Flotación por Aire Disuelto)',
    category: 'tratamiento',
    subCategory: 'Equipos de Tratamiento',
    image: '/images/equipos-tratamiento.png',
    summary: 'Clarificadores DAF de alta tasa para la separación de grasas, aceites y sólidos suspendidos.',
    description: 'Los sistemas de flotación por aire disuelto (DAF) remueven eficientemente grasas, aceites, aceites emulsionados y sólidos en suspensión de los riles industriales. Generan microburbujas que se adhieren a los flóculos haciéndolos flotar para su posterior barrido mecánico.',
    specifications: {
      caudal: 'Desde 5 m³/h hasta 150 m³/h',
      presion: 'Saturación de aire a 4.5 - 6 bar',
      potencia: 'Desde 3 kW hasta 22 kW',
      material: 'Estanque en Acero Inoxidable AISI 304 o AISI 316.'
    }
  },
  {
    id: 'filtro-placas',
    title: 'Filtro Prensa de Placas',
    category: 'tratamiento',
    subCategory: 'Equipos de Tratamiento',
    image: '/images/equipos-tratamiento.png',
    summary: 'Filtros de placas prensa para deshidratación y compactación de lodos industriales e inorgánicos.',
    description: 'El filtro prensa de placas es el método clásico más efectivo para la deshidratación de lodos, logrando una alta concentración de sequedad en las tortas resultantes. Equipados con cierre hidráulico automático y placas de polipropileno de alta resistencia.',
    specifications: {
      caudal: 'Capacidad de torta de 50 L a 3000 L por ciclo',
      presion: 'Presión de filtración hasta 15 bar',
      potencia: 'Central hidráulica de 2.2 kW a 7.5 kW',
      material: 'Placas de PP virgen y estructura de acero reforzado.'
    }
  },
  {
    id: 'encalado-lodos',
    title: 'Sistema de Encalado de Lodos',
    category: 'tratamiento',
    subCategory: 'Equipos de Tratamiento',
    image: '/images/equipos-tratamiento.png',
    summary: 'Dosificadores y mezcladores de cal para estabilización química y control de patógenos en lodos.',
    description: 'Sistemas automáticos para la adición dosificada de cal hidráulica a biosólidos deshidratados. Este proceso eleva el pH e inactiva microorganismos patógenos, permitiendo la disposición final o reutilización agrícola segura del lodo.',
    specifications: {
      caudal: 'Tratamiento de lodo hasta 15 t/h',
      presion: 'N/A (Presión atmosférica)',
      potencia: 'Silo + mezclador de 4.0 kW a 15 kW',
      material: 'Silo de acero al carbono con pintura epóxica y mezclador inoxidable.'
    }
  },
  {
    id: 'mbr',
    title: 'MBR (Biorreactor de Membranas)',
    category: 'tratamiento',
    subCategory: 'Equipos de Tratamiento',
    image: '/images/equipos-tratamiento.png',
    summary: 'Módulos de membranas de ultrafiltración sumergidas para purificación avanzada de aguas grises y riles.',
    description: 'La tecnología MBR combina el tratamiento biológico de fangos activos con la filtración por membranas de fibra hueca o planas. Produce un efluente de altísima calidad y desinfectado, ideal para el reúso directo en riego o procesos secundarios.',
    specifications: {
      caudal: 'Porosidad de 0.04 µm (Ultrafiltración)',
      presion: 'Presión transmembrana (TMP) típica de -0.1 a -0.3 bar',
      potencia: 'N/A (Bomba de succión externa)',
      material: 'Membranas de PVDF hidrofílico reforzado.'
    }
  },
  {
    id: 'pre-tratamiento-compacto',
    title: 'Pre Tratamiento Compacto',
    category: 'tratamiento',
    subCategory: 'Equipos de Tratamiento',
    image: '/images/equipos-tratamiento.png',
    summary: 'Plantas de pretratamiento compactas integradas para desbaste, desarenado y desengrasado.',
    description: 'Unidad monobloque que realiza de manera simultánea el cribado de sólidos finos, la separación de arenas y la remoción de grasas flotantes en un solo equipo cerrado de acero inoxidable. Ideal para plantas modulares de espacio reducido.',
    specifications: {
      caudal: 'Hasta 100 L/s',
      presion: 'Pérdida de carga hidráulica mínima (< 0.5 m)',
      potencia: 'Desde 1.1 kW hasta 4.5 kW',
      material: 'Construcción completa en Acero Inoxidable AISI 304.'
    }
  },
  {
    id: 'rejas-grandes-caudales',
    title: 'Rejas para Grandes Caudales',
    category: 'tratamiento',
    subCategory: 'Equipos de Tratamiento',
    image: '/images/equipos-tratamiento.png',
    summary: 'Sistemas automáticos de rejas de limpieza mecánica gruesa y fina para canales de aducción.',
    description: 'Rejas autolimpiantes accionadas por motorreductor y cadenas cinemáticas, diseñadas para capturar y remover grandes volúmenes de sólidos gruesos en la entrada de las plantas de tratamiento o tomas de captación de agua natural.',
    specifications: {
      caudal: 'Hasta 1200 L/s por canal',
      presion: 'Paso libre de rejilla de 6 mm a 50 mm',
      potencia: 'Desde 0.75 kW hasta 3.0 kW',
      material: 'Bastidor y barras en Acero Inoxidable.'
    }
  },
  {
    id: 'rejas-tipo-tornillo-compactador',
    title: 'Rejas Tipo Tornillo con Compactador',
    category: 'tratamiento',
    subCategory: 'Equipos de Tratamiento',
    image: '/images/equipos-tratamiento.png',
    summary: 'Equipos combinados que realizan desbaste de finos, elevación y prensado de sólidos capturados.',
    description: 'Equipo vertical u oblicuo instalado en el canal de agua. Las partículas retenidas son arrastradas por un espiral sin eje, lavadas para retornar la materia orgánica a la corriente líquida y finalmente prensadas para reducir su volumen de descarte hasta un 40%.',
    specifications: {
      caudal: 'Hasta 300 m³/h por unidad',
      presion: 'Reducción de volumen del sólido hasta 40%',
      potencia: 'Desde 1.1 kW hasta 2.2 kW',
      material: 'Tornillo de acero especial antidesgaste, cuerpo inoxidable.'
    }
  },
  {
    id: 'rejas-tipo-tornillo-miniscreen',
    title: 'Rejas Tipo Tornillo Miniscreen',
    category: 'tratamiento',
    subCategory: 'Equipos de Tratamiento',
    image: '/images/equipos-tratamiento.png',
    summary: 'Tamices finos de tornillo tipo Miniscreen para caudales medianos y exigencias estrictas de filtrado.',
    description: 'Tamices cilíndricos rotativos que retienen partículas de tamaño de 1 a 6 mm. La cesta de filtrado autolimpiante asegura un flujo constante y libre de colmataciones en plantas de tratamiento industriales de celulosas, textileras o conserveras.',
    specifications: {
      caudal: 'Hasta 180 m³/h',
      presion: 'Luz de malla desde 1.0 mm hasta 6.0 mm',
      potencia: 'Desde 0.75 kW hasta 1.5 kW',
      material: 'Malla perforada o de hilo triangular en AISI 304 / 316.'
    }
  },
  {
    id: 'tornillo-compactador-lodos',
    title: 'Tornillo Compactador de Lodos',
    category: 'tratamiento',
    subCategory: 'Equipos de Tratamiento',
    image: '/images/equipos-tratamiento.png',
    summary: 'Prensas deshidratadoras de tornillo helicoidal para la reducción de volumen de lodo biológico.',
    description: 'Equipo diseñado para el espesamiento y deshidratación continua de lodos orgánicos e industriales. Su baja velocidad de rotación y alta fuerza de prensado reducen los costos de transporte de lodos al eliminar la mayor cantidad de agua libre.',
    specifications: {
      caudal: 'Tratamiento de lodo de 1 m³/h a 30 m³/h',
      presion: 'Sequedad de torta de 15% a 25%',
      potencia: 'Desde 0.55 kW hasta 3.7 kW',
      material: 'Espiral sin eje de acero de alta aleación laminada en frío.'
    }
  },
  {
    id: 'tornillo-transportador',
    title: 'Tornillo Transportador Sin Eje',
    category: 'tratamiento',
    subCategory: 'Equipos de Tratamiento',
    image: '/images/equipos-tratamiento.png',
    summary: 'Transportadores helicoidales horizontales e inclinados para el traslado de sólidos de desbaste y lodos secos.',
    description: 'Transportadores de espiral sin eje (shaftless screw conveyor) ideales para mover materiales difíciles, húmedos, pegajosos o fibrosos sin atascos. Diseñados con cubierta cerrada estanca para evitar la propagación de olores molestos en la planta.',
    specifications: {
      caudal: 'Capacidad de transporte hasta 12 m³/h',
      presion: 'Inclinación de transporte hasta 30°',
      potencia: 'Desde 1.1 kW hasta 5.5 kW',
      material: 'Espiral de acero al carbono de alta resistencia, canal de acero inoxidable con revestimiento de polietileno UHMW.'
    }
  }
];

export const Productos: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<'todos' | 'sopladores' | 'difusores' | 'tratamiento'>('todos');

  // Filter products
  const filteredProducts = productsData.filter((product) => {
    const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.summary.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = activeCategory === 'todos' || product.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="flex-1 bg-slate-50 w-full">
      {/* Header */}
      <section className="bg-primary-navy py-16 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-accent-yellow font-display font-bold tracking-widest text-sm uppercase">
            CATÁLOGO TÉCNICO
          </span>
          <h1 className="font-display font-extrabold text-4xl text-white tracking-tight">
            Nuestros Productos
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto text-sm sm:text-base">
            Equipos y accesorios de alta ingeniería para manejo de fluidos y sistemas de aireación biológica en Chile.
          </p>
        </div>
      </section>

      {/* Catalog Control Panel */}
      <section className="py-8 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row gap-4 items-center justify-between">
          
          {/* Search bar */}
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Buscar por nombre o descripción..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent-yellow/20 focus:border-accent-yellow transition-all"
            />
          </div>

          {/* Category Filters */}
          <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
            <button
              onClick={() => setActiveCategory('todos')}
              className={`px-4 py-2 rounded-lg text-sm font-display font-bold whitespace-nowrap transition-all ${
                activeCategory === 'todos'
                  ? 'bg-primary-navy text-white shadow-md'
                  : 'bg-slate-100 text-gray-600 hover:bg-slate-200'
              }`}
            >
              Todos los Equipos
            </button>
            <button
              onClick={() => setActiveCategory('sopladores')}
              className={`px-4 py-2 rounded-lg text-sm font-display font-bold whitespace-nowrap transition-all ${
                activeCategory === 'sopladores'
                  ? 'bg-primary-navy text-white shadow-md'
                  : 'bg-slate-100 text-gray-600 hover:bg-slate-200'
              }`}
            >
              Sopladores
            </button>
            <button
              onClick={() => setActiveCategory('difusores')}
              className={`px-4 py-2 rounded-lg text-sm font-display font-bold whitespace-nowrap transition-all ${
                activeCategory === 'difusores'
                  ? 'bg-primary-navy text-white shadow-md'
                  : 'bg-slate-100 text-gray-600 hover:bg-slate-200'
              }`}
            >
              Difusores
            </button>
            <button
              onClick={() => setActiveCategory('tratamiento')}
              className={`px-4 py-2 rounded-lg text-sm font-display font-bold whitespace-nowrap transition-all ${
                activeCategory === 'tratamiento'
                  ? 'bg-primary-navy text-white shadow-md'
                  : 'bg-slate-100 text-gray-600 hover:bg-slate-200'
              }`}
            >
              Equipos de Tratamiento
            </button>
          </div>

        </div>
      </section>

      {/* Catalog Grid */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col group"
              >
                <div className="relative h-64 md:h-72 overflow-hidden bg-slate-100 flex items-center justify-center">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                  />
                  <span className="absolute top-4 left-4 bg-primary-navy/80 backdrop-blur-md text-white text-xs font-display font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    {product.subCategory}
                  </span>
                </div>
                
                <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
                  <div className="space-y-4">
                    <h2 className="font-display font-bold text-xl md:text-2xl text-primary-navy leading-snug">
                      {product.title}
                    </h2>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {product.summary}
                    </p>
                    
                    {/* Compact Specs Grid */}
                    <div className="grid grid-cols-2 gap-4 pt-2 border-t border-slate-100 text-xs text-gray-600">
                      <div>
                        <span className="font-bold block text-primary-navy uppercase tracking-wider text-[10px] text-gray-400">
                          Caudal
                        </span>
                        <span>{product.specifications.caudal}</span>
                      </div>
                      <div>
                        <span className="font-bold block text-primary-navy uppercase tracking-wider text-[10px] text-gray-400">
                          Presión / Altura
                        </span>
                        <span>{product.specifications.presion}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between">
                    <NavLink
                      to={`/productos/${product.id}`}
                      className="inline-flex items-center gap-2 bg-primary-navy hover:bg-slate-800 text-white font-display font-semibold text-xs px-4 py-2.5 rounded-lg shadow transition-all"
                    >
                      Especificaciones Completas
                      <ArrowRight size={14} />
                    </NavLink>
                    
                    <NavLink
                      to={`/contacto?producto=${product.id}`}
                      className="text-amber-600 hover:text-amber-700 font-display font-bold text-xs"
                    >
                      Cotizar este equipo
                    </NavLink>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl border border-slate-100 p-8 space-y-4">
            <Settings className="mx-auto text-gray-300 animate-spin" size={48} />
            <h3 className="font-display font-bold text-lg text-primary-navy">No se encontraron productos</h3>
            <p className="text-gray-500 text-sm max-w-md mx-auto">
              Intenta cambiar los términos de búsqueda o selecciona otra categoría de filtros en la barra superior.
            </p>
          </div>
        )}
      </section>
    </div>
  );
};
