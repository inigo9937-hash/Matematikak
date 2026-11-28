#!/usr/bin/env node
'use strict';
/* ==========================================================================
   SCRIPT DEL «RELOJ MENSUAL» DE GITHUB ACTIONS (scripts/renew-month.js)
   Uso:
     node scripts/renew-month.js                  -> Renueva al mes UTC actual
     node scripts/renew-month.js --period 2026-12 -> Renueva a un mes concreto
   Genera y valida matemáticamente js/monthly-pack.js (24 retos: 8 Bajo,
   8 Medio, 8 Alto en ES · EU · EN) y recompila index.html automáticamente.
   ========================================================================== */

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const MonthlyEngine = require('../js/monthly-engine.js');

const ROOT = path.resolve(__dirname, '..');

function getRequestedPeriod() {
  const args = process.argv.slice(2);
  const idx = args.indexOf('--period');
  if (idx !== -1 && args[idx + 1]) return args[idx + 1].trim();
  if (process.env.MONTHLY_PERIOD && process.env.MONTHLY_PERIOD.trim()) {
    return process.env.MONTHLY_PERIOD.trim();
  }
  const now = new Date();
  return `${now.getUTCFullYear()}-${String(now.getUTCMonth() + 1).padStart(2, '0')}`;
}

function validatePack(pack) {
  const langs = ['es', 'eu', 'en'];
  const lvls = ['bajo', 'medio', 'alto'];
  if (!pack || !pack.meta || !pack.levels) {
    throw new Error('Pack mensual inválido: falta meta o levels.');
  }
  for (const lvl of lvls) {
    const arr = pack.levels[lvl];
    if (!Array.isArray(arr) || arr.length !== 8) {
      throw new Error(`El nivel ${lvl} debe tener exactamente 8 retos mensuales (tiene ${arr ? arr.length : 0}).`);
    }
    arr.forEach((q, idx) => {
      for (const l of langs) {
        if (!q.text || !q.text[l]) throw new Error(`Falta texto (${l}) en ${lvl}[${idx}]`);
        if (!q.hint || !q.hint[l]) throw new Error(`Falta pista (${l}) en ${lvl}[${idx}]`);
        if (!q.explain || !q.explain[l]) throw new Error(`Falta explicación (${l}) en ${lvl}[${idx}]`);
      }
      if (q.kind === 'choice') {
        if (typeof q.answerIndex !== 'number' || q.answerIndex < 0 || q.answerIndex >= q.options.length) {
          throw new Error(`answerIndex fuera de rango en ${lvl}[${idx}]`);
        }
        const setEs = new Set(q.options.map(o => o.es));
        if (setEs.size < 3) {
          throw new Error(`Opciones duplicadas en ${lvl}[${idx}]`);
        }
      } else if (q.kind === 'series') {
        if (!Array.isArray(q.sequence) || !q.sequence.some(s => s.missing)) {
          throw new Error(`Serie sin hueco en ${lvl}[${idx}]`);
        }
      }
    });
  }
}

const rawPeriod = getRequestedPeriod();
const pack = MonthlyEngine.buildFullPack(rawPeriod);
validatePack(pack);

const outJs = `'use strict';
/* ==========================================================================
   PAQUETE MENSUAL AUTOGENERADO POR EL RELOJ DE GITHUB ACTIONS
   Periodo estampado: ${pack.meta.period} (${pack.meta.monthName.es} / ${pack.meta.monthName.eu} / ${pack.meta.monthName.en})
   Para renovar manualmente: node scripts/renew-month.js --period YYYY-MM
   ========================================================================== */

window.MONTHLY_STAMPED_PERIOD = ${JSON.stringify(pack.meta.period)};
window.MONTHLY_STAMPED_PACK = ${JSON.stringify(pack, null, 2)};
`;

const targetPath = path.join(ROOT, 'js/monthly-pack.js');
fs.writeFileSync(targetPath, outJs, 'utf8');
console.log(`✅ Pack mensual generado y validado: ${pack.meta.period} — ${pack.meta.title.es} (24 actividades ES/EU/EN)`);

execFileSync(process.execPath, [path.join(ROOT, 'scripts/build.js')], { stdio: 'inherit' });
