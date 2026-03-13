# RankFlow - Product Requirements Document

## Informações do Projeto
- **Nome:** RankFlow
- **Descrição:** Sistema de Gestão para Google Empresas
- **Stack:** React + Tailwind + Shadcn UI | FastAPI | MongoDB
- **Versão:** 1.6.0
- **Última Atualização:** 13/03/2026

---

## Problem Statement Original
Sistema de gestão para agências de marketing digital que gerenciam perfis de clientes no Google Empresas, com CRM, gestão de clientes, agenda de tarefas, controle financeiro e painel administrativo.

---

## User Personas

### 1. Gestor de Marketing
- Gerencia múltiplos clientes de Google Empresas
- Precisa de CRM para acompanhar leads
- Executa checklist de onboarding para novos clientes
- Monitora tarefas semanais recorrentes

### 2. Super Admin
- Gerencia todos os usuários do sistema
- Acessa logs de auditoria
- Pode impersonar usuários para suporte

---

## Core Requirements (Estáticos)

### Autenticação
- [x] Login com email/senha
- [x] Registro de novos usuários
- [x] JWT Token (24h)
- [x] Roles: USER, ADMIN, SUPER_ADMIN

### CRM (Oportunidades)
- [x] Pipeline de leads (6 estágios)
- [x] Conversão lead → cliente com escolha de plano
- [x] Modal pergunta plano ao fechar lead
- [x] Registro financeiro automático na conversão
- [x] Campo tipo_servico (4 opções)

### Clientes
- [x] Campo "plan": unico | recorrente
- [x] Campo "tipo_servico": otimizacao_perfil, recorrente, unico, outros_servicos
- [x] Separação por plano na interface
- [x] Checklist de onboarding (12 etapas) - exceto outros_servicos
- [x] Checklist semanal automático (apenas recorrentes)
- [x] Registro financeiro automático ao criar cliente com valor > 0

### Agenda
- [x] Tarefas/Compromissos com data E HORÁRIO
- [x] Tipos: Onboarding, Recorrente, Follow-up, Outro
- [x] Vinculação com cliente ou lead
- [x] Ordenação por data ASC, horário ASC

### Financeiro
- [x] Pagamentos vinculados a clientes
- [x] Tipos: Pontual e Recorrente
- [x] Registro automático na conversão de leads
- [x] Registro automático ao criar cliente direto

### Dashboard (Painel)
- [x] Meta do Mês (1º lugar)
- [x] Compromissos do dia com destaque visual (2º lugar)
- [x] Cards de estatísticas
- [x] Indicadores Operacionais
- [x] Interface traduzida PT-BR

### Admin Master
- [x] Gestão de usuários
- [x] Logs de auditoria
- [x] Impersonação

---

## What's Been Implemented

### 13/03/2026 - Correção Global v1.6.0
1. ✅ **Ordenação de Tarefas** - due_date ASC, due_time ASC
2. ✅ **Financeiro Automático** - Cliente direto com valor cria registro
3. ✅ **Campo tipo_servico** - Em leads e clientes (4 opções)
4. ✅ **Lógica outros_servicos** - NÃO cria checklist
5. ✅ **Dashboard Reorganizado** - Compromissos em destaque após Meta
6. ✅ **FAB Mobile** - Botão flutuante no CRM

### 09/03/2026 - Melhorias de Usabilidade (v1.5.0)
1. ✅ Agenda com Horário - Campo HH:MM
2. ✅ Visualização Melhorada - Horário + Título + Cliente
3. ✅ Conversão Lead → Financeiro
4. ✅ Ordem de Campos - Empresa primeiro
5. ✅ Tradução PT-BR completa

### 08/03/2026 - Cobrança Stripe + Dashboard (v1.4.0)
1. ✅ Cobrança com Stripe Checkout
2. ✅ Dashboard com 4 indicadores operacionais

---

## Arquivos Modificados (v1.6.0)

### Backend
- `/app/backend/server.py`
  - LeadCreate/LeadResponse: campo tipo_servico
  - ClientCreate/ClientResponse: campo tipo_servico  
  - POST /clients: registro financeiro automático
  - POST /leads/{id}/convert: usa tipo_servico, lógica outros_servicos
  - GET /tasks: ordenação due_date+due_time

### Frontend
- `/app/frontend/src/pages/DashboardPage.js` - Reorganização visual
- `/app/frontend/src/pages/CRMPage.js` - Campo tipo_servico
- `/app/frontend/src/pages/ClientsPage.js` - Campo tipo_servico

---

## Prioritized Backlog

### P0 - Concluído
- [x] Todas as correções solicitadas implementadas

### P1 - Próximas Features
- [ ] Drag and drop no Kanban
- [ ] Notificações de lembretes
- [ ] Relatórios em PDF
- [ ] Filtros avançados por período

### P2 - Futuro
- [ ] Integração com Google Calendar
- [ ] Multi-usuário/equipes
- [ ] Dashboard com gráficos avançados
- [ ] Importação de leads via CSV
- [ ] Integração com WhatsApp Business API

---

## Credenciais de Acesso
- **Admin:** admin@rankflow.com / admin123456

---

*Documento atualizado em 13/03/2026*
