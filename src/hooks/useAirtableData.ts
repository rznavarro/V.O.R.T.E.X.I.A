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
  interesados: number;
  reuniones: number;
  presentaciones: number;
  ventas: number;
  tasaCierre: number;
  focoCentral: string;
}

const AIRTABLE_VIEW_URL = "https://airtable.com/apptp357dlWiXaEjz/shrFDHxL5DrRf4e3R";

export function useAirtableData() {
  const [metrics, setMetrics] = useState<BusinessMetrics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Mock data for demo purposes since direct Airtable fetch has CORS limitations
  const fetchMockData = (): BusinessMetrics => {
    return {
      interesados: 147,
      reuniones: 89,
      presentaciones: 56,
      ventas: 34,
      tasaCierre: 23.1,
      focoCentral: "Estrategia Q4"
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
      
      // Find the record with complete data (skip records with empty fields)
      const recordWithData = data.records.find(record => 
        record.fields.Interesados || record.fields.Reuniones || record.fields.Ventas
      );

      if (!recordWithData) {
        throw new Error("No se encontraron datos en Airtable");
      }

      const fields = recordWithData.fields;
      
      // Process Airtable data - convert strings to numbers and extract values
      const processedMetrics: BusinessMetrics = {
        interesados: parseInt(fields.Interesados as string) || 0,
        reuniones: parseInt(fields.Reuniones as string) || 0,
        presentaciones: parseInt(fields.Presentaciones as string) || 0,
        ventas: parseInt(fields.Ventas as string) || 0,
        tasaCierre: typeof fields["Tasa de Cierre"] === 'number' 
          ? Math.round(fields["Tasa de Cierre"] * 100)
          : (parseFloat(fields["Tasa de Cierre"] as string) || 0),
        focoCentral: (fields["Foco central"] as any)?.value || fields["Foco central"] || (fields["Foco Central"] as any)?.value || fields["Foco Central"] || "Sin datos"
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
