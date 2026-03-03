# Plano de Implementacao - Design Systems Benchmark Repository

## Estrutura do Repositorio

```
design-systems/
├── README.md                          # README principal do repositorio
├── benchmarks/
│   └── c6-bank/
│       ├── README.md                  # README do projeto C6 Bank
│       ├── assets/
│       │   └── screenshots/           # Screenshots de referencia
│       ├── design-system/
│       │   ├── index.html             # Design System completo (tokens + componentes)
│       │   └── tokens.json            # Tokens em JSON exportavel
│       └── prototype/
│           ├── index.html             # Prototipo funcional (SPA com navegacao)
│           ├── css/
│           │   ├── tokens.css         # CSS variables (tokens)
│           │   ├── components.css     # Estilos dos componentes
│           │   ├── layout.css         # Sidebar, topbar, grid layout
│           │   └── pages.css          # Estilos especificos de cada tela
│           └── js/
│               └── app.js             # Navegacao SPA + interacoes
```

## Telas do Prototipo (13 telas identificadas)

1. **Login** - Tela de boas-vindas com foto + botoes "Acessar conta" / "Entrar com outra conta"
2. **Senha** - Teclado embaralhado (5ou9, 0ou6, 8ou1, 7ou4, 2ou3) + "Entrar"
3. **Codigo Seguranca** - Input 6 digitos + "Confirmar" amarelo + info Locais Seguros
4. **Inicio** - Dashboard com Para voce, Extrato resumo, Cartao, painel Pix, painel Pagamentos
5. **Extrato** - Tabs moeda (Real/Dolar/Euro/Atomos), filtros, lista lancamentos, painel Analise
6. **Pix** - Stepper (Favorecido>Detalhes>Comprovante), lista favorecidos, submenu expandido
7. **Transferir** - Toggle PIX/TED, valor, data, descricao, resumo saldo, dados destinatario
8. **Pagar** - Pill tabs (Boletos/Pix Copia e Cola/DARF), campo codigo barras
9. **Cartoes** - Visual cartao, timeline, fatura aberta, acoes (Baixar fatura, Limites, Ver senha)
10. **C6 Invest** - Tabs Brasil/Global, Meus Investimentos, Home Broker, Recomendados
11. **C6 Pay** - Submenu (Gestao, Link pagamento, Minhas vendas, Meus recebiveis)
12. **Cobrar / QR Code** - "Qual valor voce quer receber?" + form
13. **Seguranca** - Placeholder

## Etapas de Execucao

### Etapa 1 - Setup Git e Estrutura
- Criar branch `main` com commit inicial
- Criar gitflow: `main` → `develop` → `feature/c6-bank`
- Criar estrutura de diretorios
- Criar README principal + README do C6 Bank

### Etapa 2 - Design System (design-system/index.html)
- Migrar e aprimorar o c6-design-system.html existente
- Extrair tokens.json
- Documentar todos componentes com exemplos interativos

### Etapa 3 - Prototipo Funcional (prototype/)
- CSS modular (tokens, components, layout, pages)
- SPA com navegacao via sidebar (JS vanilla)
- Cada item do menu renderiza a tela correspondente
- Fluxo: Login → Senha → Codigo → Dashboard (com sidebar)

### Etapa 4 - Commits e Merge
- Commit na feature branch
- Merge para develop
