import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface AccessCodeProps {
  onAccessGranted: () => void;
}

export const AccessCode = ({ onAccessGranted }: AccessCodeProps) => {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [countdown, setCountdown] = useState<number | null>(null);

  useEffect(() => {
    if (countdown === null) return;
    
    if (countdown === 0) {
      onAccessGranted();
      return;
    }

    const timer = setTimeout(() => {
      setCountdown(countdown - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [countdown, onAccessGranted]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (code === "007") {
      setError("");
      setCountdown(7);
    } else {
      setError("Código incorrecto");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-background flex items-center justify-center">
      <div className="bg-card border border-card-border rounded-2xl p-8 max-w-md w-full mx-4 shadow-card">
        <div className="flex flex-col items-center mb-8">
          <h1 className="text-4xl font-serif font-semibold text-primary">
            VOX
          </h1>
        </div>

        {countdown !== null ? (
          <div className="flex flex-col items-center gap-4">
            <span className="text-6xl font-bold text-primary">{countdown}</span>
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
