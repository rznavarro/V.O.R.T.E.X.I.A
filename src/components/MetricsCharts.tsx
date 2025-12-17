import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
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

const COLORS = [
  'hsl(35, 60%, 45%)',
  'hsl(35, 50%, 55%)',
  'hsl(35, 40%, 65%)',
  'hsl(35, 30%, 75%)',
];

export const MetricsCharts = ({ metrics }: MetricsChartsProps) => {
  if (!metrics) return null;

  const pieData = [
    { name: 'Interesados', value: metrics.interesados || 0 },
    { name: 'Reuniones', value: metrics.reuniones || 0 },
    { name: 'Presentaciones', value: metrics.presentaciones || 0 },
    { name: 'Ventas', value: metrics.ventas || 0 },
  ];

  const lineData = [
    { name: 'Interesados', value: metrics.interesados || 0 },
    { name: 'Reuniones', value: metrics.reuniones || 0 },
    { name: 'Presentaciones', value: metrics.presentaciones || 0 },
    { name: 'Ventas', value: metrics.ventas || 0 },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
      {/* Pie Chart */}
      <Card className="bg-card border-card-border shadow-card">
        <CardHeader>
          <CardTitle className="text-xl font-serif text-foreground">
            Distribución de Métricas
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {pieData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(0, 0%, 100%)', 
                  border: '1px solid hsl(35, 20%, 88%)',
                  borderRadius: '0.75rem',
                  fontFamily: 'Montserrat, sans-serif'
                }} 
              />
              <Legend 
                wrapperStyle={{ 
                  fontFamily: 'Montserrat, sans-serif',
                  fontSize: '14px'
                }} 
              />
            </PieChart>
          </ResponsiveContainer>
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
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(0, 0%, 100%)', 
                  border: '1px solid hsl(35, 20%, 88%)',
                  borderRadius: '0.75rem',
                  fontFamily: 'Montserrat, sans-serif'
                }} 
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
