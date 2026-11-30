'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { listFields, fillTemplate, openDb, saveTemplate, getTemplate, listTemplates } = require('../src');

test('listFields encontra campos únicos', () => {
  assert.deepEqual(listFields('A {{X}} B {{ Y }} C {{X}}').sort(), ['X', 'Y']);
});

test('fillTemplate substitui e reporta campos faltantes', () => {
  const r = fillTemplate('Olá {{NOME}}, item {{ITEM}}', { NOME: 'Fulano' });
  assert.equal(r.text, 'Olá Fulano, item {{ITEM}}');
  assert.deepEqual(r.missing, ['ITEM']);
});

test('fillTemplate aceita valor vazio, mas não null', () => {
  assert.equal(fillTemplate('[{{A}}]', { A: '' }).text, '[]');
  assert.deepEqual(fillTemplate('[{{A}}]', { A: null }).missing, ['A']);
});

test('banco: salvar, atualizar, ler e listar modelos', () => {
  const db = openDb(':memory:');
  saveTemplate(db, 'exemplo', 'v1 {{A}}');
  saveTemplate(db, 'exemplo', 'v2 {{A}}');
  assert.equal(getTemplate(db, 'exemplo'), 'v2 {{A}}');
  assert.deepEqual(listTemplates(db), ['exemplo']);
  assert.equal(getTemplate(db, 'nao-existe'), null);
});
