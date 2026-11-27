import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;
const SITE_URL = process.env.SITE_URL || 'https://convertir.appzplay.online';
const ADSENSE_ID = process.env.ADSENSE_CLIENT_ID || 'ca-pub-4726347306057517';

// Configuración EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware de archivos estáticos
app.use(express.static(path.join(__dirname, '..', 'public')));

// Variables globales para las vistas
app.use((req, res, next) => {
  res.locals.siteUrl = SITE_URL;
  res.locals.adsenseId = ADSENSE_ID;
  res.locals.currentPath = req.path;
  next();
});

// Healthcheck para Coolify y Traefik
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'healthy', uptime: process.uptime() });
});

// 1. Portada Principal: Conversor Universal & Buscador Instantáneo
app.get('/', (req, res) => {
  res.render('index', {
    title: 'ConvertirPlay — Conversor Universal de Unidades y Medidas en Vivo',
    description: 'Convierte al instante cualquier unidad de medida: Metros cúbicos a Km, volumen, longitud, peso, temperatura, velocidad, presión y más. 100% gratuito y en tiempo real.'
  });
});

// 2. Landing Específica: Metros Cúbicos a Kilómetros (Volumen e Ingeniería de Tuberías)
app.get('/metros-cubicos-a-kilometros', (req, res) => {
  res.render('m3-km', {
    title: 'Convertir Metros Cúbicos (m³) a Kilómetros (km) y Kilogramos (kg) — Calculadora',
    description: 'Calcula cuántos kilómetros (km) de tubería llena un volumen de m³, calcula el peso en kilogramos (kg) y convierte m³ a km³ cúbicos.'
  });
});

// 2.1 Landing Especializada: Gas Natural (m³) a GLP (kg) — Industria de Combustibles y Gases
app.get(['/gas-natural-a-glp', '/m3-gas-a-kg-glp', '/gas-natural-glp', '/glp'], (req, res) => {
  res.render('gas-glp', {
    title: 'Convertir Gas Natural (m³) a GLP (kg) — Calculadora Oficial CREG y UPME',
    description: 'Calculadora especializada para la industria del gas y GLP. Convierte m³ de Gas Natural a kg de GLP con equivalencia energética CREG (0.77 kg/m³), cilindros de 33 lb, 40 lb, 100 lb y galones.'
  });
});

// 2.2 Landing Específica: Metros Cúbicos a Kilogramos (Masa por Densidad)
app.get(['/metros-cubicos-a-kilogramos', '/m3-a-kg'], (req, res) => {
  res.render('m3-kg', {
    title: 'Convertir Metros Cúbicos (m³) a Kilogramos (kg) y Toneladas — Calculadora',
    description: 'Calcula cuántos kilogramos (kg) y toneladas pesa un metro cúbico (m³) de agua, concreto, arena, tierra, diésel, gasolina y otros materiales.'
  });
});

// 3. Landing Específica: Metros Cúbicos a Litros
app.get('/metros-cubicos-a-litros', (req, res) => {
  res.render('m3-litros', {
    title: 'Convertir Metros Cúbicos (m³) a Litros (L) — Calculadora y Tabla',
    description: 'Calcula cuántos litros hay en metros cúbicos. 1 m³ = 1.000 litros. Conversor bidireccional instantáneo con tabla de equivalencias y fórmulas.'
  });
});

// 4. Landing Específica: Kilómetros a Millas
app.get('/kilometros-a-millas', (req, res) => {
  res.render('km-millas', {
    title: 'Convertir Kilómetros (km) a Millas (mi) — Calculadora de Distancia',
    description: 'Convierte kilómetros a millas terrestres y viceversa con precisión decimal. 1 km = 0.621371 millas. Tabla de equivalencias de velocidad y distancia.'
  });
});

// 5. Landing Específica: Kilos a Libras
app.get('/kilos-a-libras', (req, res) => {
  res.render('kilos-libras', {
    title: 'Convertir Kilogramos (kg) a Libras (lb) — Calculadora de Masa y Peso',
    description: 'Convierte kilos a libras y viceversa al instante. 1 kg = 2.20462 libras. Conoce la diferencia entre libras internacionales y libras colombianas.'
  });
});

// 6. Landing Específica: Litros a Galones
app.get('/litros-a-galones', (req, res) => {
  res.render('litros-galones', {
    title: 'Convertir Litros (L) a Galones (gal) — Calculadora de Capacidad',
    description: 'Convierte litros a galones americanos (US) y galones imperiales (UK). Equivalencias exactas para combustible, agua y fluidos industriales.'
  });
});

// 7. Páginas Legales
app.get('/privacidad', (req, res) => {
  res.render('privacidad', {
    title: 'Política de Privacidad — ConvertirPlay AppzPlay',
    description: 'Política de privacidad, uso de cookies y protección de datos del portal ConvertirPlay de la red AppzPlay.'
  });
});

app.get('/terminos', (req, res) => {
  res.render('terminos', {
    title: 'Términos de Servicio — ConvertirPlay AppzPlay',
    description: 'Términos y condiciones de uso de la herramienta de conversión de unidades ConvertirPlay.'
  });
});

// Iniciar servidor
app.listen(PORT, '0.0.0.0', () => {
  console.log(`📐 ConvertirPlay activo en http://0.0.0.0:${PORT}`);
});
