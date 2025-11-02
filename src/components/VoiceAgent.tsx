import { cn } from "@/lib/utils";

interface VoiceAgentProps {
  metrics: any;
  className?: string;
}

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'elevenlabs-convai': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        'agent-id': string;
      };
    }
  }
}

export function VoiceAgent({ metrics, className }: VoiceAgentProps) {
  return (
    <div className={cn("w-full", className)}>
      <elevenlabs-convai agent-id="agent_6301k8s56rrsf8h8djvcb44hv56s"></elevenlabs-convai>
    </div>
  );
}