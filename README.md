# Extrator de Texto OCR

Aplicação web para extrair texto de imagens e arquivos PDF diretamente no navegador, com ferramentas integradas de formatação e limpeza de texto.

## Funcionalidades

- **Extração de texto em imagens (OCR):** reconhecimento de texto em português e inglês utilizando [Tesseract.js](https://tesseract.projectnaptha.com/).
- **Extração de texto em PDFs:** leitura e extração de texto página a página com preservação básica de layout via [PDF.js](https://mozilla.github.io/pdf.js/).
- **Processamento no navegador:** todo o processamento é feito localmente no cliente, sem necessidade de servidor ou envio de arquivos para APIs externas.
- **Múltiplos arquivos:** suporte ao envio em lote com barra de miniaturas para alternar entre os documentos no workspace.
- **Ferramentas de edição rápida:** aplique transformações no texto completo ou apenas no trecho selecionado:
  - `MAIÚSCULAS`, `minúsculas`, `Primeira Letra Maiúscula` e `Formato de frase`
  - Remoção de quebras de linha e limpeza de espaços extras
  - Cópia rápida para a área de transferência

## Tecnologias

- **React 19** + **TypeScript**
- **Vite**
- **Tesseract.js** (`5.1.0`)
- **PDF.js** (`4.0.379`)

## Como executar localmente

**Pré-requisitos:** Node.js instalado.

1. Instale as dependências:
   ```bash
   npm install
   ```

2. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

3. Para gerar a versão de produção:
   ```bash
   npm run build
   ```

## Estrutura do projeto

```text
├── components/
│   ├── FileUpload.tsx       # Área de upload de imagens e PDFs
│   ├── Workspace.tsx        # Editor e visualização dos arquivos carregados
│   ├── TextTools.tsx        # Ferramentas de formatação e limpeza de texto
│   ├── ThumbnailStrip.tsx   # Navegação entre múltiplos arquivos
│   └── Icons.tsx            # Ícones SVG da interface
├── services/
│   └── ocr.ts               # Lógica de extração via Tesseract.js e PDF.js
├── utils/
│   └── fileUtils.ts         # Utilitários de conversão e geração de IDs
├── App.tsx                  # Componente principal e controle de estado
└── types.ts                 # Definições de tipos TypeScript
```
