import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import vortexiaLogo from "@/assets/vortexia-logo.webp";

interface AccessCodeProps {
  onAccessGranted: () => void;
}

export const AccessCode = ({ onAccessGranted }: AccessCodeProps) => {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (code === "007") {
      setError("");
      setLoading(true);
      setTimeout(() => {
        onAccessGranted();
      }, 7000);
    } else {
      setError("Código incorrecto");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-background flex items-center justify-center">
      <div className="bg-card border border-card-border rounded-2xl p-8 max-w-md w-full mx-4 shadow-elegant">
        <div className="flex flex-col items-center mb-8">
          <img 
            src={vortexiaLogo} 
            alt="Vortexia Logo" 
            className="w-24 h-24 object-contain mb-4"
          />
          <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            vortexia
          </h1>
        </div>

        {loading ? (
          <div className="flex flex-col items-center gap-4">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
            <p className="text-muted-foreground text-center">
              Cargando dashboard...
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm text-muted-foreground mb-2 block">
                Código de acceso
              </label>
              <Input
                type="password"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Ingresa el código"
                className="text-center text-lg tracking-widest"
              />
              {error && (
                <p className="text-destructive text-sm mt-2 text-center">{error}</p>
              )}
            </div>
            <Button type="submit" className="w-full">
              Acceder
            </Button>
          </form>
        )}
      </div>
    </div>
  );
};
