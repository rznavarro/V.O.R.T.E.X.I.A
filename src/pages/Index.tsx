import { useState } from "react";
import { RefreshCw, ExternalLink, Settings as SettingsIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { DashboardCard } from "@/components/DashboardCard";
import { AccessCode } from "@/components/AccessCode";
import { Button } from "@/components/ui/button";
import { useAirtableData } from "@/hooks/useAirtableData";
import { toast } from "@/hooks/use-toast";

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
            <h1 className="text-lg font-bold text-foreground">VOX</h1>
            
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
      <main className="container mx-auto px-4 py-8">
        {/* Metrics Grid - 5 main metrics */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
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

        {/* Separator */}
        <div className="mt-10 mb-8 flex items-center justify-center">
          <div className="h-px w-24 bg-gradient-to-r from-transparent via-border to-transparent" />
        </div>

        {/* Foco Section with Voice Agent */}
        <div className="flex flex-col items-center">
          <DashboardCard
            title="Foco Central"
            value={metrics?.focoCentral || "..."}
            loading={loading}
          />
          
          {/* Voice Agent - Elegant button */}
          <div className="mt-8">
            <elevenlabs-convai agent-id="agent_6301k8s56rrsf8h8djvcb44hv56s"></elevenlabs-convai>
          </div>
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
