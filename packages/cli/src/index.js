#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Colores ANSI
const C = {
  reset: '\x1b[0m',
  bold: '\x1b[1m',
  dim: '\x1b[2m',
  green: '\x1b[32m',
  blue: '\x1b[34m',
  yellow: '\x1b[33m',
  red: '\x1b[31m',
  cyan: '\x1b[36m',
  magenta: '\x1b[35m'
};

// Helpers de log
const log = {
  ok: (m) => console.log(C.green + '✓' + C.reset + ' ' + m),
  info: (m) => console.log(C.blue + 'ℹ' + C.reset + ' ' + m),
  warn: (m) => console.log(C.yellow + '⚠' + C.reset + ' ' + m),
  err: (m) => console.error(C.red + '✗' + C.reset + ' ' + m)
};

// Rutas base del CLI
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const BLOCKS_DIR = path.resolve(__dirname, '../../../blocks');
const TEMPLATES_DIR = path.resolve(__dirname, '../../../templates');

/**
 * Genera una descripción legible a partir del nombre de archivo.
 * Ej: "hero-centered" → "Hero centrado"
 */
function describeBlock(name) {
  const words = name.split('-');
  const descriptions = {
    // Marketing
    'hero-centered':        'Hero con texto centrado y CTA',
    'hero-split':           'Hero dividido imagen y texto',
    'hero-dark':            'Hero oscuro con gradiente',
    'hero-gradient':        'Hero con fondo degradado',
    'cta-centered':         'CTA centrado con botones',
    'cta-split':            'CTA dividido en dos columnas',
    'cta-banner':           'Banner CTA de ancho completo',
    'features-3-cols':      'Features en tres columnas',
    'features-2-cols':      'Features en dos columnas',
    'features-icon-grid':   'Grid de features con íconos',
    'features-tabs':        'Features con tabs interactivas',
    'pricing-3-plans':      'Pricing con tres planes',
    'pricing-toggle':       'Pricing con toggle mensual/anual',
    'faq-accordion':        'FAQ en formato acordeón',
    'faq-two-cols':         'FAQ en dos columnas',
    'stats-row':            'Fila de estadísticas principales',
    'stats-grid':           'Grid de estadísticas con íconos',
    'testimonials-grid':    'Grid de testimonios de clientes',
    'testimonials-single':  'Testimonio destacado único',
    'testimonials-marquee': 'Marquee animado de testimonios',
    'navbar-simple':        'Navbar simple con links',
    'navbar-with-cta':      'Navbar con botón CTA',
    'footer-simple':        'Footer minimalista',
    'footer-with-links':    'Footer con columnas de links',
    'blog-grid':            'Grid de artículos de blog',
    'team-grid':            'Grid de equipo con fotos',
    'logos-marquee':        'Marquee de logos de clientes',
    'newsletter-banner':    'Banner de suscripción newsletter',
    'open-source-cta':      'CTA de proyecto open-source',
    'comparison-table':     'Tabla comparativa de planes',
    // App
    'dashboard-overview':   'Panel principal con stats y gráfica',
    'stat-cards-row':       'Fila de tarjetas de estadísticas',
    'sidebar-nav':          'Sidebar de navegación lateral',
    'table-users':          'Tabla de gestión de usuarios',
    'table-transactions':   'Tabla de transacciones',
    'settings-profile':     'Ajustes de perfil de usuario',
    'settings-notifications': 'Ajustes de notificaciones',
    'settings-appearance':  'Ajustes de apariencia y tema',
    'form-login':           'Formulario de inicio de sesión',
    'form-register':        'Formulario de registro',
    'form-contact':         'Formulario de contacto',
    'modal-confirm':        'Modal de confirmación de acción',
    'modal-form':           'Modal con formulario interno',
    'empty-state-users':    'Estado vacío para lista de usuarios',
    'empty-state-search':   'Estado vacío de búsqueda sin resultados',
    'notifications-feed':   'Feed de notificaciones',
    'profile-card':         'Tarjeta de perfil de usuario',
    'activity-feed':        'Feed de actividad reciente',
    'upload-files':         'Zona de carga de archivos',
    'filters-panel':        'Panel de filtros avanzados',
    'breadcrumb-actions':   'Breadcrumb con acciones contextuales',
    'pagination-with-info': 'Paginación con info de resultados',
    'steps-wizard':         'Wizard de pasos progresivos',
    'inline-edit-form':     'Formulario de edición inline',
    'command-palette':      'Paleta de comandos tipo Spotlight',
    // Templates
    'template-admin-dashboard': 'Dashboard administrativo completo',
    'template-saas-modern':     'Landing SaaS moderna multipágina',
    'template-app-showcase':    'Showcase de aplicación móvil',
    'template-portfolio-studio': 'Portfolio de estudio creativo'
  };

  if (descriptions[name]) return descriptions[name];

  // Fallback: capitalizar palabras
  return words.map((w, i) => i === 0 ? w.charAt(0).toUpperCase() + w.slice(1) : w).join(' ');
}

/**
 * Lee todos los bloques de un directorio y devuelve array de nombres (sin .html)
 */
function readBlockNames(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir)
    .filter(f => f.endsWith('.html'))
    .map(f => f.replace('.html', ''))
    .sort();
}

/**
 * Busca un bloque por nombre en marketing/, app/ y templates/
 * Devuelve { filePath, category } o null
 */
function findBlock(name) {
  const marketingPath = path.join(BLOCKS_DIR, 'marketing', name + '.html');
  if (fs.existsSync(marketingPath)) return { filePath: marketingPath, category: 'marketing' };

  const appPath = path.join(BLOCKS_DIR, 'app', name + '.html');
  if (fs.existsSync(appPath)) return { filePath: appPath, category: 'app' };

  const templatePath = path.join(TEMPLATES_DIR, name + '.html');
  if (fs.existsSync(templatePath)) return { filePath: templatePath, category: 'template' };

  return null;
}

/**
 * Comando: cipline list
 */
function list() {
  const marketing = readBlockNames(path.join(BLOCKS_DIR, 'marketing'));
  const app = readBlockNames(path.join(BLOCKS_DIR, 'app'));
  const templates = readBlockNames(path.join(TEMPLATES_DIR));

  const colW = 28; // ancho de la columna de nombre

  console.log('');
  console.log(C.bold + '  ⬡  Cipline Design System v0.1.0' + C.reset);
  console.log('');

  // Marketing
  console.log(C.bold + C.yellow + '  BLOQUES MARKETING' + C.reset + C.dim + ' (' + marketing.length + ')' + C.reset);
  for (const name of marketing) {
    const pad = ' '.repeat(Math.max(1, colW - name.length));
    console.log('    ' + C.cyan + name + C.reset + pad + C.dim + describeBlock(name) + C.reset);
  }
  console.log('');

  // App
  console.log(C.bold + C.magenta + '  BLOQUES APP' + C.reset + C.dim + ' (' + app.length + ')' + C.reset);
  for (const name of app) {
    const pad = ' '.repeat(Math.max(1, colW - name.length));
    console.log('    ' + C.cyan + name + C.reset + pad + C.dim + describeBlock(name) + C.reset);
  }
  console.log('');

  // Templates
  console.log(C.bold + C.blue + '  PLANTILLAS' + C.reset + C.dim + ' (' + templates.length + ')' + C.reset);
  for (const name of templates) {
    const pad = ' '.repeat(Math.max(1, colW - name.length));
    console.log('    ' + C.cyan + name + C.reset + pad + C.dim + describeBlock(name) + C.reset);
  }
  console.log('');
  console.log('  ' + C.dim + 'Uso: cipline add <nombre> [--out <ruta>]' + C.reset);
  console.log('');
}

/**
 * Comando: cipline add <nombre> [--out <ruta>]
 */
function add(args) {
  // Parsear argumentos
  let name = null;
  let outPath = null;

  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--out' && args[i + 1]) {
      outPath = args[i + 1];
      i++;
    } else if (!name && !args[i].startsWith('--')) {
      name = args[i];
    }
  }

  if (!name) {
    log.err('Especificá el nombre del bloque o plantilla.');
    console.log('');
    console.log('  ' + C.dim + 'Uso: cipline add <nombre> [--out <ruta>]' + C.reset);
    console.log('  ' + C.dim + 'Ver catálogo: cipline list' + C.reset);
    console.log('');
    process.exit(1);
  }

  const found = findBlock(name);

  if (!found) {
    log.err('No encontré "' + name + '" en el catálogo de Cipline.');
    console.log('');
    console.log('  ' + C.dim + 'Ver catálogo completo: cipline list' + C.reset);
    console.log('');
    process.exit(1);
  }

  const cwd = process.cwd();
  let destPath;

  if (outPath) {
    // Si --out termina en .html, usar directo; si no, asumir que es directorio
    if (outPath.endsWith('.html')) {
      destPath = path.resolve(cwd, outPath);
    } else {
      destPath = path.resolve(cwd, outPath, name + '.html');
    }
  } else {
    destPath = path.join(cwd, name + '.html');
  }

  // Crear directorio destino si no existe
  const destDir = path.dirname(destPath);
  if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
  }

  fs.copyFileSync(found.filePath, destPath);

  const categoryLabel = found.category === 'template' ? 'plantilla' : 'bloque';
  log.ok('Copiado ' + categoryLabel + ' ' + C.bold + name + C.reset + ' → ' + C.cyan + destPath + C.reset);
  console.log('');
  log.info('Asegurate de tener @cipline/tokens y @cipline/ui importados en tu CSS.');
  console.log('');
}

/**
 * Genera el contenido del cipline.css para un tema dado
 */
function generateCiplineCss(theme) {
  const themes = ['default-apple', 'prichelco', 'sir', 'yateino', 'rights'];
  const themeImports = themes
    .filter(t => t !== 'default-apple')
    .map(t => {
      const active = t === theme && theme !== 'default-apple';
      const line = `@import "@cipline/tokens/src/themes/${t}.css";`;
      return active ? line : `/* ${line} */`;
    })
    .join('\n');

  return `/* Cipline Design System — Configuración del proyecto */
@import "@cipline/tokens/src/index.css";
@import "@cipline/ui/src/index.css";

/* Tema activo: ${theme} */
${theme !== 'default-apple' ? `@import "@cipline/tokens/src/themes/${theme}.css";` : '/* default-apple es el tema base, no requiere importación adicional */'}

/* Otros temas disponibles (descomentá para activar):
${themes
  .filter(t => t !== 'default-apple' && t !== theme)
  .map(t => `   @import "@cipline/tokens/src/themes/${t}.css";`)
  .join('\n')}
*/
`;
}

/**
 * Genera el contenido del .claude/cipline-guide.md
 */
function generateCiplineGuide() {
  return `# Cipline Design System — Guía para Claude Code

## Reglas Innegociables

1. **NUNCA hardcodear colores.** Usar siempre tokens CSS: \`bg-[var(--cp-tint-primary)]\`, \`text-[var(--cp-label-primary)]\`, etc.
2. **Todo elemento interactivo: mínimo 44×44px.** Clases: \`min-h-[44px] min-w-[44px]\`
3. **Inputs y formularios: \`font-size\` mínimo 16px.** Clases: \`text-base\` o \`text-[max(1rem,16px)]\`
4. **Retícula de 8pt.** Solo usar valores múltiplos de 4px: \`p-2, p-4, p-6, p-8, gap-2, gap-4\`, etc.
5. **Siempre los 5 estados.** Default, Hover, Active, Focus-visible, Disabled en todo elemento interactivo.

## Tokens Semánticos Principales

\`\`\`css
/* Superficies */
--cp-bg-canvas           /* Fondo general de página */
--cp-bg-surface          /* Tarjetas, contenedores */
--cp-bg-surface-secondary /* Inputs, pills */
--cp-bg-surface-elevated  /* Modales, Sheets */

/* Labels */
--cp-label-primary       /* Texto principal */
--cp-label-secondary     /* Texto secundario */
--cp-label-tertiary      /* Placeholders, metadata */
--cp-label-inverse       /* Texto sobre fondos de acento */

/* Acento (cambia por tema) */
--cp-tint-primary        /* Color principal de la marca */
--cp-tint-primary-hover  /* Hover del color principal */
--cp-tint-soft           /* Fondo suave de acento */
--cp-tint-text           /* Texto sobre fondo soft (WCAG AA) */

/* Estados */
--cp-status-success, --cp-status-warning, --cp-status-danger, --cp-status-info

/* Radios */
--cp-radius-btn, --cp-radius-input, --cp-radius-card, --cp-radius-modal

/* Separadores */
--cp-separator-default, --cp-separator-strong
\`\`\`

## Clases de Utilidad

\`\`\`
cp-touch       → min-w-[44px] min-h-[44px] (target táctil)
cp-interactive → transition + hover:opacity-90 + active:scale-[0.98] + focus-visible:ring
cp-glass       → glass morphism (backdrop-filter + background-color var(--cp-glass-regular))
\`\`\`

## Componentes CSS (.cp-* classes)

### Acciones
- \`.cp-btn .cp-btn--primary|secondary|ghost|destructive|sm|lg\` — Botones
- \`.cp-icon-btn .cp-icon-btn--sm|ghost\` — Botones de ícono
- \`.cp-btn-group .cp-btn-group--vertical\` — Grupos de botones
- \`.cp-badge .cp-badge--success|warning|danger|info|neutral\` — Badges
- \`.cp-avatar .cp-avatar--sm|lg .cp-avatar__img .cp-avatar__initials\` — Avatares
- \`.cp-kbd .cp-kbd--sm\` — Teclas de teclado
- \`.cp-divider .cp-divider--vertical\` — Divisores

### Formularios
- \`.cp-input .cp-input-wrap .cp-input-label .cp-input-hint .cp-input--error\` — Inputs
- \`.cp-textarea .cp-textarea-wrap\` — Textareas
- \`.cp-select .cp-select-wrap\` — Selects
- \`.cp-switch .cp-switch__track .cp-switch__thumb .cp-switch__label\` — Toggle switches
- \`.cp-checkbox .cp-checkbox__box .cp-checkbox__label\` — Checkboxes
- \`.cp-radio .cp-radio__circle .cp-radio__label\` — Radio buttons
- \`.cp-search .cp-search__input .cp-search__icon .cp-search__clear\` — Buscador
- \`.cp-combobox .cp-combobox__input .cp-combobox__list .cp-combobox__option\` — Combobox
- \`.cp-datepicker .cp-datepicker__trigger .cp-datepicker__calendar\` — Datepicker
- \`.cp-dropzone .cp-dropzone__icon .cp-dropzone__title\` — Zona de arrastre
- \`.cp-form-group .cp-form-group__title .cp-form-group__row\` — Grupo de formulario iOS
- \`.cp-otp .cp-otp__cell .cp-otp__separator\` — Input OTP
- \`.cp-slider .cp-slider-label .cp-slider__labels\` — Slider
- \`.cp-stepper .cp-stepper__btn .cp-stepper__input\` — Stepper numérico

### Navegación
- \`.cp-navbar .cp-navbar__brand .cp-navbar__nav .cp-navbar__link .cp-navbar__actions\` — Navbar
- \`.cp-tabs .cp-tabs__list .cp-tabs__tab .cp-tabs__panel\` — Tabs (data-cp-tabs, data-cp-tab)
- \`.cp-breadcrumbs .cp-breadcrumbs__item .cp-breadcrumbs__separator\` — Breadcrumbs
- \`.cp-pagination .cp-pagination__btn .cp-pagination__info\` — Paginación
- \`.cp-sidebar .cp-sidebar__header .cp-sidebar__nav .cp-sidebar__group\` — Sidebar
- \`.cp-stepper-nav .cp-stepper-nav__step .cp-stepper-nav__indicator\` — Stepper wizard
- \`.cp-tabbar .cp-tabbar__item .cp-tabbar__icon .cp-tabbar__label\` — Tab bar móvil
- \`.cp-page-header .cp-page-header__title .cp-page-header__subtitle\` — Encabezado de página

### Overlays
- \`.cp-modal .cp-modal__header .cp-modal__body .cp-modal__footer\` (data-cp-modal="#id") — Modal
- \`.cp-drawer .cp-drawer__header .cp-drawer__body\` (data-cp-drawer="#id") — Drawer
- \`.cp-bottom-sheet .cp-bottom-sheet__handle\` — Bottom sheet
- \`.cp-dropdown .cp-dropdown__menu .cp-dropdown__item\` (data-cp-dropdown) — Dropdown
- \`.cp-tooltip\` (data-cp-tooltip="texto") — Tooltip
- \`.cp-popover .cp-popover__content\` (data-cp-popover="#id") — Popover
- \`.cp-context-menu .cp-context-menu__item .cp-context-menu__separator\` — Context menu

### Data Display
- \`.cp-card .cp-card--elevated .cp-card__header .cp-card__body .cp-card__footer\` — Card
- \`.cp-table .cp-table__header .cp-table__row .cp-table__cell\` — Tabla
- \`.cp-accordion .cp-accordion__item .cp-accordion__trigger .cp-accordion__content\` — Acordeón
- \`.cp-stat .cp-stat__label .cp-stat__value .cp-stat__change--up|down\` — Estadística
- \`.cp-timeline .cp-timeline__item .cp-timeline__dot .cp-timeline__content\` — Timeline
- \`.cp-carousel .cp-carousel__track .cp-carousel__item .cp-carousel__btn .cp-carousel__dots\` — Carrusel
- \`.cp-chart .cp-chart__header .cp-chart__title .cp-chart__legend\` — Gráfica wrapper
- \`.cp-dl .cp-dl__term .cp-dl__desc .cp-dl--card .cp-dl--striped\` — Description list
- \`.cp-grouped-list .cp-grouped-list__section .cp-grouped-list__item\` — Lista agrupada iOS
- \`.cp-tree .cp-tree__item .cp-tree__toggle .cp-tree__children\` — Tree view

### Feedback
- \`.cp-alert .cp-alert--success|warning|danger|info .cp-alert__title .cp-alert__message\` — Alertas
- \`.cp-toast .cp-toast--success|warning|danger\` — Toast
- \`.cp-skeleton .cp-skeleton--text|avatar|card\` — Skeleton loaders
- \`.cp-progress .cp-progress__bar\` — Barra de progreso
- \`.cp-spinner .cp-spinner--sm|lg\` — Spinner
- \`.cp-empty-state .cp-empty-state__icon .cp-empty-state__title\` — Estado vacío
- \`.cp-banner .cp-banner--success|warning|danger .cp-banner__message .cp-banner__close\` — Banner
- \`.cp-rating .cp-rating__star .cp-rating--readonly .cp-rating__value\` — Rating stars

## Atributos JS (data-cp-*)
- \`data-cp-modal="#id"\` → abre modal
- \`data-cp-modal-container\` → contenedor del modal
- \`data-cp-modal-close\` → cierra modal actual
- \`data-cp-tabs\` → contenedor de tabs
- \`data-cp-tab="#panel"\` → botón de tab (apunta a panel)
- \`data-cp-dropdown\` → toggle de dropdown
- \`data-cp-drawer="#id"\` → abre drawer
- \`data-cp-tooltip="texto"\` → muestra tooltip

## Temas de Proyectos
El tema se activa con \`data-theme="<proyecto>"\` en el \`<html>\`:
- \`default-apple\` — Azul Apple (#0071E3)
- \`prichelco\` — Verde (#16A34A)
- \`sir\` — Índigo (#5856D6)
- \`yateino\` — Naranja (#FF9500)
- \`rights\` — Púrpura (#AF52DE)

Dark mode: añadir clase \`dark\` al \`<html>\`.

## Bloques Disponibles

Usá \`cipline add <nombre>\` para copiar cualquiera de estos bloques a tu proyecto.

### Marketing (30 bloques)
| Nombre | Descripción |
|--------|-------------|
| hero-centered | Hero con texto centrado y CTA |
| hero-split | Hero dividido imagen y texto |
| hero-dark | Hero oscuro con gradiente |
| hero-gradient | Hero con fondo degradado |
| cta-centered | CTA centrado con botones |
| cta-split | CTA dividido en dos columnas |
| cta-banner | Banner CTA de ancho completo |
| features-3-cols | Features en tres columnas |
| features-2-cols | Features en dos columnas |
| features-icon-grid | Grid de features con íconos |
| features-tabs | Features con tabs interactivas |
| pricing-3-plans | Pricing con tres planes |
| pricing-toggle | Pricing con toggle mensual/anual |
| faq-accordion | FAQ en formato acordeón |
| faq-two-cols | FAQ en dos columnas |
| stats-row | Fila de estadísticas principales |
| stats-grid | Grid de estadísticas con íconos |
| testimonials-grid | Grid de testimonios de clientes |
| testimonials-single | Testimonio destacado único |
| testimonials-marquee | Marquee animado de testimonios |
| navbar-simple | Navbar simple con links |
| navbar-with-cta | Navbar con botón CTA |
| footer-simple | Footer minimalista |
| footer-with-links | Footer con columnas de links |
| blog-grid | Grid de artículos de blog |
| team-grid | Grid de equipo con fotos |
| logos-marquee | Marquee de logos de clientes |
| newsletter-banner | Banner de suscripción newsletter |
| open-source-cta | CTA de proyecto open-source |
| comparison-table | Tabla comparativa de planes |

### App (25 bloques)
| Nombre | Descripción |
|--------|-------------|
| dashboard-overview | Panel principal con stats y gráfica |
| stat-cards-row | Fila de tarjetas de estadísticas |
| sidebar-nav | Sidebar de navegación lateral |
| table-users | Tabla de gestión de usuarios |
| table-transactions | Tabla de transacciones |
| settings-profile | Ajustes de perfil de usuario |
| settings-notifications | Ajustes de notificaciones |
| settings-appearance | Ajustes de apariencia y tema |
| form-login | Formulario de inicio de sesión |
| form-register | Formulario de registro |
| form-contact | Formulario de contacto |
| modal-confirm | Modal de confirmación de acción |
| modal-form | Modal con formulario interno |
| empty-state-users | Estado vacío para lista de usuarios |
| empty-state-search | Estado vacío de búsqueda sin resultados |
| notifications-feed | Feed de notificaciones |
| profile-card | Tarjeta de perfil de usuario |
| activity-feed | Feed de actividad reciente |
| upload-files | Zona de carga de archivos |
| filters-panel | Panel de filtros avanzados |
| breadcrumb-actions | Breadcrumb con acciones contextuales |
| pagination-with-info | Paginación con info de resultados |
| steps-wizard | Wizard de pasos progresivos |
| inline-edit-form | Formulario de edición inline |
| command-palette | Paleta de comandos tipo Spotlight |

### Plantillas (4 plantillas)
| Nombre | Descripción |
|--------|-------------|
| template-admin-dashboard | Dashboard administrativo completo |
| template-saas-modern | Landing SaaS moderna multipágina |
| template-app-showcase | Showcase de aplicación móvil |
| template-portfolio-studio | Portfolio de estudio creativo |

## Guía Rápida
Cuando construyas una pantalla nueva, preguntá:
1. ¿Qué bloque de Cipline es más parecido? (\`cipline add <nombre>\`)
2. ¿Qué componentes CSS necesito? (usar clases \`.cp-*\`)
3. ¿Estoy usando tokens semánticos en vez de colores fijos?
`;
}

/**
 * Comando: cipline init [--theme <proyecto>]
 */
function init(args) {
  const validThemes = ['default-apple', 'prichelco', 'sir', 'yateino', 'rights'];

  // Parsear --theme
  let theme = 'default-apple';
  const themeIdx = args.indexOf('--theme');
  if (themeIdx !== -1 && args[themeIdx + 1]) {
    const requested = args[themeIdx + 1];
    if (!validThemes.includes(requested)) {
      log.err('Tema "' + requested + '" no válido.');
      console.log('  Temas disponibles: ' + validThemes.join(', '));
      console.log('');
      process.exit(1);
    }
    theme = requested;
  }

  console.log('');
  console.log(C.bold + '  ⬡  Cipline Design System v0.1.0' + C.reset);
  console.log('  Configurando tu proyecto…');
  console.log('');

  const cwd = process.cwd();

  // Verificar package.json
  const packageJsonPath = path.join(cwd, 'package.json');
  if (!fs.existsSync(packageJsonPath)) {
    log.err('No encontré package.json. Ejecutá este comando en la raíz de tu proyecto.');
    process.exit(1);
  }

  // Detectar framework y gestor
  let framework = 'desconocido';
  let packageManager = 'npm';

  try {
    const pkg = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
    const allDeps = { ...pkg.dependencies, ...pkg.devDependencies };
    if (allDeps['astro']) framework = 'astro';
    else if (allDeps['next']) framework = 'next';
    else if (allDeps['vite']) framework = 'vite';
  } catch (_) {}

  if (fs.existsSync(path.join(cwd, 'pnpm-lock.yaml'))) packageManager = 'pnpm';
  else if (fs.existsSync(path.join(cwd, 'yarn.lock'))) packageManager = 'yarn';
  else if (fs.existsSync(path.join(cwd, 'package-lock.json'))) packageManager = 'npm';

  if (framework !== 'desconocido') {
    log.info('Framework detectado: ' + C.bold + framework + C.reset);
  }
  log.info('Gestor de paquetes: ' + C.bold + packageManager + C.reset);
  log.info('Tema seleccionado: ' + C.bold + theme + C.reset);
  console.log('');

  // Crear cipline.css
  const ciplineCssPath = path.join(cwd, 'cipline.css');
  fs.writeFileSync(ciplineCssPath, generateCiplineCss(theme), 'utf8');
  log.ok('Creado: cipline.css');

  // Generar .claude/cipline-guide.md
  const claudeDir = path.join(cwd, '.claude');
  if (!fs.existsSync(claudeDir)) {
    fs.mkdirSync(claudeDir, { recursive: true });
  }
  const guidePath = path.join(claudeDir, 'cipline-guide.md');
  fs.writeFileSync(guidePath, generateCiplineGuide(), 'utf8');
  log.ok('Creado: .claude/cipline-guide.md (guía para Claude Code)');

  console.log('');

  // Instrucciones de instalación
  const installCmd = packageManager === 'pnpm'
    ? 'pnpm add @cipline/tokens @cipline/ui'
    : packageManager === 'yarn'
    ? 'yarn add @cipline/tokens @cipline/ui'
    : 'npm install @cipline/tokens @cipline/ui';

  console.log(C.bold + '  Paso 1: Instalá los paquetes' + C.reset);
  console.log('');
  console.log('  ' + C.cyan + installCmd + C.reset);
  console.log('');

  console.log(C.bold + '  Paso 2: Importá cipline.css en tu entrada principal' + C.reset);
  console.log('');

  if (framework === 'astro') {
    console.log('  ' + C.dim + '// src/layouts/Layout.astro' + C.reset);
    console.log('  ' + C.dim + "import '../cipline.css';" + C.reset);
  } else if (framework === 'next') {
    console.log('  ' + C.dim + '// app/layout.tsx  o  pages/_app.tsx' + C.reset);
    console.log('  ' + C.dim + "import '../cipline.css';" + C.reset);
  } else if (framework === 'vite') {
    console.log('  ' + C.dim + '// src/main.ts' + C.reset);
    console.log('  ' + C.dim + "import '../cipline.css';" + C.reset);
  } else {
    console.log('  ' + C.dim + "import './cipline.css'; // en tu entrada principal" + C.reset);
  }
  console.log('');

  console.log(C.bold + '  Paso 3: Activá el tema en tu HTML' + C.reset);
  console.log('');
  console.log('  ' + C.dim + '<html data-theme="' + theme + '">' + C.reset);
  console.log('  ' + C.dim + '<!-- Añadí clase "dark" para modo oscuro -->' + C.reset);
  console.log('');

  // Instrucciones Tailwind
  const tailwindConfigJs = path.join(cwd, 'tailwind.config.js');
  const tailwindConfigTs = path.join(cwd, 'tailwind.config.ts');
  const tailwindConfigMjs = path.join(cwd, 'tailwind.config.mjs');
  const hasTailwind = fs.existsSync(tailwindConfigJs) || fs.existsSync(tailwindConfigTs) || fs.existsSync(tailwindConfigMjs);

  if (hasTailwind) {
    console.log(C.bold + '  Paso 4: Agregá el preset de Cipline a Tailwind' + C.reset);
    console.log('');
    console.log('  ' + C.dim + '// tailwind.config.js' + C.reset);
    console.log('  ' + C.dim + 'export default {' + C.reset);
    console.log('  ' + C.dim + "  presets: [require('@cipline/tailwind-preset')]," + C.reset);
    console.log('  ' + C.dim + '  // ...' + C.reset);
    console.log('  ' + C.dim + '}' + C.reset);
    console.log('');
  }

  console.log(C.bold + '  Paso ' + (hasTailwind ? '5' : '4') + ': Script de Cipline Core (interactividad)' + C.reset);
  console.log('');
  console.log('  ' + C.dim + '<script src="https://cdn.cipline.dev/core@latest.js"><\/script>' + C.reset);
  console.log('');

  console.log(C.green + C.bold + '  ✓ ¡Cipline configurado!' + C.reset + ' Probá con:');
  console.log('');
  console.log('  ' + C.cyan + 'cipline list' + C.reset + '               Ver todos los bloques disponibles');
  console.log('  ' + C.cyan + 'cipline add hero-centered' + C.reset + '   Copiar un bloque al proyecto');
  console.log('');
}

/**
 * Mostrar ayuda completa
 */
function showHelp() {
  console.log('');
  console.log(C.bold + '  ⬡  Cipline CLI v0.1.0' + C.reset);
  console.log('  ' + C.dim + 'Design system tipo Shadcn — copia bloques, no instala dependencias' + C.reset);
  console.log('');
  console.log(C.bold + '  Uso:' + C.reset);
  console.log('    cipline <comando> [opciones]');
  console.log('');
  console.log(C.bold + '  Comandos:' + C.reset);
  console.log('');
  console.log('    ' + C.cyan + 'list' + C.reset + '                    Muestra el catálogo completo de bloques y plantillas');
  console.log('    ' + C.cyan + 'add <nombre>' + C.reset + '            Copia un bloque o plantilla al directorio actual');
  console.log('    ' + C.cyan + 'add <nombre> --out <ruta>' + C.reset + '  Copia a una ruta específica');
  console.log('    ' + C.cyan + 'init' + C.reset + '                    Configura Cipline en el proyecto actual');
  console.log('    ' + C.cyan + 'init --theme <tema>' + C.reset + '     Configura con un tema específico');
  console.log('    ' + C.cyan + 'help' + C.reset + '                    Muestra esta ayuda');
  console.log('');
  console.log(C.bold + '  Temas disponibles:' + C.reset);
  console.log('    default-apple  — Azul Apple (#0071E3)   ' + C.dim + '[default]' + C.reset);
  console.log('    prichelco      — Verde (#16A34A)');
  console.log('    sir            — Índigo (#5856D6)');
  console.log('    yateino        — Naranja (#FF9500)');
  console.log('    rights         — Púrpura (#AF52DE)');
  console.log('');
  console.log(C.bold + '  Ejemplos:' + C.reset);
  console.log('    ' + C.dim + 'cipline list' + C.reset);
  console.log('    ' + C.dim + 'cipline add hero-centered' + C.reset);
  console.log('    ' + C.dim + 'cipline add dashboard-overview --out src/components/' + C.reset);
  console.log('    ' + C.dim + 'cipline add template-saas-modern --out ./pages/landing.html' + C.reset);
  console.log('    ' + C.dim + 'cipline init --theme prichelco' + C.reset);
  console.log('');
}

/**
 * Punto de entrada principal
 */
async function main() {
  const args = process.argv.slice(2);
  const [cmd, ...rest] = args;

  if (!cmd || cmd === 'help' || cmd === '--help' || cmd === '-h') {
    showHelp();
  } else if (cmd === 'list' || cmd === 'ls') {
    list();
  } else if (cmd === 'add') {
    add(rest);
  } else if (cmd === 'init') {
    init(rest);
  } else {
    log.err('Comando desconocido: "' + cmd + '"');
    console.log('');
    showHelp();
    process.exit(1);
  }
}

main().catch((err) => {
  log.err(err.message);
  process.exit(1);
});
