'use strict';

const { DatabaseSync } = require('node:sqlite');

/** Abre (ou cria) o banco SQLite e garante o esquema mínimo. */
function openDb(file = 'copiloto.db') {
  const db = new DatabaseSync(file);
  db.exec(`
    CREATE TABLE IF NOT EXISTS modelos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL UNIQUE,
      conteudo TEXT NOT NULL,
      atualizado_em TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);
  return db;
}

function saveTemplate(db, nome, conteudo) {
  db.prepare(`
    INSERT INTO modelos (nome, conteudo) VALUES (?, ?)
    ON CONFLICT(nome) DO UPDATE SET conteudo = excluded.conteudo,
                                    atualizado_em = datetime('now')
  `).run(nome, conteudo);
}

function getTemplate(db, nome) {
  const row = db.prepare('SELECT conteudo FROM modelos WHERE nome = ?').get(nome);
  return row ? row.conteudo : null;
}

function listTemplates(db) {
  return db.prepare('SELECT nome FROM modelos ORDER BY nome').all().map((r) => r.nome);
}

module.exports = { openDb, saveTemplate, getTemplate, listTemplates };
