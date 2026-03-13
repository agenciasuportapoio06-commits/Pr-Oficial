# RankFlow - Product Requirements Document

## Informações do Projeto
- **Nome:** RankFlow
- **Descrição:** Sistema de Gestão para Google Empresas
- **Stack:** React + Tailwind + Shadcn UI | FastAPI | MongoDB
- **Versão:** 1.5.0
- **Última Atualização:** 09/03/2026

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

### Clientes
- [x] Campo "plan": unico | recorrente
- [x] Separação por plano na interface
- [x] Checklist de onboarding (12 etapas) - igual para todos
- [x] Checklist semanal automático (apenas recorrentes)
- [x] Tarefas do cliente separadas da Agenda

### Agenda
- [x] Tarefas/Compromissos com data E HORÁRIO
- [x] Tipos: Onboarding, Recorrente, Follow-up, Outro
- [x] Vinculação com cliente ou lead
- [x] Visualização clara: Horário + Título + Cliente

### Financeiro
- [x] Pagamentos vinculados a clientes
- [x] Tipos: Pontual e Recorrente
- [x] Registro automático na conversão de leads

### Dashboard (Painel)
- [x] Compromissos do dia (com horário e cliente)
- [x] Contagem de clientes
- [x] Alertas (leads parados, inadimplentes)
- [x] Interface traduzida PT-BR

### Admin Master
- [x] Gestão de usuários
- [x] Logs de auditoria
- [x] Impersonação

---

## What's Been Implemented

### 09/03/2026 - Melhorias de Usabilidade (v1.5.0)
1. ✅ **Agenda com Horário** - Campo HH:MM para compromissos
2. ✅ **Visualização Melhorada** - Tarefas mostram Horário + Título + Cliente
3. ✅ **Conversão Lead → Financeiro** - Registro automático quando tem valor
4. ✅ **FAB Mobile** - Botão flutuante para criar oportunidade no celular
5. ✅ **Dashboard Reorganizado** - Compromissos do Dia com formatação clara
6. ✅ **Ordem de Campos** - Empresa primeiro nos cadastros
7. ✅ **Tradução PT-BR** - Sistema 100% em português
   - Dashboard → Painel
   - CRM → Oportunidades
   - Lead → Oportunidade
   - Task → Tarefa/Compromisso

### 08/03/2026 - Cobrança Stripe + Dashboard Operacional (v1.4.0)
1. ✅ Cobrança com Stripe Checkout (link de pagamento)
2. ✅ Dashboard com 4 indicadores operacionais
3. ✅ Seção Cobranças no perfil do cliente

### 05/03/2026 - Correções de Auditoria (v1.0.0)
1. ✅ Bug crítico: API de clientes (campo plan faltando)
2. ✅ Checklist inicial com 12 etapas corretas
3. ✅ Separação de clientes por plano na UI

---

## Arquivos Modificados (v1.5.0)

### Frontend
- `/app/frontend/src/pages/DashboardPage.js` - Tradução, Compromissos do Dia
- `/app/frontend/src/pages/AgendaPage.js` - Campo horário, visualização melhorada
- `/app/frontend/src/pages/CRMPage.js` - FAB mobile, ordem campos, tradução
- `/app/frontend/src/pages/ClientsPage.js` - Ordem campos cadastro
- `/app/frontend/src/components/Layout.js` - Tradução sidebar
- `/app/frontend/src/lib/utils.js` - formatTime, PIPELINE_STAGES traduzido

### Backend
- `/app/backend/server.py` - Campo due_time, registro financeiro na conversão

---

## Prioritized Backlog

### P0 - Concluído
- [x] Todas as 9 melhorias de usabilidade solicitadas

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

## Technical Architecture

### Frontend (Port 3000)
```
React 18 + Tailwind CSS + Shadcn UI
├── Context API (Auth)
├── React Router v6
├── Axios (API client)
└── Sonner (Toasts)
```

### Backend (Port 8001)
```
FastAPI + Motor (Async MongoDB)
├── JWT Authentication
├── Role-based Access Control
├── Pydantic Models
└── CORS middleware
```

### Database (Port 27017)
```
MongoDB Collections:
├── users
├── leads
├── clients (com checklist e weekly_tasks)
├── tasks (com due_time para horário)
├── payments (com origin para rastreio)
└── audit_logs
```

---

## Credenciais de Acesso
- **Admin:** admin@rankflow.com / admin123456

---

*Documento atualizado em 09/03/2026*
