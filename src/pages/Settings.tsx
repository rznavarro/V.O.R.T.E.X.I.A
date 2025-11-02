import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { toast } from "@/hooks/use-toast";
import { ArrowLeft, Save, AlertCircle, Key } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

const Settings = () => {
  const navigate = useNavigate();
  const [airtableToken, setAirtableToken] = useState("");
  const [baseId, setBaseId] = useState("");
  const [tableName, setTableName] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    // Load existing settings
    const savedToken = localStorage.getItem("airtable_token") || "";
    const savedBaseId = localStorage.getItem("airtable_base_id") || "";
    const savedTableName = localStorage.getItem("airtable_table_name") || "";
    
    setAirtableToken(savedToken);
    setBaseId(savedBaseId);
    setTableName(savedTableName);
  }, []);

  const handleSave = () => {
    setIsSaving(true);
    
    // Save to localStorage
    localStorage.setItem("airtable_token", airtableToken);
    localStorage.setItem("airtable_base_id", baseId);
    localStorage.setItem("airtable_table_name", tableName);
    
    setTimeout(() => {
      setIsSaving(false);
      toast({
        title: "Configuración guardada",
        description: "Tu token de Airtable ha sido guardado correctamente",
      });
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gradient-background">
      {/* Header */}
      <header className="border-b border-card-border bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/")}
              className="hover:bg-card-hover"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Volver
            </Button>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                Configuración
              </h1>
              <p className="text-muted-foreground mt-1">
                Conecta tu cuenta de Airtable
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-2xl">
        <Alert className="mb-6 border-primary/20 bg-primary/10">
          <AlertCircle className="h-4 w-4 text-primary" />
          <AlertDescription className="text-foreground">
            <strong>Nota de seguridad:</strong> Tu token se guarda localmente en tu navegador. 
            Para mayor seguridad, considera habilitar Lovable Cloud para almacenar tokens de forma encriptada.
          </AlertDescription>
        </Alert>

        <Card className="p-6 bg-gradient-card border-card-border shadow-card">
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Key className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h2 className="text-xl font-semibold">Credenciales de Airtable</h2>
                <p className="text-sm text-muted-foreground">
                  Ingresa tus credenciales para conectar con Airtable
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="token">Token de API Personal</Label>
                <Input
                  id="token"
                  type="password"
                  placeholder="patXXXXXXXXXXXXXX.XXXXXXXXXXXXXXX"
                  value={airtableToken}
                  onChange={(e) => setAirtableToken(e.target.value)}
                  className="bg-background border-card-border"
                />
                <p className="text-xs text-muted-foreground">
                  Genera tu token en{" "}
                  <a
                    href="https://airtable.com/create/tokens"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    airtable.com/create/tokens
                  </a>
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="baseId">Base ID</Label>
                <Input
                  id="baseId"
                  type="text"
                  placeholder="apptp357dlWiXaEjz"
                  value={baseId}
                  onChange={(e) => setBaseId(e.target.value)}
                  className="bg-background border-card-border"
                />
                <p className="text-xs text-muted-foreground">
                  Encuentra tu Base ID en la URL de Airtable (empieza con "app")
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="tableName">Nombre de la Tabla</Label>
                <Input
                  id="tableName"
                  type="text"
                  placeholder="Metrics"
                  value={tableName}
                  onChange={(e) => setTableName(e.target.value)}
                  className="bg-background border-card-border"
                />
                <p className="text-xs text-muted-foreground">
                  El nombre exacto de tu tabla en Airtable
                </p>
              </div>
            </div>

            <div className="flex justify-end pt-4">
              <Button
                onClick={handleSave}
                disabled={isSaving || !airtableToken || !baseId || !tableName}
                className="bg-primary hover:bg-primary/90"
              >
                <Save className="h-4 w-4 mr-2" />
                {isSaving ? "Guardando..." : "Guardar Configuración"}
              </Button>
            </div>
          </div>
        </Card>

        <div className="mt-6 p-4 bg-muted/50 rounded-lg border border-card-border">
          <h3 className="font-semibold mb-2 text-sm">Cómo obtener tus credenciales:</h3>
          <ol className="text-sm text-muted-foreground space-y-1 list-decimal list-inside">
            <li>Crea un Personal Access Token en Airtable con permisos de lectura</li>
            <li>El Base ID está en la URL de tu base (ej: app123456789)</li>
            <li>El nombre de tabla debe coincidir exactamente con el nombre en Airtable</li>
          </ol>
        </div>
      </main>
    </div>
  );
};

export default Settings;
