# GENESIS 06 — ADVANCED CONTROL CENTER

## Objetivo
Expandir a experiência da interface WELEMA MINING sem alterar o servidor,
as portas ou as rotas existentes.

## Componentes
- `frontend/src/activity-log.js`: registo de atividades da sessão em memória.
- `frontend/src/control-center.js`: painel com resumo, atividades e integridade visual.
- `frontend/src/keyboard-shortcuts.js`: atalhos Alt+1 até Alt+7.
- `frontend/src/accessibility.js`: melhorias de acessibilidade.
- `frontend/src/data-visualization.js`: visualização SVG de séries numéricas fornecidas.
- `frontend/src/refresh-indicator.js`: indicador de atualização da interface.
- `frontend/identity/global.css`: estilos do centro de controlo.

## Atalhos
Alt+1 Overview
Alt+2 Mining
Alt+3 Main Power
Alt+4 Bitcoin
Alt+5 Wallet
Alt+6 Market
Alt+7 Settings

## Integridade dos dados
O painel não inventa hashrate, saldo, cotação ou sincronização.
Os registos de atividade existem apenas durante a sessão atual.

## Preservação
- Sete rotas originais preservadas.
- Servidor local não alterado.
- Portas originais preservadas.
- Nenhuma mineração real declarada nesta etapa.
