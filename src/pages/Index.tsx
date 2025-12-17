import { useState } from "react";
import { 
  Users, 
  Calendar, 
  Presentation, 
  TrendingUp, 
  Percent, 
  Target,
  RefreshCw,
  ExternalLink,
  Settings as SettingsIcon
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { DashboardCard } from "@/components/DashboardCard";
import { VoiceAgent } from "@/components/VoiceAgent";
import { AccessCode } from "@/components/AccessCode";
import { MetricsCharts } from "@/components/MetricsCharts";
import { Button } from "@/components/ui/button";
import { useAirtableData } from "@/hooks/useAirtableData";
import { toast } from "@/hooks/use-toast";
import vortexiaLogo from "@/assets/vortexia-logo.webp";

const Index = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const navigate = useNavigate();
  const { metrics, loading, error, refresh, airtableUrl } = useAirtableData();

  if (!isAuthenticated) {
    return <AccessCode onAccessGranted={() => setIsAuthenticated(true)} />;
  }

  const handleRefresh = () => {
    refresh();
    toast({
      title: "Refreshing...",
      description: "Updating business metrics from Airtable",
    });
  };

  const openAirtable = () => {
    window.open(airtableUrl, '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-background">
      {/* Header */}
      <header className="border-b border-card-border bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img 
                src={vortexiaLogo} 
                alt="Vortexia Logo" 
                className="w-10 h-10 object-contain"
              />
              <h1 className="text-3xl font-serif font-semibold text-primary">
                vortexia
              </h1>
            </div>
            
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigate("/settings")}
                className="border-card-border hover:bg-card-hover"
              >
                <SettingsIcon className="mr-2 h-4 w-4" />
                Configuración
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                onClick={openAirtable}
                className="border-card-border hover:bg-card-hover"
              >
                <ExternalLink className="mr-2 h-4 w-4" />
                View Airtable
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                onClick={handleRefresh}
                disabled={loading}
                className="border-card-border hover:bg-card-hover"
              >
                <RefreshCw className={`mr-2 h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
                Refresh
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Dashboard */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Metrics Cards */}
          <DashboardCard
            title="Interesados"
            value={metrics?.interesados || 0}
            change="+12% este mes"
            changeType="positive"
            icon={Users}
            loading={loading}
          />
          
          <DashboardCard
            title="Reuniones"
            value={metrics?.reuniones || 0}
            change="+8% este mes"
            changeType="positive"
            icon={Calendar}
            loading={loading}
          />
          
          <DashboardCard
            title="Presentaciones"
            value={metrics?.presentaciones || 0}
            change="+5% este mes"
            changeType="positive"
            icon={Presentation}
            loading={loading}
          />
          
          <DashboardCard
            title="Ventas"
            value={metrics?.ventas || 0}
            change="+15% este mes"
            changeType="positive"
            icon={TrendingUp}
            loading={loading}
          />
          
          <DashboardCard
            title="Tasa de Cierre"
            value={metrics?.tasaCierre ? `${Math.round(metrics.tasaCierre)}%` : "0%"}
            change="+2.3% este mes"
            changeType="positive"
            icon={Percent}
            loading={loading}
          />
        </div>

        {/* Foco Central - Full Width */}
        <div className="mt-6">
          <DashboardCard
            title="Foco Central"
            value={metrics?.focoCentral || "Cargando..."}
            icon={Target}
            loading={loading}
          />
        </div>

        {/* Charts Section */}
        <MetricsCharts metrics={metrics} />

        {/* Voice Agent Section */}
        <div className="mt-8">
          <VoiceAgent 
            metrics={metrics}
            className="max-w-md mx-auto"
          />
        </div>

        {/* Status Messages */}
        {error && (
          <div className="mt-6 p-4 bg-destructive/10 border border-destructive/20 rounded-lg max-w-2xl mx-auto">
            <p className="text-destructive text-center">{error}</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default Index;
