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

      // In a real implementation, this would require:
      // 1. Airtable API key
      // 2. Base ID and table name
      // 3. Proper CORS handling (backend proxy)
      
      // For now, we'll simulate the data fetch
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API delay
      
      const mockData = fetchMockData();
      setMetrics(mockData);
      
      toast({
        title: "Data Updated",
        description: "Business metrics refreshed successfully",
      });
      
    } catch (err) {
      const errorMessage = "Failed to fetch data from Airtable. Using demo data.";
      setError(errorMessage);
      
      // Fallback to mock data
      setMetrics(fetchMockData());
      
      toast({
        title: "Connection Issue",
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