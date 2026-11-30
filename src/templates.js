'use strict';

const PLACEHOLDER = /\{\{\s*([A-Z0-9_]+)\s*\}\}/g;

/** Lista os campos {{CAMPO}} presentes em um texto de modelo. */
function listFields(template) {
  const found = new Set();
  for (const m of template.matchAll(PLACEHOLDER)) found.add(m[1]);
  return [...found];
}

/**
 * Substitui os campos {{CAMPO}} pelos valores informados.
 * Campos sem valor são mantidos e reportados em `missing`,
 * para que nenhum documento seja gerado "em silêncio" incompleto.
 */
function fillTemplate(template, values = {}) {
  const missing = new Set();
  const text = template.replace(PLACEHOLDER, (whole, name) => {
    if (Object.prototype.hasOwnProperty.call(values, name) && values[name] != null) {
      return String(values[name]);
    }
    missing.add(name);
    return whole;
  });
  return { text, missing: [...missing] };
}

module.exports = { listFields, fillTemplate };
