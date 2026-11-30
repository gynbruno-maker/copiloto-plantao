#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const { openDb, saveTemplate, getTemplate, listTemplates } = require('./db');
const { listFields, fillTemplate } = require('./templates');

const USO = `Uso:
  copiloto salvar <nome> <arquivo.txt>      guarda um modelo no banco
  copiloto listar                           lista os modelos
  copiloto campos <nome>                    mostra os campos {{CAMPO}} do modelo
  copiloto gerar <nome> CAMPO=valor ...     preenche o modelo e imprime o texto

Banco: variável COPILOTO_DB (padrão: copiloto.db)`;

function main(argv) {
  const [cmd, ...args] = argv;
  const db = openDb(process.env.COPILOTO_DB || 'copiloto.db');

  switch (cmd) {
    case 'salvar': {
      const [nome, arquivo] = args;
      if (!nome || !arquivo) return console.error(USO), 1;
      saveTemplate(db, nome, fs.readFileSync(arquivo, 'utf8'));
      console.log(`Modelo "${nome}" salvo.`);
      return 0;
    }
    case 'listar':
      listTemplates(db).forEach((n) => console.log(n));
      return 0;
    case 'campos': {
      const t = getTemplate(db, args[0]);
      if (t == null) return console.error('Modelo não encontrado.'), 1;
      listFields(t).forEach((c) => console.log(c));
      return 0;
    }
    case 'gerar': {
      const [nome, ...pares] = args;
      const t = getTemplate(db, nome);
      if (t == null) return console.error('Modelo não encontrado.'), 1;
      const values = Object.fromEntries(
        pares.map((p) => {
          const i = p.indexOf('=');
          return [p.slice(0, i), p.slice(i + 1)];
        }),
      );
      const { text, missing } = fillTemplate(t, values);
      console.log(text);
      if (missing.length) {
        console.error(`Atenção: campos sem valor: ${missing.join(', ')}`);
        return 2;
      }
      return 0;
    }
    default:
      console.error(USO);
      return cmd ? 1 : 0;
  }
}

process.exitCode = main(process.argv.slice(2));
