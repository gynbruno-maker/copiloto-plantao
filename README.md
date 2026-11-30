# Copiloto do Plantão

Ferramenta em Node.js para automatizar o preenchimento de modelos de documentos em rotinas de escrivania, reduzindo trabalho repetitivo e padronizando o texto produzido durante os plantões.

Autor e mantenedor: Bruno Pinheiro Diógenes.

> **Estado do repositório:** esta é a primeira publicação aberta do projeto (v0.1.0). Ela contém apenas o núcleo genérico (banco de dados e motor de modelos). A versão de uso diário do autor é mantida em separado e contém integrações e dados que não são publicados aqui.

## O que faz

- Guarda modelos de texto em um banco **SQLite**.
- Preenche campos no formato `{{CAMPO}}` com os valores informados.
- Avisa quando algum campo ficou sem valor, para que nenhum documento saia incompleto sem aviso.

## Requisitos

- Node.js **22.13 ou superior** (usa o módulo nativo `node:sqlite`; sem dependências externas).

## Uso

```bash
echo "Despacho referente ao procedimento {{NUMERO}}, de {{DATA}}." > modelo.txt

node src/cli.js salvar despacho-exemplo modelo.txt
node src/cli.js campos despacho-exemplo
node src/cli.js gerar despacho-exemplo NUMERO=0001 DATA=01/12/2026
```

Use `COPILOTO_DB=/caminho/arquivo.db` para escolher o arquivo do banco.

## Testes

```bash
npm test
```

## Privacidade

Este projeto lida com rotinas policiais. **Não publique dados reais** (nomes, números de procedimento, bancos de dados ou modelos com informações de casos). O `.gitignore` já exclui bancos `.db`/`.sqlite`, backups e arquivos `.odt`.

## Licença

[MIT](LICENSE)
