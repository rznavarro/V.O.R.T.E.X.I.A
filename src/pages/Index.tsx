import { useEffect, useRef, useCallback, useState } from "react";
import {
  BarChart3,
  Users,
  Video,
  Brain,
  TrendingUp,
  Star,
  Target,
  Zap
} from "lucide-react";

const Index = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<any[]>([]);
  const requestRef = useRef<number>();
  const [, setSelectedModule] = useState<string | null>(null);

  // Menu items for left sidebar
  const menuItems = [
    { id: 'dashboard', icon: BarChart3, label: 'Dashboard' },
    { id: 'leads', icon: Users, label: 'Lead Management' },
    { id: 'content', icon: Video, label: 'Content Strategy' },
    { id: 'ai-tools', icon: Brain, label: 'IA Tools' },
    { id: 'sales', icon: TrendingUp, label: 'Sales Pipeline' },
    { id: 'clients', icon: Star, label: 'Client Portfolio' },
    { id: 'market', icon: Target, label: 'Market Intelligence' },
    { id: 'growth', icon: Zap, label: 'Growth Analytics' },
  ];

  // Advanced Particle Wave System
  const initParticles = useCallback((canvas: HTMLCanvasElement) => {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    
    // Create flowing wave particles
    for (let i = 0; i < 300; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        baseX: Math.random() * canvas.width,
        baseY: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 3 + 0.5,
        opacity: Math.random() * 0.8 + 0.2,
        phase: Math.random() * Math.PI * 2,
        frequency: Math.random() * 0.02 + 0.01,
        amplitude: Math.random() * 50 + 20,
        depth: Math.random(),
        color: Math.random() > 0.7 ? 'cyan' : 'blue'
      });
    }

    // Add larger bokeh particles
    for (let i = 0; i < 50; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        baseX: Math.random() * canvas.width,
        baseY: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 15 + 5,
        opacity: Math.random() * 0.4 + 0.1,
        phase: Math.random() * Math.PI * 2,
        frequency: Math.random() * 0.01 + 0.005,
        amplitude: Math.random() * 30 + 10,
        depth: Math.random(),
        color: 'bokeh',
        blur: Math.random() * 10 + 5
      });
    }

    particlesRef.current = particles;
  }, []);

  const animate = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Create gradient background
    const gradient = ctx.createRadialGradient(
      canvas.width * 0.3, canvas.height * 0.7, 0,
      canvas.width * 0.3, canvas.height * 0.7, canvas.width * 0.8
    );
    gradient.addColorStop(0, 'rgba(0, 50, 150, 0.3)');
    gradient.addColorStop(0.5, 'rgba(0, 20, 80, 0.2)');
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0.9)');
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const time = Date.now() * 0.001;

    particlesRef.current.forEach((p, i) => {
      // Wave motion
      const waveX = Math.sin(time * p.frequency + p.phase) * p.amplitude;
      const waveY = Math.cos(time * p.frequency * 0.7 + p.phase) * p.amplitude * 0.5;
      
      p.x = p.baseX + waveX + p.vx * time * 10;
      p.y = p.baseY + waveY + p.vy * time * 10;

      // Wrap around screen
      if (p.x < -50) p.baseX = canvas.width + 50;
      if (p.x > canvas.width + 50) p.baseX = -50;
      if (p.y < -50) p.baseY = canvas.height + 50;
      if (p.y > canvas.height + 50) p.baseY = -50;

      // Draw particles based on type
      if (p.color === 'bokeh') {
        // Bokeh circles
        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
        gradient.addColorStop(0, `rgba(100, 200, 255, ${p.opacity * 0.8})`);
        gradient.addColorStop(0.7, `rgba(50, 150, 255, ${p.opacity * 0.3})`);
        gradient.addColorStop(1, 'rgba(0, 100, 200, 0)');
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Regular particles
        const intensity = Math.sin(time * 2 + p.phase) * 0.3 + 0.7;
        const alpha = p.opacity * intensity * (0.5 + p.depth * 0.5);
        
        if (p.color === 'cyan') {
          ctx.fillStyle = `rgba(0, 255, 255, ${alpha})`;
        } else {
          ctx.fillStyle = `rgba(100, 150, 255, ${alpha})`;
        }
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (0.5 + p.depth * 0.5), 0, Math.PI * 2);
        ctx.fill();

        // Add glow effect for brighter particles
        if (p.depth > 0.7) {
          ctx.shadowBlur = 10;
          ctx.shadowColor = p.color === 'cyan' ? 'cyan' : 'blue';
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.3, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      }

      // Connect nearby particles with flowing lines
      for (let j = i + 1; j < particlesRef.current.length; j++) {
        const p2 = particlesRef.current[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 120 && p.color !== 'bokeh' && p2.color !== 'bokeh') {
          const alpha = (1 - dist / 120) * 0.3 * Math.min(p.opacity, p2.opacity);
          const gradient = ctx.createLinearGradient(p.x, p.y, p2.x, p2.y);
          gradient.addColorStop(0, `rgba(100, 200, 255, ${alpha})`);
          gradient.addColorStop(0.5, `rgba(150, 220, 255, ${alpha * 0.5})`);
          gradient.addColorStop(1, `rgba(100, 200, 255, ${alpha})`);
          
          ctx.strokeStyle = gradient;
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      }
    });

    requestRef.current = requestAnimationFrame(animate);
  }, []);

  // Fullscreen functionality
  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(err => {
        console.log(`Error attempting to enable fullscreen: ${err.message}`);
      });
    } else {
      document.exitFullscreen().catch(err => {
        console.log(`Error attempting to exit fullscreen: ${err.message}`);
      });
    }
  }, []);

  // Keyboard shortcut handler
  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    if (event.altKey && event.key === '1') {
      event.preventDefault();
      toggleFullscreen();
    }
  }, [toggleFullscreen]);

  useEffect(() => {
    if (canvasRef.current) {
      initParticles(canvasRef.current);
      requestRef.current = requestAnimationFrame(animate);
    }

    const handleResize = () => {
      if (canvasRef.current) initParticles(canvasRef.current);
    };

    // Add keyboard event listener
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [animate, initParticles, handleKeyDown]);

  // Load ElevenLabs SDK and initialize widget
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://unpkg.com/@elevenlabs/convai-widget-embed';
    script.async = true;
    script.type = 'text/javascript';
    document.head.appendChild(script);

    // Create the ElevenLabs widget element
    const widget = document.createElement('elevenlabs-convai');
    widget.setAttribute('agent-id', 'agent_8501kc77y2qreym8aktttzwfx1ys');
    
    // Add widget to body after script loads
    script.onload = () => {
      document.body.appendChild(widget);
    };

    return () => {
      if (document.head.contains(script)) {
        document.head.removeChild(script);
      }
      if (document.body.contains(widget)) {
        document.body.removeChild(widget);
      }
    };
  }, []);

  const handleModuleClick = (moduleId: string) => {
    setSelectedModule(moduleId);
    // Aquí puedes agregar navegación o mostrar contenido específico
    console.log(`Módulo seleccionado: ${moduleId}`);
  };

  return (
    <div className="fixed inset-0 bg-black overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none opacity-90" />

      {/* Left Sidebar Menu */}
      <div className="absolute left-0 top-0 h-full w-64 z-20 flex flex-col justify-center px-8">
        <div className="space-y-4">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="group cursor-pointer flex items-center space-x-4 py-3 px-4 rounded-lg border border-blue-400/20 bg-black/30 backdrop-blur-sm hover:border-cyan-400/40 hover:bg-blue-900/20 transition-all duration-300"
                onClick={() => handleModuleClick(item.id)}
              >
                {/* Icon */}
                <div className="relative">
                  <Icon className="w-5 h-5 text-blue-300/70 group-hover:text-cyan-300 transition-colors duration-300" />
                  <div className="absolute inset-0 bg-blue-400/20 blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Text */}
                <span className="text-blue-300/80 group-hover:text-white font-light tracking-wide transition-colors duration-300">
                  {item.label}
                </span>

                {/* Hover glow effect */}
                <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-blue-500/10 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Content Area with Orb - Centered on entire screen */}
      <div className="absolute inset-0 z-10 flex items-center justify-center">
        <div className="flex flex-col items-center justify-center">
          {/* Main 3D Energy Orb */}
          <div className="relative">
            <div className="absolute inset-[-60px] bg-blue-500/20 rounded-full blur-[80px] animate-pulse" />
            <div className="absolute inset-[-30px] bg-cyan-500/30 rounded-full blur-[40px] animate-pulse" />

            <div className="relative w-56 h-56 rounded-full overflow-hidden border border-white/5 shadow-[inset_0_0_60px_rgba(59,130,246,0.4)] bg-gradient-to-br from-blue-900 via-black to-blue-900 hover:scale-110 transition-transform duration-1000 ease-out group">
              <div className="absolute inset-[15%] rounded-full bg-white blur-[25px] opacity-30 animate-pulse" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.9)_90%)]" />

              <div className="absolute inset-0 animate-[spin_20s_linear_infinite] opacity-40">
                <div className="absolute top-0 left-1/2 w-full h-[1px] bg-cyan-400 blur-[1px]" />
              </div>

              <div className="absolute inset-0 animate-[spin_25s_linear_infinite_reverse] opacity-30">
                <div className="absolute top-1/2 left-0 w-[1px] h-full bg-blue-400 blur-[1px]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
