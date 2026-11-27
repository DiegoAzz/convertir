/**
 * ConvertirPlay — Motor Universal de Conversión de Unidades y Medidas
 * Diseñado para alta precisión numérica, conversión bidireccional y búsqueda en lenguaje natural.
 */

const CATEGORIAS = {
  volumen: {
    nombre: "Volumen y Capacidad",
    icono: "box",
    base: "m3",
    unidades: {
      m3: { nombre: "Metros cúbicos (m³)", factor: 1, simbolo: "m³" },
      km3: { nombre: "Kilómetros cúbicos (km³)", factor: 1e9, simbolo: "km³" },
      l: { nombre: "Litros (L)", factor: 0.001, simbolo: "L" },
      ml: { nombre: "Mililitros (mL)", factor: 0.000001, simbolo: "mL" },
      cm3: { nombre: "Centímetros cúbicos (cm³ / cc)", factor: 0.000001, simbolo: "cm³" },
      gal_us: { nombre: "Galones líquidos (US)", factor: 0.003785411784, simbolo: "gal (US)" },
      gal_uk: { nombre: "Galones imperiales (UK)", factor: 0.00454609, simbolo: "gal (UK)" },
      bbl: { nombre: "Barriles de petróleo (bbl)", factor: 0.158987294928, simbolo: "bbl" },
      ft3: { nombre: "Pies cúbicos (ft³)", factor: 0.028316846592, simbolo: "ft³" },
      in3: { nombre: "Pulgadas cúbicas (in³)", factor: 0.000016387064, simbolo: "in³" }
    }
  },

  longitud: {
    nombre: "Longitud y Distancia",
    icono: "ruler",
    base: "m",
    unidades: {
      m: { nombre: "Metros (m)", factor: 1, simbolo: "m" },
      km: { nombre: "Kilómetros (km)", factor: 1000, simbolo: "km" },
      cm: { nombre: "Centímetros (cm)", factor: 0.01, simbolo: "cm" },
      mm: { nombre: "Mililitros / Milímetros (mm)", factor: 0.001, simbolo: "mm" },
      mi: { nombre: "Millas terrestres (mi)", factor: 1609.344, simbolo: "mi" },
      yd: { nombre: "Yardas (yd)", factor: 0.9144, simbolo: "yd" },
      ft: { nombre: "Pies (ft)", factor: 0.3048, simbolo: "ft" },
      in: { nombre: "Pulgadas (in)", factor: 0.0254, simbolo: "in" },
      nm: { nombre: "Millas náuticas (NM)", factor: 1852, simbolo: "NM" }
    }
  },

  peso: {
    nombre: "Masa y Peso",
    icono: "scale",
    base: "kg",
    unidades: {
      kg: { nombre: "Kilogramos (kg)", factor: 1, simbolo: "kg" },
      g: { nombre: "Gramos (g)", factor: 0.001, simbolo: "g" },
      mg: { nombre: "Miligramos (mg)", factor: 0.000001, simbolo: "mg" },
      t: { nombre: "Toneladas métricas (t)", factor: 1000, simbolo: "t" },
      lb: { nombre: "Libras (lb)", factor: 0.45359237, simbolo: "lb" },
      oz: { nombre: "Onzas (oz)", factor: 0.028349523125, simbolo: "oz" },
      arroba: { nombre: "Arrobas (@ = 25 lb)", factor: 11.33980925, simbolo: "@" },
      quintal: { nombre: "Quintales métricos (100 kg)", factor: 100, simbolo: "qq" }
    }
  },

  area: {
    nombre: "Área y Superficie",
    icono: "square",
    base: "m2",
    unidades: {
      m2: { nombre: "Metros cuadrados (m²)", factor: 1, simbolo: "m²" },
      km2: { nombre: "Kilómetros cuadrados (km²)", factor: 1000000, simbolo: "km²" },
      ha: { nombre: "Hectáreas (ha)", factor: 10000, simbolo: "ha" },
      ac: { nombre: "Acres (ac)", factor: 4046.8564224, simbolo: "ac" },
      ft2: { nombre: "Pies cuadrados (ft²)", factor: 0.09290304, simbolo: "ft²" },
      cm2: { nombre: "Centímetros cuadrados (cm²)", factor: 0.0001, simbolo: "cm²" }
    }
  },

  temperatura: {
    nombre: "Temperatura",
    icono: "thermometer",
    especial: true,
    unidades: {
      c: { nombre: "Grados Celsius (°C)", simbolo: "°C" },
      f: { nombre: "Grados Fahrenheit (°F)", simbolo: "°F" },
      k: { nombre: "Kelvin (K)", simbolo: "K" }
    }
  },

  velocidad: {
    nombre: "Velocidad",
    icono: "gauge",
    base: "ms",
    unidades: {
      kmh: { nombre: "Kilómetros por hora (km/h)", factor: 0.2777777778, simbolo: "km/h" },
      ms: { nombre: "Metros por segundo (m/s)", factor: 1, simbolo: "m/s" },
      mph: { nombre: "Millas por hora (mph)", factor: 0.44704, simbolo: "mph" },
      kn: { nombre: "Nudos (kn / nudos)", factor: 0.5144444444, simbolo: "kn" }
    }
  },

  presion: {
    nombre: "Presión",
    icono: "wind",
    base: "pa",
    unidades: {
      bar: { nombre: "Bar", factor: 100000, simbolo: "bar" },
      psi: { nombre: "Libras por pulgada cuadrada (PSI)", factor: 6894.75729, simbolo: "PSI" },
      pa: { nombre: "Pascal (Pa)", factor: 1, simbolo: "Pa" },
      kpa: { nombre: "Kilopascal (kPa)", factor: 1000, simbolo: "kPa" },
      atm: { nombre: "Atmósferas estándar (atm)", factor: 101325, simbolo: "atm" },
      mmhg: { nombre: "Milímetros de mercurio (mmHg)", factor: 133.322387, simbolo: "mmHg" }
    }
  },

  energia: {
    nombre: "Energía y Trabajo",
    icono: "zap",
    base: "j",
    unidades: {
      kwh: { nombre: "Kilovatio-hora (kWh)", factor: 3600000, simbolo: "kWh" },
      j: { nombre: "Joules (J)", factor: 1, simbolo: "J" },
      kj: { nombre: "Kilojoules (kJ)", factor: 1000, simbolo: "kJ" },
      kcal: { nombre: "Kilocalorías (kcal / Cal)", factor: 4184, simbolo: "kcal" },
      btu: { nombre: "Unidades térmicas británicas (BTU)", factor: 1055.056, simbolo: "BTU" }
    }
  },

  potencia: {
    nombre: "Potencia",
    icono: "activity",
    base: "w",
    unidades: {
      w: { nombre: "Vatios (W)", factor: 1, simbolo: "W" },
      kw: { nombre: "Kilovatios (kW)", factor: 1000, simbolo: "kW" },
      hp: { nombre: "Caballos de fuerza (HP mecánico)", factor: 745.69987, simbolo: "HP" },
      cv: { nombre: "Caballos de vapor (CV métrico)", factor: 735.49875, simbolo: "CV" }
    }
  },

  datos: {
    nombre: "Almacenamiento Digital",
    icono: "hard-drive",
    base: "b",
    unidades: {
      b: { nombre: "Bytes (B)", factor: 1, simbolo: "B" },
      kb: { nombre: "Kilobytes (KB)", factor: 1024, simbolo: "KB" },
      mb: { nombre: "Megabytes (MB)", factor: 1048576, simbolo: "MB" },
      gb: { nombre: "Gigabytes (GB)", factor: 1073741824, simbolo: "GB" },
      tb: { nombre: "Terabytes (TB)", factor: 1099511627776, simbolo: "TB" },
      pb: { nombre: "Petabytes (PB)", factor: 1125899906842624, simbolo: "PB" }
    }
  }
};

/**
 * Función central de conversión
 */
function convertir(valor, catKey, deUnidad, aUnidad) {
  const val = parseFloat(valor);
  if (isNaN(val)) return 0;
  if (deUnidad === aUnidad) return val;

  const cat = CATEGORIAS[catKey];
  if (!cat) return 0;

  // Conversión especial de temperatura
  if (cat.especial && catKey === 'temperatura') {
    let celsius;
    if (deUnidad === 'c') celsius = val;
    else if (deUnidad === 'f') celsius = (val - 32) * (5 / 9);
    else if (deUnidad === 'k') celsius = val - 273.15;

    if (aUnidad === 'c') return celsius;
    if (aUnidad === 'f') return (celsius * (9 / 5)) + 32;
    if (aUnidad === 'k') return celsius + 273.15;
    return 0;
  }

  // Conversión estándar mediante factor a unidad base
  const uDe = cat.unidades[deUnidad];
  const uA = cat.unidades[aUnidad];
  if (!uDe || !uA) return 0;

  const valorEnBase = val * uDe.factor;
  return valorEnBase / uA.factor;
}

/**
 * Formateador de números de alta precisión sin ceros innecesarios
 */
function formatearNumero(num) {
  if (num === 0) return "0";
  const abs = Math.abs(num);

  if (abs >= 1e12 || (abs < 1e-6 && abs > 0)) {
    return num.toExponential(6);
  }

  if (Number.isInteger(num)) {
    return new Intl.NumberFormat('es-CO').format(num);
  }

  // Hasta 8 decimales significativos
  let str = num.toFixed(8);
  str = str.replace(/\.?0+$/, ''); // quitar ceros sobrantes
  const partes = str.split('.');
  partes[0] = new Intl.NumberFormat('es-CO').format(parseInt(partes[0], 10));
  return partes.length > 1 ? partes.join(',') : partes[0];
}

/**
 * MÓDULO ESPECIAL: METROS CÚBICOS A KILÓMETROS (Tuberías y Ductos)
 * Longitud en km = Volumen en m³ / (Área de sección en m² * 1000)
 */
function calcularM3aKmTuberia(m3, diametroValor, diametroUnidad, densidadKgM3 = 1000) {
  const vol = parseFloat(m3);
  const diam = parseFloat(diametroValor);
  if (isNaN(vol) || isNaN(diam) || vol <= 0 || diam <= 0) {
    return { error: "Ingresa valores positivos de volumen y diámetro." };
  }

  // Convertir diámetro a metros
  let diametrosMetros = diam;
  if (diametroUnidad === 'in') diametrosMetros = diam * 0.0254; // pulgadas a metros
  else if (diametroUnidad === 'cm') diametrosMetros = diam * 0.01; // cm a metros
  else if (diametroUnidad === 'mm') diametrosMetros = diam * 0.001; // mm a metros

  const radio = diametrosMetros / 2;
  const areaSeccionM2 = Math.PI * Math.pow(radio, 2);

  const longitudMetros = vol / areaSeccionM2;
  const longitudKm = longitudMetros / 1000;

  // Masa y peso en Kilogramos y Toneladas
  const pesoKg = vol * densidadKgM3;
  const pesoToneladas = pesoKg / 1000;

  return {
    volumenM3: vol,
    diametroOriginal: diam,
    diametroUnidad: diametroUnidad,
    diametroMetros: diametrosMetros,
    areaM2: areaSeccionM2,
    longitudMetros: longitudMetros,
    longitudKm: longitudKm,
    pesoKg: pesoKg,
    pesoToneladas: pesoToneladas,
    formula: `L(km) = ${vol} m³ / [π · (${diametrosMetros.toFixed(4)}m / 2)² · 1000] = ${longitudKm.toFixed(4)} km`
  };
}

/**
 * TABLA OFICIAL DE DENSIDADES PARA METROS CÚBICOS A KILOGRAMOS (m³ a kg)
 * Masa (kg) = Volumen (m³) × Densidad (kg/m³)
 */
const MATERIALES_DENSIDAD = {
  gn_a_glp: { nombre: "🔥 Gas Natural a GLP (CREG: 1 m³ GN = 0.77 kg GLP)", densidad: 0.77, icono: "🔥", desc: "1 m³ Gas Natural = 0.77 kg GLP (Norma CREG/UPME)" },
  glp_vapor: { nombre: "💨 GLP Fase Vapor a Líquido (1 m³ = 1.96 kg)", densidad: 1.96, icono: "💨", desc: "1 m³ GLP Vapor = 1.96 kg GLP Líquido" },
  agua: { nombre: "Agua dulce estándar", densidad: 1000, icono: "💧", desc: "1 m³ = 1.000 kg (1 Tonelada)" },
  agua_mar: { nombre: "Agua salada / de mar", densidad: 1025, icono: "🌊", desc: "1 m³ = 1.025 kg" },
  concreto: { nombre: "Concreto / Hormigón armado", densidad: 2400, icono: "🏗️", desc: "1 m³ = 2.400 kg (2.4 Ton)" },
  arena_seca: { nombre: "Arena de construcción (seca)", densidad: 1600, icono: "🏖️", desc: "1 m³ = 1.600 kg (1.6 Ton)" },
  arena_humeda: { nombre: "Arena mojada / compactada", densidad: 1900, icono: "🏖️", desc: "1 m³ = 1.900 kg (1.9 Ton)" },
  grava: { nombre: "Grava / Piedra triturada", densidad: 1520, icono: "🪨", desc: "1 m³ = 1.520 kg (1.52 Ton)" },
  tierra: { nombre: "Tierra común / Suelo vegetal", densidad: 1300, icono: "🌱", desc: "1 m³ = 1.300 kg (1.3 Ton)" },
  cemento: { nombre: "Cemento en polvo (a granel)", densidad: 1440, icono: "🧱", desc: "1 m³ = 1.440 kg" },
  diesel: { nombre: "Combustible Diésel / ACPM", densidad: 850, icono: "⛽", desc: "1 m³ = 850 kg" },
  gasolina: { nombre: "Gasolina corriente", densidad: 740, icono: "⛽", desc: "1 m³ = 740 kg" },
  petroleo: { nombre: "Petróleo crudo promedio", densidad: 870, icono: "🛢️", desc: "1 m³ = 870 kg" },
  glp_liquido: { nombre: "Gas GLP líquido puro (Propano/Butano)", densidad: 540, icono: "🛢️", desc: "1 m³ líquido = 540 kg" },
  acero: { nombre: "Acero estructural / Hierro", densidad: 7850, icono: "🔩", desc: "1 m³ = 7.850 kg (7.85 Ton)" },
  madera: { nombre: "Madera de pino", densidad: 500, icono: "🪵", desc: "1 m³ = 500 kg" },
  asfalto: { nombre: "Asfalto pavimentación", densidad: 2300, icono: "🛣️", desc: "1 m³ = 2.300 kg (2.3 Ton)" }
};

function calcularM3aKg(m3, densidad = 1000) {
  const vol = parseFloat(m3) || 0;
  const den = parseFloat(densidad) || 1000;
  const kg = vol * den;
  const toneladas = kg / 1000;
  const libras = kg * 2.20462262;

  return {
    volumenM3: vol,
    densidadKgM3: den,
    kg: kg,
    toneladas: toneladas,
    libras: libras,
    formula: `${vol} m³ × ${den} kg/m³ = ${kg.toLocaleString('es-CO')} kg (${toneladas.toLocaleString('es-CO')} Toneladas)`
  };
}

/**
 * CONVERSIÓN ESPECIALIZADA PARA LA INDUSTRIA DEL GAS:
 * Metros Cúbicos (m³) de Gas Natural a Kilogramos (kg) de GLP
 *
 * Basado en la equivalencia energética estándar oficial (CREG / MinEnergía / UPME):
 * - Poder Calorífico Superior Gas Natural: ~38.000 kJ/m³ (9.080 kcal/m³)
 * - Poder Calorífico Superior GLP Comercial: ~49.300 kJ/kg (11.780 kcal/kg)
 *
 * Factores de conversión oficiales:
 * • 1 m³ de Gas Natural = 0.77 kg de GLP
 * • 1 kg de GLP = 1.30 m³ de Gas Natural
 *
 * En fase vapor de GLP puro:
 * • 1 m³ de GLP gaseoso = ~1.96 kg de GLP líquido
 * • 1 kg de GLP = ~0.51 m³ de GLP vapor
 */
function calcularGasNaturalAGlp(m3GasNatural, tipoCalculo = 'energia') {
  const m3 = parseFloat(m3GasNatural) || 0;
  let factor = 0.77; // Factor energético estándar de la industria

  if (tipoCalculo === 'vapor') {
    factor = 1.96; // 1 m³ de GLP gaseoso pesa ~1.96 kg líquido
  }

  const kgGlp = m3 * factor;
  const librasGlp = kgGlp * 2.20462262;
  const galonesGlp = kgGlp / 1.96; // 1 galón de GLP líquido pesa ~1.96 kg (densidad 0.52 kg/L)

  // Equivalencia comercial en cilindros de gas
  const cilindros33lb = librasGlp / 33; // Cilindro estándar 15 kg (33 lb)
  const cilindros40lb = librasGlp / 40; // Cilindro estándar 18 kg (40 lb)
  const cilindros100lb = librasGlp / 100; // Cilindro industrial 45 kg (100 lb)

  return {
    m3GasNatural: m3,
    tipoCalculo: tipoCalculo,
    factor: factor,
    kgGlp: kgGlp,
    librasGlp: librasGlp,
    galonesGlp: galonesGlp,
    cilindros33lb: cilindros33lb,
    cilindros40lb: cilindros40lb,
    cilindros100lb: cilindros100lb,
    formula: (tipoCalculo === 'energia')
      ? `${m3} m³ Gas Natural × 0.77 = ${kgGlp.toFixed(2)} kg de GLP (Equivalencia Energética CREG)`
      : `${m3} m³ GLP Vapor × 1.96 = ${kgGlp.toFixed(2)} kg de GLP Líquido`
  };
}

function calcularGlpAGasNatural(kgGlp, tipoCalculo = 'energia') {
  const kg = parseFloat(kgGlp) || 0;
  let factor = 1.30; // 1 / 0.77 = 1.30 m³ de GN por cada kg de GLP

  if (tipoCalculo === 'vapor') {
    factor = 0.51; // 1 / 1.96 = 0.51 m³ de vapor por kg
  }

  const m3GasNatural = kg * factor;
  return {
    kgGlp: kg,
    m3GasNatural: m3GasNatural,
    formula: (tipoCalculo === 'energia')
      ? `${kg} kg GLP × 1.30 = ${m3GasNatural.toFixed(2)} m³ Gas Natural`
      : `${kg} kg GLP Líquido × 0.51 = ${m3GasNatural.toFixed(2)} m³ GLP Vapor`
  };
}

/**
 * BUSCADOR INTELIGENTE EN LENGUAJE NATURAL
 * Ejemplos aceptados:
 * - "100 m3 a km3"
 * - "50 metros cubicos a litros"
 * - "120 km a millas"
 * - "80 kg a libras"
 * - "15 psi a bar"
 */
const ALIASES = {
  // Volumen
  "m3": ["m3", "m³", "metro cubico", "metros cubicos"],
  "km3": ["km3", "km³", "kilometro cubico", "kilometros cubicos"],
  "l": ["l", "litro", "litros"],
  "ml": ["ml", "mililitro", "mililitros"],
  "gal_us": ["galon", "galones", "gal", "galon us", "galones us"],
  "bbl": ["barril", "barriles", "bbl"],
  "ft3": ["ft3", "ft³", "pie cubico", "pies cubicos"],
  // Longitud
  "km": ["km", "kilometro", "kilometros"],
  "m": ["m", "metro", "metros"],
  "cm": ["cm", "centimetro", "centimetros"],
  "mm": ["mm", "milimetro", "milimetros"],
  "mi": ["mi", "milla", "millas"],
  "ft": ["ft", "pie", "pies"],
  "in": ["in", "pulgada", "pulgadas"],
  // Peso
  "kg": ["kg", "kilo", "kilos", "kilogramo", "kilogramos"],
  "g": ["g", "gramo", "gramos"],
  "lb": ["lb", "libra", "libras"],
  "t": ["t", "tonelada", "toneladas"],
  "oz": ["oz", "onza", "onzas"],
  // Temperatura
  "c": ["c", "celsius", "centigrados", "grados celsius"],
  "f": ["f", "fahrenheit", "grados fahrenheit"],
  "k": ["k", "kelvin"],
  // Presión
  "psi": ["psi", "libras por pulgada"],
  "bar": ["bar", "bares"],
  "atm": ["atm", "atmosfera", "atmosferas"],
  "kpa": ["kpa", "kilopascal", "kilopascales"]
};

function resolverUnidadAlias(texto) {
  const t = (texto || '').toLowerCase().trim().replace(/[.,]/g, '');
  for (const [key, lista] of Object.entries(ALIASES)) {
    if (lista.includes(t)) return key;
  }
  return t;
}

function buscarCategoriaDeUnidad(unitKey) {
  for (const [catKey, cat] of Object.entries(CATEGORIAS)) {
    if (cat.unidades[unitKey]) return catKey;
  }
  return null;
}

function parsearQueryNatural(query) {
  if (!query) return null;
  const q = query.toLowerCase().replace(/¿|\?|en|cuanto es|equivale a|a/gi, ' a ').replace(/\s+/g, ' ').trim();

  // Patrón: [numero] [unidad_origen] a [unidad_destino]
  const match = q.match(/^([\d.,]+)\s+([a-záéíóú0-9³²_]+)\s+a\s+([a-záéíóú0-9³²_]+)$/i);
  if (!match) return null;

  const valor = parseFloat(match[1].replace(',', '.'));
  const deAlias = resolverUnidadAlias(match[2]);
  const aAlias = resolverUnidadAlias(match[3]);

  // Caso especial m³ a km (tubería o km³)
  if (deAlias === 'm3' && (aAlias === 'km' || aAlias === 'kilometros')) {
    return {
      especialTuberia: true,
      valor: valor,
      mensaje: `Conversión especial de m³ a km detectada. Puedes ver la conversión a km³ (volumen) o a km lineales de tubería.`
    };
  }

  // Caso especial m³ a kg / toneladas (Masa de volumen por densidad)
  if (deAlias === 'm3' && (aAlias === 'kg' || aAlias === 'kilo' || aAlias === 'kilos' || aAlias === 't' || aAlias === 'tonelada' || aAlias === 'toneladas')) {
    const resKg = calcularM3aKg(valor, 1000);
    return {
      valido: true,
      valorOriginal: valor,
      unidadDe: "Metros cúbicos (m³)",
      simboloDe: "m³",
      resultado: resKg.kg,
      resultadoFormateado: formatearNumero(resKg.kg),
      unidadA: "Kilogramos (kg en agua dulce estándar)",
      simboloA: "kg",
      categoria: "Volumen a Masa (Densidad)",
      categoriaKey: "peso",
      keyDe: "m3",
      keyA: "kg"
    };
  }

  const catKey = buscarCategoriaDeUnidad(deAlias);
  const catKeyDestino = buscarCategoriaDeUnidad(aAlias);

  if (catKey && catKey === catKeyDestino) {
    const res = convertir(valor, catKey, deAlias, aAlias);
    const uDe = CATEGORIAS[catKey].unidades[deAlias];
    const uA = CATEGORIAS[catKey].unidades[aAlias];
    return {
      valido: true,
      valorOriginal: valor,
      unidadDe: uDe.nombre,
      simboloDe: uDe.simbolo,
      resultado: res,
      resultadoFormateado: formatearNumero(res),
      unidadA: uA.nombre,
      simboloA: uA.simbolo,
      categoria: CATEGORIAS[catKey].nombre,
      categoriaKey: catKey,
      keyDe: deAlias,
      keyA: aAlias
    };
  }

  return null;
}

// Exportar para Node.js o exponer a window para el navegador
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    CATEGORIAS,
    MATERIALES_DENSIDAD,
    convertir,
    formatearNumero,
    calcularM3aKmTuberia,
    calcularM3aKg,
    calcularGasNaturalAGlp,
    calcularGlpAGasNatural,
    parsearQueryNatural
  };
} else {
  window.ConvertEngine = {
    CATEGORIAS,
    MATERIALES_DENSIDAD,
    convertir,
    formatearNumero,
    calcularM3aKmTuberia,
    calcularM3aKg,
    calcularGasNaturalAGlp,
    calcularGlpAGasNatural,
    parsearQueryNatural
  };
}
