import { useState } from "react";
import { RefreshCw, ExternalLink, Settings as SettingsIcon } from "lucide-react";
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
    <div className="min-h-screen bg-background">
      {/* Header - Compact */}
      <header className="border-b border-border bg-card/50">
        <div className="container mx-auto px-4 py-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <img 
                src={vortexiaLogo} 
                alt="VOX Logo" 
                className="w-5 h-5 object-contain"
              />
              <h1 className="text-lg font-bold text-foreground">VOX</h1>
            </div>
            
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="sm" onClick={() => navigate("/settings")} className="h-7 w-7 p-0">
                <SettingsIcon className="h-3.5 w-3.5" />
              </Button>
              <Button variant="ghost" size="sm" onClick={openAirtable} className="h-7 w-7 p-0">
                <ExternalLink className="h-3.5 w-3.5" />
              </Button>
              <Button variant="ghost" size="sm" onClick={handleRefresh} disabled={loading} className="h-7 w-7 p-0">
                <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Dashboard */}
      <main className="container mx-auto px-8 py-6">
        {/* Metrics Grid - 5 main metrics */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-1.5 mb-8">
          <DashboardCard
            title="Interesados"
            value={metrics?.interesados || 0}
            loading={loading}
            compact
          />
          <DashboardCard
            title="Reuniones"
            value={metrics?.reuniones || 0}
            loading={loading}
            compact
          />
          <DashboardCard
            title="Presentaciones"
            value={metrics?.presentaciones || 0}
            loading={loading}
            compact
          />
          <DashboardCard
            title="Ventas"
            value={metrics?.ventas || 0}
            loading={loading}
            compact
          />
          <DashboardCard
            title="Tasa Cierre"
            value={metrics?.tasaCierre ? `${Math.round(metrics.tasaCierre)}%` : "0%"}
            loading={loading}
            compact
          />
        </div>

        {/* Charts and Foco Layout */}
        <div className="grid grid-cols-3 gap-6">
          {/* Charts Section - Left 2 columns */}
          <div className="col-span-2">
            <MetricsCharts metrics={metrics} />
          </div>

          {/* Foco Section - Right column */}
          <div className="flex flex-col gap-6">
            <DashboardCard
              title="Foco Central"
              value={metrics?.focoCentral || "..."}
              loading={loading}
              className="h-48"
            />
          </div>
        </div>

        {/* Voice Agent Section */}
        <div className="mt-8">
          <VoiceAgent
            metrics={metrics}
            className="max-w-xs mx-auto"
          />
        </div>

        {/* Status Messages */}
        {error && (
          <div className="mt-8 p-4 bg-destructive/10 border border-destructive/20 rounded-lg max-w-2xl mx-auto">
            <p className="text-destructive text-center">{error}</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default Index;
