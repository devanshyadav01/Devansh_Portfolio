import { ReactNode, useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { TrendingUp, TrendingDown, Activity, Database, Cpu, Zap, BarChart3, PieChart, LineChart } from 'lucide-react';

interface FloatingWidgetProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  position?: 'left' | 'right';
}

export function FloatingWidget({ children, className, delay = 0, position = 'left' }: FloatingWidgetProps) {
  return (
    <div
      className={cn(
        "glass-card p-3 animate-float opacity-0 backdrop-blur-xl border border-primary/20 shadow-[0_0_30px_rgba(0,255,255,0.1)]",
        position === 'left' ? 'animate-slide-in-left' : 'animate-slide-in-right',
        className
      )}
      style={{ 
        animationDelay: `${delay}ms`,
        animationFillMode: 'forwards'
      }}
    >
      {children}
    </div>
  );
}

// Live updating bar chart widget
export function ChartWidget({ className }: { className?: string }) {
  const [bars, setBars] = useState([40, 65, 45, 80, 55, 90, 70]);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setBars(prev => prev.map(() => Math.floor(Math.random() * 60) + 30));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <FloatingWidget className={cn("w-40", className)} delay={400} position="right">
      <div className="flex items-center justify-between mb-2">
        <div className="text-xs text-primary font-mono flex items-center gap-1">
          <BarChart3 className="w-3 h-3" />
          Revenue Analytics
        </div>
        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
      </div>
      <div className="flex items-end gap-1 h-14">
        {bars.map((height, i) => (
          <div
            key={i}
            className="flex-1 bg-gradient-to-t from-primary via-primary/70 to-secondary rounded-t transition-all duration-500 relative overflow-hidden"
            style={{ height: `${height}%` }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-transparent to-white/20" />
          </div>
        ))}
      </div>
      <div className="flex justify-between mt-2 text-[9px] text-muted-foreground font-mono">
        <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
      </div>
    </FloatingWidget>
  );
}

// SQL Query widget with syntax highlighting
export function SQLWidget({ className }: { className?: string }) {
  const [lineIndex, setLineIndex] = useState(0);
  const lines = [
    { text: 'SELECT', type: 'keyword' },
    { text: '  customer_id,', type: 'field' },
    { text: '  SUM(revenue)', type: 'func' },
    { text: 'FROM sales_data', type: 'table' },
    { text: 'GROUP BY 1;', type: 'keyword' },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setLineIndex(prev => (prev + 1) % (lines.length + 2));
    }, 800);
    return () => clearInterval(interval);
  }, []);

  return (
    <FloatingWidget className={cn("w-48", className)} delay={600} position="left">
      <div className="flex items-center justify-between mb-2">
        <div className="text-xs font-mono flex items-center gap-1.5">
          <Database className="w-3 h-3 text-secondary" />
          <span className="text-secondary">query.sql</span>
        </div>
        <div className="flex gap-1">
          <div className="w-2 h-2 rounded-full bg-red-400/80" />
          <div className="w-2 h-2 rounded-full bg-yellow-400/80" />
          <div className="w-2 h-2 rounded-full bg-green-400/80" />
        </div>
      </div>
      <div className="bg-background/50 rounded p-2 font-mono text-[10px] leading-relaxed">
        {lines.map((line, i) => (
          <div 
            key={i} 
            className={cn(
              "transition-all duration-300",
              i <= lineIndex ? "opacity-100" : "opacity-0",
              i === lineIndex && "bg-primary/10"
            )}
          >
            <span className={cn(
              line.type === 'keyword' && 'text-secondary',
              line.type === 'field' && 'text-primary',
              line.type === 'func' && 'text-glow-pink',
              line.type === 'table' && 'text-green-400'
            )}>
              {line.text}
            </span>
          </div>
        ))}
        <div className={cn(
          "h-3 w-2 bg-primary animate-pulse inline-block",
          lineIndex >= lines.length ? "opacity-100" : "opacity-0"
        )} />
      </div>
    </FloatingWidget>
  );
}

// Animated donut chart
export function PieChartWidget({ className }: { className?: string }) {
  const [offset, setOffset] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setOffset(prev => (prev + 1) % 100);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <FloatingWidget className={cn("w-36", className)} delay={800} position="right">
      <div className="flex items-center justify-between mb-2">
        <div className="text-xs text-muted-foreground font-mono flex items-center gap-1">
          <PieChart className="w-3 h-3 text-primary" />
          Market Share
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div className="relative w-16 h-16">
          <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
            <circle
              cx="18" cy="18" r="14"
              fill="none"
              stroke="hsl(var(--muted))"
              strokeWidth="4"
            />
            <circle
              cx="18" cy="18" r="14"
              fill="none"
              stroke="hsl(var(--primary))"
              strokeWidth="4"
              strokeDasharray="45 55"
              strokeLinecap="round"
              className="transition-all duration-300"
              style={{ strokeDashoffset: offset * 0.2 }}
            />
            <circle
              cx="18" cy="18" r="14"
              fill="none"
              stroke="hsl(var(--secondary))"
              strokeWidth="4"
              strokeDasharray="30 70"
              strokeDashoffset="-45"
              strokeLinecap="round"
            />
            <circle
              cx="18" cy="18" r="14"
              fill="none"
              stroke="hsl(var(--glow-pink))"
              strokeWidth="4"
              strokeDasharray="15 85"
              strokeDashoffset="-75"
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xs font-orbitron font-bold text-primary">45%</span>
          </div>
        </div>
        <div className="space-y-1 text-[9px] font-mono">
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-primary" />
            <span>Product A</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-secondary" />
            <span>Product B</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-glow-pink" />
            <span>Product C</span>
          </div>
        </div>
      </div>
    </FloatingWidget>
  );
}

// Heat map style geo widget
export function MapWidget({ className }: { className?: string }) {
  return (
    <FloatingWidget className={cn("w-44", className)} delay={1000} position="left">
      <div className="flex items-center justify-between mb-2">
        <div className="text-xs text-muted-foreground font-mono flex items-center gap-1">
          <Activity className="w-3 h-3 text-secondary" />
          Regional Activity
        </div>
        <span className="text-[9px] text-primary font-mono">LIVE</span>
      </div>
      <div className="h-20 relative overflow-hidden rounded bg-gradient-to-br from-primary/5 to-secondary/5 border border-primary/10">
        {/* Grid lines */}
        <div className="absolute inset-0 grid grid-cols-6 grid-rows-4">
          {Array.from({ length: 24 }).map((_, i) => (
            <div key={i} className="border border-primary/5" />
          ))}
        </div>
        {/* Data points with ripple effect */}
        {[
          { top: '15%', left: '20%', size: 'w-3 h-3', color: 'bg-primary', delay: '0s' },
          { top: '40%', left: '60%', size: 'w-2 h-2', color: 'bg-secondary', delay: '0.5s' },
          { top: '60%', left: '30%', size: 'w-2.5 h-2.5', color: 'bg-glow-pink', delay: '0.3s' },
          { top: '25%', left: '75%', size: 'w-2 h-2', color: 'bg-primary', delay: '0.7s' },
          { top: '70%', left: '70%', size: 'w-1.5 h-1.5', color: 'bg-secondary', delay: '1s' },
        ].map((point, i) => (
          <div
            key={i}
            className="absolute"
            style={{ top: point.top, left: point.left }}
          >
            <div className={cn(point.size, point.color, "rounded-full relative")}>
              <div 
                className={cn("absolute inset-0 rounded-full animate-ping", point.color, "opacity-75")}
                style={{ animationDelay: point.delay, animationDuration: '2s' }}
              />
            </div>
          </div>
        ))}
        {/* Connection lines */}
        <svg className="absolute inset-0 w-full h-full">
          <line x1="20%" y1="15%" x2="60%" y2="40%" stroke="hsl(var(--primary))" strokeWidth="0.5" opacity="0.3" />
          <line x1="60%" y1="40%" x2="30%" y2="60%" stroke="hsl(var(--secondary))" strokeWidth="0.5" opacity="0.3" />
          <line x1="75%" y1="25%" x2="70%" y2="70%" stroke="hsl(var(--primary))" strokeWidth="0.5" opacity="0.3" />
        </svg>
      </div>
    </FloatingWidget>
  );
}

// Real-time KPI with trend
export function KPIWidget({ className }: { className?: string }) {
  const [value, setValue] = useState(87);
  const [trend, setTrend] = useState(12);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setValue(prev => Math.max(70, Math.min(99, prev + (Math.random() > 0.5 ? 1 : -1))));
      setTrend(prev => Math.max(5, Math.min(20, prev + (Math.random() > 0.5 ? 0.5 : -0.5))));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <FloatingWidget className={cn("w-32", className)} delay={1200} position="right">
      <div className="flex items-center justify-between mb-1">
        <div className="text-xs text-muted-foreground font-mono">Conversion</div>
        <Zap className="w-3 h-3 text-yellow-400" />
      </div>
      <div className="flex items-end gap-2">
        <div className="text-3xl font-orbitron font-bold text-glow-cyan">{value}%</div>
        <div className="flex items-center text-green-400 text-xs font-mono pb-1">
          <TrendingUp className="w-3 h-3 mr-0.5" />
          {trend.toFixed(1)}%
        </div>
      </div>
      {/* Mini sparkline */}
      <div className="mt-2 h-6 flex items-end gap-0.5">
        {[30, 45, 35, 55, 45, 65, 55, 75, 65, 80, 75, 87].map((h, i) => (
          <div
            key={i}
            className="flex-1 bg-gradient-to-t from-primary/40 to-primary rounded-t transition-all"
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
    </FloatingWidget>
  );
}

// ML Model performance widget
export function MLWidget({ className }: { className?: string }) {
  const [accuracy, setAccuracy] = useState(94.2);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setAccuracy(prev => Math.max(92, Math.min(98, prev + (Math.random() - 0.5) * 0.5)));
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <FloatingWidget className={cn("w-40", className)} delay={1400} position="left">
      <div className="flex items-center justify-between mb-2">
        <div className="text-xs text-muted-foreground font-mono flex items-center gap-1">
          <Cpu className="w-3 h-3 text-glow-pink" />
          ML Pipeline
        </div>
        <div className="flex items-center gap-1">
          <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
          <span className="text-[9px] text-green-400 font-mono">ACTIVE</span>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div className="relative w-12 h-12">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
            <circle cx="18" cy="18" r="15" fill="none" stroke="hsl(var(--muted))" strokeWidth="3" />
            <circle
              cx="18" cy="18" r="15"
              fill="none"
              stroke="url(#mlGradient)"
              strokeWidth="3"
              strokeDasharray={`${accuracy} ${100 - accuracy}`}
              strokeLinecap="round"
              className="transition-all duration-500"
            />
            <defs>
              <linearGradient id="mlGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="hsl(var(--primary))" />
                <stop offset="100%" stopColor="hsl(var(--glow-pink))" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <Cpu className="w-4 h-4 text-primary" />
          </div>
        </div>
        <div className="flex-1">
          <div className="text-xs font-mono text-primary mb-1">Model Accuracy</div>
          <div className="text-xl font-orbitron font-bold">{accuracy.toFixed(1)}%</div>
          <div className="flex gap-2 mt-1 text-[9px] font-mono text-muted-foreground">
            <span>F1: 0.92</span>
            <span>AUC: 0.96</span>
          </div>
        </div>
      </div>
    </FloatingWidget>
  );
}

// NEW: Real-time line chart widget
export function LineChartWidget({ className }: { className?: string }) {
  const [points, setPoints] = useState([20, 35, 25, 45, 35, 55, 45, 60, 50, 65]);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setPoints(prev => {
        const newPoints = [...prev.slice(1), prev[prev.length - 1] + (Math.random() - 0.4) * 15];
        return newPoints.map(p => Math.max(10, Math.min(90, p)));
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const pathData = points.map((p, i) => {
    const x = (i / (points.length - 1)) * 100;
    const y = 100 - p;
    return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
  }).join(' ');

  return (
    <FloatingWidget className={cn("w-44", className)} delay={500} position="right">
      <div className="flex items-center justify-between mb-2">
        <div className="text-xs text-muted-foreground font-mono flex items-center gap-1">
          <LineChart className="w-3 h-3 text-green-400" />
          Real-time Metrics
        </div>
        <span className="text-[9px] bg-green-400/20 text-green-400 px-1.5 py-0.5 rounded font-mono">LIVE</span>
      </div>
      <div className="h-16 relative">
        <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="none">
          {/* Grid */}
          {[25, 50, 75].map(y => (
            <line key={y} x1="0" y1={y} x2="100" y2={y} stroke="hsl(var(--primary))" strokeWidth="0.3" opacity="0.2" />
          ))}
          {/* Area fill */}
          <path
            d={`${pathData} L 100 100 L 0 100 Z`}
            fill="url(#areaGradient)"
            opacity="0.3"
          />
          {/* Line */}
          <path
            d={pathData}
            fill="none"
            stroke="hsl(var(--primary))"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-all duration-300"
          />
          {/* Current point */}
          <circle
            cx="100"
            cy={100 - points[points.length - 1]}
            r="3"
            fill="hsl(var(--primary))"
            className="animate-pulse"
          />
          <defs>
            <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.5" />
              <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </FloatingWidget>
  );
}

// NEW: Data processing status widget
export function DataProcessingWidget({ className }: { className?: string }) {
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState('Processing...');
  
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          setStatus('Complete!');
          setTimeout(() => {
            setProgress(0);
            setStatus('Processing...');
          }, 2000);
          return 100;
        }
        return prev + Math.random() * 8;
      });
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <FloatingWidget className={cn("w-36", className)} delay={900} position="left">
      <div className="flex items-center justify-between mb-2">
        <div className="text-xs text-muted-foreground font-mono flex items-center gap-1">
          <Database className="w-3 h-3 text-secondary" />
          ETL Pipeline
        </div>
      </div>
      <div className="space-y-2">
        <div className="h-2 bg-muted/50 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-primary via-secondary to-glow-pink rounded-full transition-all duration-300"
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>
        <div className="flex justify-between text-[9px] font-mono">
          <span className={progress >= 100 ? 'text-green-400' : 'text-muted-foreground'}>
            {status}
          </span>
          <span className="text-primary">{Math.min(Math.round(progress), 100)}%</span>
        </div>
        <div className="flex gap-1 text-[8px] font-mono text-muted-foreground">
          <span className="px-1 py-0.5 bg-primary/10 rounded">1.2M rows</span>
          <span className="px-1 py-0.5 bg-secondary/10 rounded">12 cols</span>
        </div>
      </div>
    </FloatingWidget>
  );
}
