import { useState } from "react";
import { Mic, MicOff, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface VoiceAgentProps {
  metrics: any;
  className?: string;
}

export function VoiceAgent({ metrics, className }: VoiceAgentProps) {
  const [isListening, setIsListening] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [response, setResponse] = useState("");

  const toggleListening = () => {
    if (!isConnected) {
      // Show message about needing backend integration
      setResponse("Voice agent requires backend integration. Please connect to Supabase for full functionality.");
      return;
    }
    setIsListening(!isListening);
  };

  return (
    <Card className={cn(
      "relative overflow-hidden border border-card-border bg-gradient-card backdrop-blur-sm",
      "hover:shadow-card-hover transition-all duration-300 ease-smooth",
      className
    )}>
      <div className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded-lg bg-accent/10 border border-accent/20">
            <Volume2 className="h-5 w-5 text-accent" />
          </div>
          <h3 className="text-lg font-semibold text-foreground">Voice Analytics</h3>
        </div>

        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Ask questions about your business metrics and get instant insights.
          </p>

          <Button
            onClick={toggleListening}
            className={cn(
              "w-full transition-all duration-300",
              isListening 
                ? "bg-destructive hover:bg-destructive/90 shadow-glow" 
                : "bg-gradient-primary hover:shadow-glow"
            )}
          >
            {isListening ? (
              <>
                <MicOff className="mr-2 h-4 w-4" />
                Stop Listening
              </>
            ) : (
              <>
                <Mic className="mr-2 h-4 w-4" />
                Start Voice Chat
              </>
            )}
          </Button>

          {response && (
            <div className="p-4 bg-muted rounded-lg border border-card-border">
              <p className="text-sm text-foreground">{response}</p>
            </div>
          )}

          {!isConnected && (
            <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
              <p className="text-sm text-destructive">
                Backend integration required for voice functionality
              </p>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}