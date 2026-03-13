import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../lib/api";
import { formatCurrency, formatTime } from "../lib/utils";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "../components/ui/dialog";
import { Progress } from "../components/ui/progress";
import { Badge } from "../components/ui/badge";
import { 
  Users, 
  UserCheck, 
  Calendar, 
  DollarSign, 
  TrendingUp, 
  Target,
  AlertTriangle,
  AlertCircle,
  Info,
  Settings,
  CheckCircle2,
  Clock,
  ClipboardList,
  RefreshCw,
  User,
  CreditCard,
  Building,
  Plus
} from "lucide-react";
import { toast } from "sonner";

export default function DashboardPage() {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [opsStats, setOpsStats] = useState(null);
  const [operationalStats, setOperationalStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [goalInput, setGoalInput] = useState("");
  const [alertDaysInput, setAlertDaysInput] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [statsRes, opsRes, opStatsRes] = await Promise.all([
        api.get("/dashboard/stats"),
        api.get("/operations/stats"),
        api.get("/dashboard/operational-stats")
      ]);
      setStats(statsRes.data);
      setOpsStats(opsRes.data);
      setOperationalStats(opStatsRes.data);
      setGoalInput(statsRes.data.settings?.monthly_goal || "");
      setAlertDaysInput(statsRes.data.settings?.leads_alert_days || 7);
    } catch (error) {
      toast.error("Erro ao carregar estatísticas");
    } finally {
      setLoading(false);
    }
  };

  const handleSaveSettings = async () => {
    setSaving(true);
    try {
      await api.put("/user/settings", {
        monthly_goal: parseFloat(goalInput) || 0,
        leads_alert_days: parseInt(alertDaysInput) || 7
      });
      toast.success("Configurações salvas");
      setSettingsOpen(false);
      fetchStats();
    } catch (error) {
      toast.error("Erro ao salvar configurações");
    } finally {
      setSaving(false);
    }
  };

  const getAlertIcon = (type) => {
    switch (type) {
      case "error":
        return <AlertCircle className="w-5 h-5 text-red-500" />;
      case "warning":
        return <AlertTriangle className="w-5 h-5 text-amber-500" />;
      default:
        return <Info className="w-5 h-5 text-blue-500" />;
    }
  };

  const getAlertStyle = (type) => {
    switch (type) {
      case "error":
        return "border-red-200 bg-red-50";
      case "warning":
        return "border-amber-200 bg-amber-50";
      default:
        return "border-blue-200 bg-blue-50";
    }
  };

  if (loading) {
    return (
      <div className="p-8">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-slate-200 rounded w-48" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-32 bg-slate-200 rounded-xl" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  const goalPercentage = stats?.goal_percentage || 0;
  const monthlyGoal = stats?.monthly_goal || 0;

  return (
    <div className="p-6 md:p-8 space-y-6" data-testid="dashboard-page">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">Painel</h1>
          <p className="text-slate-500 mt-1 hidden md:block">Visão geral do seu negócio</p>
        </div>
        <div className="flex items-center gap-2">
          <Button 
            onClick={() => navigate("/crm?action=new")}
            className="gap-2 bg-blue-600 hover:bg-blue-700 text-white"
            data-testid="dashboard-new-lead-btn"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Nova Oportunidade</span>
            <span className="sm:hidden">Novo</span>
          </Button>
          <Button 
            variant="outline" 
            size="icon"
            onClick={() => setSettingsOpen(true)}
            className="hidden md:flex"
            data-testid="settings-btn"
          >
            <Settings className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Meta do Mês */}
      <Card className="border-slate-200 shadow-sm" data-testid="goal-card">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center">
                <Target className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500">Meta do Mês</p>
                <p className="text-2xl font-bold text-slate-900 font-mono">
                  {formatCurrency(stats?.monthly_revenue || 0)}
                  <span className="text-base font-normal text-slate-400"> / {formatCurrency(monthlyGoal)}</span>
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold text-emerald-600 font-mono">{goalPercentage.toFixed(0)}%</p>
              <p className="text-xs text-slate-400">concluído</p>
            </div>
          </div>
          <Progress value={goalPercentage} className="h-3" />
          {monthlyGoal === 0 && (
            <p className="text-xs text-slate-400 mt-2">
              Configure sua meta mensal clicando em "Configurar Meta"
            </p>
          )}
        </CardContent>
      </Card>

      {/* PRIORIDADE 2: Compromissos do Dia - Em destaque */}
      <Card className="border-2 border-amber-200 shadow-md bg-gradient-to-r from-amber-50/50 to-white" data-testid="tasks-today-priority">
        <CardContent className="p-6">
          <h3 className="font-bold text-lg text-slate-900 mb-4 flex items-center gap-2">
            <Calendar className="w-6 h-6 text-amber-600" />
            Compromissos do Dia
            {stats?.tasks_today_list && stats.tasks_today_list.length > 0 && (
              <Badge className="bg-amber-500 text-white ml-2">{stats.tasks_today_list.length}</Badge>
            )}
          </h3>
          {stats?.tasks_today_list && stats.tasks_today_list.length > 0 ? (
            <div className="space-y-3">
              {stats.tasks_today_list.map((task) => (
                <div key={task.id} className="flex items-start gap-3 p-4 bg-white rounded-xl border border-amber-100 shadow-sm hover:shadow-md transition-shadow">
                  {/* Horário */}
                  {task.due_time ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-amber-100 text-amber-700 rounded-lg text-sm font-mono font-bold shrink-0">
                      <Clock className="w-4 h-4" />
                      {formatTime(task.due_time)}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 text-slate-500 rounded-lg text-sm font-mono shrink-0">
                      <Clock className="w-4 h-4" />
                      --:--
                    </span>
                  )}
                  <div className="flex-1 min-w-0">
                    {/* Nome da tarefa */}
                    <p className="font-semibold text-slate-800">{task.title}</p>
                    {/* Cliente relacionado */}
                    {(task.client_name || task.lead_name) && (
                      <div className="flex items-center gap-1 mt-1 text-sm text-emerald-600">
                        <Building className="w-4 h-4" />
                        <span>{task.client_name || task.lead_name}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-slate-400">
              <CheckCircle2 className="w-12 h-12 mx-auto mb-2 opacity-50 text-emerald-400" />
              <p className="font-medium">Nenhum compromisso para hoje</p>
              <p className="text-sm">Aproveite para prospectar novos clientes!</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Alertas */}
      {stats?.alerts && stats.alerts.length > 0 && (
        <div className="space-y-3" data-testid="alerts-section">
          {stats.alerts.map((alert, index) => (
            <div 
              key={index} 
              className={`flex items-center gap-3 p-4 rounded-lg border ${getAlertStyle(alert.type)}`}
              data-testid={`alert-${index}`}
            >
              {getAlertIcon(alert.type)}
              <div>
                <p className="font-medium text-slate-900">{alert.title}</p>
                <p className="text-sm text-slate-600">{alert.message}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Main Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-slate-200 shadow-sm" data-testid="stat-leads">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">Leads no Pipeline</p>
                <p className="text-3xl font-bold text-slate-900 mt-1 font-mono">
                  {stats?.leads_total || 0}
                </p>
              </div>
              <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center">
                <Users className="w-5 h-5 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200 shadow-sm" data-testid="stat-clients">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">Clientes Ativos</p>
                <p className="text-3xl font-bold text-slate-900 mt-1 font-mono">
                  {stats?.clients_count || 0}
                </p>
                {stats?.clients_closed_this_month > 0 && (
                  <p className="text-xs text-emerald-600 mt-1">
                    +{stats.clients_closed_this_month} este mês
                  </p>
                )}
              </div>
              <div className="w-11 h-11 rounded-xl bg-emerald-50 flex items-center justify-center">
                <UserCheck className="w-5 h-5 text-emerald-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200 shadow-sm" data-testid="stat-tasks">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">Tarefas Hoje</p>
                <p className="text-3xl font-bold text-slate-900 mt-1 font-mono">
                  {stats?.tasks_today || 0}
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  {stats?.tasks_pending || 0} pendentes
                </p>
              </div>
              <div className="w-11 h-11 rounded-xl bg-amber-50 flex items-center justify-center">
                <Calendar className="w-5 h-5 text-amber-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200 shadow-sm" data-testid="stat-revenue">
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">Receita Pendente</p>
                <p className="text-3xl font-bold text-slate-900 mt-1 font-mono">
                  {formatCurrency(stats?.pending_revenue || 0)}
                </p>
                <p className="text-xs text-slate-400 mt-1">a receber</p>
              </div>
              <div className="w-11 h-11 rounded-xl bg-violet-50 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-violet-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Operação - Contadores Clicáveis */}
      <Card className="border-slate-200 shadow-sm" data-testid="operations-card">
        <CardContent className="p-6">
          <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
            <ClipboardList className="w-5 h-5 text-slate-600" />
            Indicadores Operacionais
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {/* Clientes Recorrentes */}
            <div 
              className="p-4 rounded-lg border border-blue-200 bg-blue-50 cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => navigate("/clients")}
              data-testid="ops-recorrentes"
            >
              <div className="flex items-center gap-3">
                <RefreshCw className="w-7 h-7 text-blue-600" />
                <div>
                  <div className="text-2xl font-bold text-blue-600 font-mono">
                    {operationalStats?.clientes_recorrentes || 0}
                  </div>
                  <div className="text-xs text-blue-700">Recorrentes</div>
                </div>
              </div>
            </div>
            
            {/* Clientes Únicos */}
            <div 
              className="p-4 rounded-lg border border-slate-200 bg-slate-50 cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => navigate("/clients")}
              data-testid="ops-unicos"
            >
              <div className="flex items-center gap-3">
                <User className="w-7 h-7 text-slate-600" />
                <div>
                  <div className="text-2xl font-bold text-slate-600 font-mono">
                    {operationalStats?.clientes_unicos || 0}
                  </div>
                  <div className="text-xs text-slate-700">Únicos</div>
                </div>
              </div>
            </div>
            
            {/* Pagamentos Pendentes */}
            <div 
              className="p-4 rounded-lg border border-amber-200 bg-amber-50 cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => navigate("/finance")}
              data-testid="ops-pagamentos"
            >
              <div className="flex items-center gap-3">
                <CreditCard className="w-7 h-7 text-amber-600" />
                <div>
                  <div className="text-2xl font-bold text-amber-600 font-mono">
                    {operationalStats?.pagamentos_pendentes || 0}
                  </div>
                  <div className="text-xs text-amber-700">Pag. Pendentes</div>
                </div>
              </div>
            </div>
            
            {/* Checklists Atrasados */}
            <div 
              className="p-4 rounded-lg border border-red-200 bg-red-50 cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => navigate("/operations?tab=atrasados")}
              data-testid="ops-atrasados"
            >
              <div className="flex items-center gap-3">
                <AlertTriangle className="w-7 h-7 text-red-600" />
                <div>
                  <div className="text-2xl font-bold text-red-600 font-mono">
                    {operationalStats?.checklists_atrasados || 0}
                  </div>
                  <div className="text-xs text-red-700">Atrasados</div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pipeline de Vendas */}
        <Card className="border-slate-200 shadow-sm" data-testid="pipeline-card">
          <CardContent className="p-6">
            <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-600" />
              Pipeline de Vendas
            </h3>
            <div className="grid grid-cols-3 gap-3">
              {[
                { key: "novo_lead", label: "Novo", color: "bg-blue-50 text-blue-600" },
                { key: "contato_feito", label: "Contato", color: "bg-cyan-50 text-cyan-600" },
                { key: "reuniao", label: "Reunião", color: "bg-amber-50 text-amber-600" },
                { key: "proposta", label: "Proposta", color: "bg-violet-50 text-violet-600" },
                { key: "fechado", label: "Fechado", color: "bg-emerald-50 text-emerald-600" },
                { key: "perdido", label: "Perdido", color: "bg-red-50 text-red-600" },
              ].map(({ key, label, color }) => (
                <div key={key} className={`text-center p-3 rounded-lg ${color.split(" ")[0]}`}>
                  <p className={`text-2xl font-bold font-mono ${color.split(" ")[1]}`}>
                    {stats?.leads_by_stage?.[key] || 0}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">{label}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 p-3 bg-slate-50 rounded-lg">
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-500">Valor do Pipeline</span>
                <span className="font-bold text-slate-900 font-mono">
                  {formatCurrency(stats?.total_pipeline_value || 0)}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Settings Modal */}
      <Dialog open={settingsOpen} onOpenChange={setSettingsOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Configurações do Dashboard</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">
                Meta Mensal (R$)
              </label>
              <Input
                type="number"
                placeholder="Ex: 10000"
                value={goalInput}
                onChange={(e) => setGoalInput(e.target.value)}
                data-testid="goal-input"
              />
              <p className="text-xs text-slate-400">
                Defina quanto você quer faturar este mês
              </p>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">
                Alerta de Leads Parados (dias)
              </label>
              <Input
                type="number"
                placeholder="Ex: 7"
                value={alertDaysInput}
                onChange={(e) => setAlertDaysInput(e.target.value)}
                data-testid="alert-days-input"
              />
              <p className="text-xs text-slate-400">
                Gerar alerta se lead ficar sem contato por X dias
              </p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setSettingsOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={handleSaveSettings} disabled={saving} data-testid="save-settings-btn">
              {saving ? "Salvando..." : "Salvar"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
