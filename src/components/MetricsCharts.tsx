import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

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
  'hsl(0, 0%, 90%)',
  'hsl(0, 0%, 70%)',
  'hsl(0, 0%, 50%)',
  'hsl(0, 0%, 30%)',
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
    { name: 'Int.', value: metrics.interesados || 0 },
    { name: 'Reu.', value: metrics.reuniones || 0 },
    { name: 'Pre.', value: metrics.presentaciones || 0 },
    { name: 'Ven.', value: metrics.ventas || 0 },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 mt-4">
      {/* Funnel Chart */}
      <Card className="bg-card border-border p-3">
        <p className="text-xs font-medium text-muted-foreground mb-2">Embudo</p>
        <div className="flex flex-col items-center space-y-1">
          {funnelData.map((item, index) => {
            const maxWidth = 100;
            const minWidth = 50;
            const widthStep = (maxWidth - minWidth) / (funnelData.length - 1);
            const width = maxWidth - (widthStep * index);
            
            return (
              <div key={item.name} className="w-full flex flex-col items-center">
                {index > 0 && (
                  <div className="text-[10px] text-muted-foreground">
                    ↓ {getConversionRate(item.value, funnelData[index - 1].value)}
                  </div>
                )}
                <div
                  className="flex items-center justify-between px-2 py-1.5 rounded text-xs"
                  style={{
                    width: `${width}%`,
                    backgroundColor: FUNNEL_COLORS[index],
                  }}
                >
                  <span className={index < 2 ? "text-background" : "text-foreground"} style={{ fontSize: '10px' }}>
                    {item.name}
                  </span>
                  <span className={cn("font-semibold", index < 2 ? "text-background" : "text-foreground")} style={{ fontSize: '10px' }}>
                    {formatNumber(item.value)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Line Chart */}
      <Card className="bg-card border-border p-3">
        <p className="text-xs font-medium text-muted-foreground mb-2">Conversión</p>
        <ResponsiveContainer width="100%" height={140}>
          <LineChart data={lineData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(0, 0%, 20%)" />
            <XAxis 
              dataKey="name" 
              stroke="hsl(0, 0%, 60%)"
              style={{ fontSize: '9px' }}
              tick={{ fontSize: 9 }}
            />
            <YAxis 
              stroke="hsl(0, 0%, 60%)"
              style={{ fontSize: '9px' }}
              tick={{ fontSize: 9 }}
              tickFormatter={(value) => formatNumber(value)}
              width={30}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'hsl(0, 0%, 10%)', 
                border: '1px solid hsl(0, 0%, 20%)',
                borderRadius: '0.5rem',
                fontSize: '11px'
              }}
              formatter={(value: number) => [formatNumber(value), 'Valor']}
            />
            <Line 
              type="monotone" 
              dataKey="value" 
              stroke="hsl(0, 0%, 98%)" 
              strokeWidth={2}
              dot={{ fill: 'hsl(0, 0%, 98%)', strokeWidth: 1, r: 3 }}
              activeDot={{ r: 4, fill: 'hsl(0, 0%, 80%)' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
};