import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface MetricsChartsProps {
  metrics: {
    interesados: number;
    reuniones: number;
    presentaciones: number;
    ventas: number;
    tasaCierre: number;
  } | null;
}

const formatNumber = (num: number): string => {
  if (num >= 1000000) {
    const formatted = (num / 1000000).toFixed(1);
    return formatted.endsWith('.0') ? `${Math.floor(num / 1000000)}M` : `${formatted}M`;
  }
  if (num >= 1000) {
    const formatted = (num / 1000).toFixed(1);
    return formatted.endsWith('.0') ? `${Math.floor(num / 1000)}k` : `${formatted}k`;
  }
  return num.toString();
};

const FUNNEL_COLORS = [
  'hsl(35, 60%, 45%)',
  'hsl(35, 50%, 55%)',
  'hsl(35, 40%, 65%)',
  'hsl(35, 30%, 75%)',
];

export const MetricsCharts = ({ metrics }: MetricsChartsProps) => {
  if (!metrics) return null;

  const funnelData = [
    { name: 'Interesados', value: metrics.interesados || 0 },
    { name: 'Reuniones', value: metrics.reuniones || 0 },
    { name: 'Presentaciones', value: metrics.presentaciones || 0 },
    { name: 'Ventas', value: metrics.ventas || 0 },
  ];

  const getConversionRate = (current: number, previous: number): string => {
    if (previous === 0) return '0%';
    return `${Math.round((current / previous) * 100)}%`;
  };

  const lineData = [
    { name: 'Interesados', value: metrics.interesados || 0 },
    { name: 'Reuniones', value: metrics.reuniones || 0 },
    { name: 'Presentaciones', value: metrics.presentaciones || 0 },
    { name: 'Ventas', value: metrics.ventas || 0 },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
      {/* Funnel Chart */}
      <Card className="bg-card border-card-border shadow-card">
        <CardHeader>
          <CardTitle className="text-xl font-serif text-foreground">
            Embudo de Ventas
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center space-y-2">
            {funnelData.map((item, index) => {
              const maxWidth = 100;
              const minWidth = 40;
              const widthStep = (maxWidth - minWidth) / (funnelData.length - 1);
              const width = maxWidth - (widthStep * index);
              
              return (
                <div key={item.name} className="w-full flex flex-col items-center">
                  {/* Conversion rate between stages */}
                  {index > 0 && (
                    <div className="text-sm font-medium text-muted-foreground py-1">
                      ↓ {getConversionRate(item.value, funnelData[index - 1].value)}
                    </div>
                  )}
                  
                  {/* Funnel stage */}
                  <div
                    className="relative flex items-center justify-center py-4 rounded-lg transition-all duration-300 hover:scale-105"
                    style={{
                      width: `${width}%`,
                      backgroundColor: FUNNEL_COLORS[index],
                    }}
                  >
                    <div className="text-center">
                      <div className="text-white font-semibold text-lg">
                        {formatNumber(item.value)}
                      </div>
                      <div className="text-white/80 text-sm font-medium">
                        {item.name}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Line Chart */}
      <Card className="bg-card border-card-border shadow-card">
        <CardHeader>
          <CardTitle className="text-xl font-serif text-foreground">
            Embudo de Conversión
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={lineData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(35, 20%, 88%)" />
              <XAxis 
                dataKey="name" 
                stroke="hsl(25, 10%, 45%)"
                style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '12px' }}
              />
              <YAxis 
                stroke="hsl(25, 10%, 45%)"
                style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '12px' }}
                tickFormatter={(value) => formatNumber(value)}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(0, 0%, 100%)', 
                  border: '1px solid hsl(35, 20%, 88%)',
                  borderRadius: '0.75rem',
                  fontFamily: 'Montserrat, sans-serif'
                }}
                formatter={(value: number) => [formatNumber(value), 'Valor']}
              />
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke="hsl(35, 60%, 45%)" 
                strokeWidth={3}
                dot={{ fill: 'hsl(35, 60%, 45%)', strokeWidth: 2, r: 6 }}
                activeDot={{ r: 8, fill: 'hsl(35, 70%, 55%)' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
};