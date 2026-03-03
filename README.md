# Design Systems Benchmark Repository

Repositorio de benchmarks de Design Systems reais, documentando tokens, componentes e prototipos funcionais.

## Projetos

### C6 Bank WebBanking
- **Design System:** [`benchmarks/c6-bank/design-system/index.html`](benchmarks/c6-bank/design-system/index.html)
- **Prototipo Funcional:** [`benchmarks/c6-bank/prototype/index.html`](benchmarks/c6-bank/prototype/index.html)

## Estrutura

```
design-systems/
├── README.md
├── PLAN.md
└── benchmarks/
    └── c6-bank/
        ├── README.md
        ├── assets/screenshots/
        ├── design-system/
        │   ├── index.html        # Design System (tokens + componentes)
        │   └── tokens.json       # Tokens exportaveis
        └── prototype/
            ├── index.html        # Prototipo SPA
            ├── css/
            │   ├── tokens.css
            │   ├── components.css
            │   ├── layout.css
            │   └── pages.css
            └── js/
                └── app.js
```

## Como usar

1. Clone o repositorio
2. Abra qualquer `index.html` diretamente no navegador
3. Nao requer build, servidor ou dependencias externas
