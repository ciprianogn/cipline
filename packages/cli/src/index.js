#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { execSync } from 'child_process';

// Colores ANSI
const C = {
  reset: '\x1b[0m',
  bold: '\x1b[1m',
  dim: '\x1b[2m',
  green: '\x1b[32m',
  blue: '\x1b[34m',
  yellow: '\x1b[33m',
  red: '\x1b[31m',
  cyan: '\x1b[36m'
};

// Helpers de log
const log = {
  ok: (m) => console.log(C.green + '✓' + C.reset + ' ' + m),
  info: (m) => console.log(C.blue + 'ℹ' + C.reset + ' ' + m),
  warn: (m) => console.log(C.yellow + '⚠' + C.reset + ' ' + m),
  err: (m) => console.error(C.red + '✗' + C.reset + ' ' + m)
};

// Catálogo de snippets
const SNIPPETS = {
  'btn-primary': `<button class="cp-btn cp-btn--primary">Acción</button>`,
  'btn-group': `<div class="cp-btn-group">
  <button class="cp-btn cp-btn--secondary">Anterior</button>
  <button class="cp-btn cp-btn--secondary">1</button>
  <button class="cp-btn cp-btn--primary">2</button>
  <button class="cp-btn cp-btn--secondary">Siguiente</button>
</div>`,
  'card': `<div class="cp-card cp-card--elevated">
  <div class="cp-card__header">
    <h3 style="margin:0;font-size:1rem;font-weight:600;">Título de tarjeta</h3>
  </div>
  <div class="cp-card__body">
    <p style="margin:0;color:var(--cp-label-secondary);">Contenido de la tarjeta.</p>
  </div>
  <div class="cp-card__footer">
    <button class="cp-btn cp-btn--primary cp-btn--sm">Acción</button>
  </div>
</div>`,
  'input': `<div class="cp-input-wrap">
  <label class="cp-input-label" for="campo">Etiqueta</label>
  <input class="cp-input" id="campo" type="text" placeholder="Placeholder…" />
  <span class="cp-input-hint">Texto de ayuda opcional.</span>
</div>`,
  'switch': `<label class="cp-switch">
  <input type="checkbox" role="switch" />
  <div class="cp-switch__track"><div class="cp-switch__thumb"></div></div>
  <span class="cp-switch__label">Activar función</span>
</label>`,
  'modal': `<!-- Trigger -->
<button class="cp-btn cp-btn--primary" data-cp-modal="#mi-modal">Abrir modal</button>

<!-- Modal -->
<div id="mi-modal" data-cp-modal-container hidden aria-modal="true" role="dialog" aria-labelledby="modal-title">
  <div class="cp-modal-backdrop">
    <div class="cp-modal">
      <div class="cp-modal__header">
        <h2 class="cp-modal__title" id="modal-title">Título del modal</h2>
        <button class="cp-icon-btn" data-cp-modal-close aria-label="Cerrar">✕</button>
      </div>
      <div class="cp-modal__body">
        <p style="color:var(--cp-label-secondary);margin:0;">Contenido del modal aquí.</p>
      </div>
      <div class="cp-modal__footer">
        <button class="cp-btn cp-btn--ghost" data-cp-modal-close>Cancelar</button>
        <button class="cp-btn cp-btn--primary">Confirmar</button>
      </div>
    </div>
  </div>
</div>`,
  'alert-success': `<div class="cp-alert cp-alert--success" role="alert">
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
  <div class="cp-alert__content">
    <div class="cp-alert__title">¡Éxito!</div>
    <div class="cp-alert__message">La operación se completó correctamente.</div>
  </div>
</div>`,
  'stat': `<div class="cp-stat">
  <div class="cp-stat__label">Usuarios activos</div>
  <div class="cp-stat__value">12,841</div>
  <div class="cp-stat__change cp-stat__change--up">↑ 12% este mes</div>
</div>`,
  'navbar': `<nav class="cp-navbar">
  <a href="/" class="cp-navbar__brand">Mi App</a>
  <div class="cp-navbar__nav">
    <a href="/" class="cp-navbar__link" aria-current="page">Inicio</a>
    <a href="/docs" class="cp-navbar__link">Docs</a>
    <a href="/blog" class="cp-navbar__link">Blog</a>
  </div>
  <div class="cp-navbar__actions">
    <button class="cp-btn cp-btn--primary cp-btn--sm">Empezar</button>
  </div>
</nav>`,
  'hero': `<section style="padding:80px 24px;text-align:center;max-width:900px;margin:0 auto;">
  <div style="display:inline-flex;align-items:center;gap:8px;padding:4px 16px;border-radius:999px;background:var(--cp-tint-soft);color:var(--cp-tint-primary);font-size:0.8125rem;font-weight:500;margin-bottom:24px;">
    Nueva versión disponible
  </div>
  <h1 style="font-size:clamp(2.5rem,6vw,4rem);font-weight:800;color:var(--cp-label-primary);margin:0 0 16px;letter-spacing:-0.03em;line-height:1.1;">
    Tu producto, con la estética de Apple
  </h1>
  <p style="font-size:1.125rem;color:var(--cp-label-secondary);max-width:50ch;margin:0 auto 32px;">
    Cipline te da los componentes que necesitás para lanzar más rápido.
  </p>
  <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
    <button class="cp-btn cp-btn--primary cp-btn--lg">Comenzar gratis</button>
    <button class="cp-btn cp-btn--secondary cp-btn--lg">Ver demo</button>
  </div>
</section>`
};

/**
 * Comando: cipline init
 * Inicializa un proyecto con Cipline
 */
async function init() {
  console.log('');
  console.log(C.bold + '  ⬡  Cipline Design System v0.1.0' + C.reset);
  console.log('  Configurando tu proyecto…');
  console.log('');

  const cwd = process.cwd();

  // Verificar que existe package.json
  const packageJsonPath = path.join(cwd, 'package.json');
  if (!fs.existsSync(packageJsonPath)) {
    log.err('No encontré package.json. Ejecutá este comando en la raíz de tu proyecto.');
    process.exit(1);
  }

  // Detectar si existe Tailwind
  const tailwindConfigJs = path.join(cwd, 'tailwind.config.js');
  const tailwindConfigTs = path.join(cwd, 'tailwind.config.ts');
  const hasTailwind = fs.existsSync(tailwindConfigJs) || fs.existsSync(tailwindConfigTs);

  // Crear cipline.css
  const ciplineCssContent = `/* Cipline — Importaciones del design system */
@import "@cipline/tokens/src/index.css";
@import "@cipline/ui/src/index.css";

/* Tema del proyecto (descomentá el que corresponda) */
/* @import "@cipline/tokens/src/themes/prichelco.css"; */
/* @import "@cipline/tokens/src/themes/sir.css"; */
/* @import "@cipline/tokens/src/themes/yateino.css"; */
/* @import "@cipline/tokens/src/themes/rights.css"; */
`;

  const ciplineCssPath = path.join(cwd, 'cipline.css');
  fs.writeFileSync(ciplineCssPath, ciplineCssContent, 'utf8');
  log.ok('Creado: cipline.css');

  // Instrucciones
  console.log('');
  if (hasTailwind) {
    log.info('Detecté Tailwind configurado en tu proyecto.');
    console.log('  Agregá este preset a tu ' + C.bold + 'tailwind.config.js' + C.reset + ':');
    console.log('');
    console.log('  ' + C.dim + 'module.exports = {' + C.reset);
    console.log('    ' + C.dim + 'presets: [@cipline/tailwind-preset],' + C.reset);
    console.log('    ' + C.dim + '// ...' + C.reset);
    console.log('  ' + C.dim + '}' + C.reset);
    console.log('');
  }

  log.info('Importá @cipline/core en tu proyecto:');
  console.log('');
  console.log('  ' + C.dim + '<script src="https://cdn.cipline.dev/core@latest.js"><\/script>' + C.reset);
  console.log('');

  log.ok('¡Cipline listo! Importá cipline.css en tu entrada principal.');
  console.log('');
}

/**
 * Comando: cipline add <name>
 * Agrega un snippet al proyecto
 */
async function add(args) {
  const name = args[0];

  if (!name) {
    log.info('Snippets disponibles:');
    console.log('');
    Object.keys(SNIPPETS).forEach((key) => {
      console.log('  ' + C.cyan + key + C.reset);
    });
    console.log('');
    console.log('  Uso: ' + C.dim + 'cipline add <nombre>' + C.reset);
    console.log('');
    return;
  }

  if (!SNIPPETS[name]) {
    log.err('Snippet "' + name + '" no encontrado.');
    console.log('');
    log.info('Snippets disponibles:');
    console.log('');
    Object.keys(SNIPPETS).forEach((key) => {
      console.log('  ' + C.cyan + key + C.reset);
    });
    console.log('');
    process.exit(1);
  }

  const cwd = process.cwd();
  const fileName = name + '.html';
  const filePath = path.join(cwd, fileName);

  fs.writeFileSync(filePath, SNIPPETS[name], 'utf8');
  log.ok('Snippet creado: ' + fileName);
  log.info('Importá @cipline/tokens y @cipline/ui en tu CSS para que funcione.');
  console.log('');
}

/**
 * Mostrar ayuda
 */
function showHelp() {
  console.log('');
  console.log(C.bold + 'Cipline CLI v0.1.0' + C.reset);
  console.log('');
  console.log(C.bold + 'Uso:' + C.reset);
  console.log('  cipline <comando> [opciones]');
  console.log('');
  console.log(C.bold + 'Comandos:' + C.reset);
  console.log('  ' + C.cyan + 'init' + C.reset + '        Inicializar un proyecto');
  console.log('  ' + C.cyan + 'add <name>' + C.reset + '   Agregar un snippet');
  console.log('  ' + C.cyan + 'help' + C.reset + '        Mostrar esta ayuda');
  console.log('');
  console.log(C.bold + 'Ejemplos:' + C.reset);
  console.log('  ' + C.dim + 'cipline init' + C.reset);
  console.log('  ' + C.dim + 'cipline add btn-primary' + C.reset);
  console.log('  ' + C.dim + 'cipline add' + C.reset + ' (lista todos los snippets)');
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
  } else if (cmd === 'init') {
    await init();
  } else if (cmd === 'add') {
    await add(rest);
  } else {
    log.err('Comando desconocido: ' + cmd);
    console.log('');
    showHelp();
    process.exit(1);
  }
}

main().catch((err) => {
  log.err(err.message);
  process.exit(1);
});
