import { useState, useEffect } from "react";
import { toast } from "@/hooks/use-toast";

interface AirtableRecord {
  id: string;
  fields: Record<string, any>;
}

interface AirtableResponse {
  records: AirtableRecord[];
}

interface BusinessMetrics {
  leads: number;
  appointments: number;
  presentations: number;
  sales: number;
  conversionRate: number;
  coreFocus: string;
}

const AIRTABLE_VIEW_URL = "https://airtable.com/apptp357dlWiXaEjz/shrFDHxL5DrRf4e3R";

export function useAirtableData() {
  const [metrics, setMetrics] = useState<BusinessMetrics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Mock data for demo purposes since direct Airtable fetch has CORS limitations
  const fetchMockData = (): BusinessMetrics => {
    return {
      leads: 147,
      appointments: 89,
      presentations: 56,
      sales: 34,
      conversionRate: 23.1,
      coreFocus: "Q4 Growth Strategy"
    };
  };

  const fetchAirtableData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Get credentials from localStorage
      const token = localStorage.getItem("airtable_token");
      const baseId = localStorage.getItem("airtable_base_id");
      const tableName = localStorage.getItem("airtable_table_name");

      if (!token || !baseId || !tableName) {
        // Use mock data if credentials are not configured
        await new Promise(resolve => setTimeout(resolve, 1000));
        const mockData = fetchMockData();
        setMetrics(mockData);
        
        toast({
          title: "Usando datos de demostración",
          description: "Configura tu token de Airtable en Configuración para ver datos reales",
        });
        return;
      }

      // Fetch real data from Airtable
      const response = await fetch(
        `https://api.airtable.com/v0/${baseId}/${encodeURIComponent(tableName)}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error(`Airtable API error: ${response.status}`);
      }

      const data: AirtableResponse = await response.json();
      
      // Process Airtable data - adjust field names based on your table structure
      const record = data.records[0];
      const processedMetrics: BusinessMetrics = {
        leads: record?.fields.Leads || 0,
        appointments: record?.fields.Appointments || 0,
        presentations: record?.fields.Presentations || 0,
        sales: record?.fields.Sales || 0,
        conversionRate: record?.fields.ConversionRate || 0,
        coreFocus: record?.fields.CoreFocus || "No data"
      };
      
      setMetrics(processedMetrics);
      
      toast({
        title: "Datos actualizados",
        description: "Métricas sincronizadas con Airtable exitosamente",
      });
      
    } catch (err) {
      const errorMessage = "Error al conectar con Airtable. Verifica tu configuración.";
      setError(errorMessage);
      
      // Fallback to mock data
      setMetrics(fetchMockData());
      
      toast({
        title: "Error de conexión",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAirtableData();
    
    // Auto-refresh every 5 minutes
    const interval = setInterval(fetchAirtableData, 5 * 60 * 1000);
    
    return () => clearInterval(interval);
  }, []);

  return {
    metrics,
    loading,
    error,
    refresh: fetchAirtableData,
    airtableUrl: AIRTABLE_VIEW_URL
  };
}