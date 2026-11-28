# 🌱 Agrotech · Fase 7

Plataforma web de gestão de plantações para pequenos produtores, desenvolvida em **React** para o PBL Agrotech.

- **Site no ar:** https://agro-tech-lime.vercel.app
- **Vídeo pitch:** https://youtu.be/5iFmegMa__0

## Funcionalidades

- **Catálogo de Culturas:** busca, filtro por categoria e previsão de colheita.
- **Gestão de Plantações** (criada na Fase 6): cadastro, edição e exclusão, status automático, barra de progresso do ciclo, registro de colheita, filtros e controle da área disponível. Os dados ficam salvos no navegador.
- **Água e Sustentabilidade** (nova na Fase 7):
  - calcula a água que cada plantação precisa no ciclo inteiro pela **integral** da curva de consumo `ETc(t) = ETo · Kc(t)` (método FAO-56), resolvida pela **regra dos trapézios** e conferida pelo cálculo exato por áreas;
  - mostra quanto já foi consumido e quanto falta, com gráfico SVG da curva (a área sob a curva é a integral);
  - simulador de evaporação (ETo) e de sistema de irrigação (gotejamento, aspersão e sulco), com a economia de água de cada troca;
  - dicas de manejo sustentável em um acordeão animado com **jQuery**;
  - exportação do relatório em JSON, que pode ser processado pelo script em **Python** (`scripts/relatorio_hidrico.py`).
- **Home com storytelling:** a história do produtor (problema → virada → resultado) e o vídeo pitch.

## Conteúdos da Fase 7 aplicados

| Conteúdo | Onde está no projeto |
|---|---|
| Front-end (React) | todo o site: componentes, hooks, rotas |
| jQuery | `src/components/DicasSustentaveis.jsx` |
| Cálculo de integrais | `src/utils/integral.js`, `src/models/CurvaHidrica.js` |
| Modelagem de dados | classes em `src/models/` e relatório JSON exportado |
| Python | `scripts/relatorio_hidrico.py` |
| Diagramas | `docs/` (diagramas de classes UML) |
| Experiência do usuário | simulador interativo, gráfico, feedbacks, acessibilidade e layout responsivo |
| Storytelling | seção "A história do Seu João" na Home e roteiro do pitch |
| Sustentabilidade | página Água e Sustentabilidade |

## Tecnologias

React · Vite · React Router · JavaScript (POO com classes) · jQuery · Python · localStorage · PlantUML · Vercel

## Estrutura

```
src/
├── components/   componentes reutilizáveis (Header, Footer, cards, formulário, gráfico, acordeão)
├── data/         configurações e dados iniciais
├── hooks/        hook customizado useProdutor (estado + persistência)
├── models/       classes do domínio (Cultura, Plantacao, CurvaHidrica, SistemaIrrigacao…)
├── pages/        páginas da aplicação
└── utils/        funções de datas, integral numérica e YouTube
scripts/          relatório hídrico em Python
docs/             diagramas de classes UML (PNG, SVG e fonte PlantUML)
```

## Como executar

```bash
npm install
npm run dev
```

Relatório em Python (depois de clicar em "Exportar relatório" no site):

```bash
python scripts/relatorio_hidrico.py agrotech-relatorio-hidrico-AAAA-MM-DD.json
```

## Autoria

Ana Carolina Ramalho de Matos · PBL Agrotech, Fase 7