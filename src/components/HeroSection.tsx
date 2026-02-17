import { Button } from '@/components/ui/button';
import ParticleSphere from './ParticleSphere';
import TypingEffect from './TypingEffect';
import { ChartWidget, SQLWidget, PieChartWidget, MapWidget, KPIWidget, MLWidget, LineChartWidget, DataProcessingWidget } from './FloatingWidget';
import { ArrowRight, Mail } from 'lucide-react';
import { useRef } from 'react';

const stats = [
  { value: '500+', label: 'Data Stories' },
  { value: '10+', label: 'Certifications' },
  { value: '8+', label: 'Projects Built' },
];

export default function HeroSection() {
  const downloadInProgressRef = useRef(false);

  const handleDownloadResume = (e: React.MouseEvent) => {
    e.preventDefault();
    
    // Prevent multiple downloads
    if (downloadInProgressRef.current) return;
    downloadInProgressRef.current = true;
    
    const link = document.createElement('a');
    link.href = '/certificate/DEVANSH_Data_analyst.pdf';
    link.download = 'DEVANSH_Data_analyst.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Reset after download completes
    setTimeout(() => {
      downloadInProgressRef.current = false;
    }, 1000);
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 hex-pattern" />
      <div className="absolute inset-0 data-grid opacity-30" />

      {/* Gradient Overlays */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-gradient-radial from-primary/10 via-transparent to-transparent blur-3xl" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-gradient-radial from-secondary/10 via-transparent to-transparent blur-3xl" />

      {/* 3D Sphere */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-full md:w-2/3 h-full pointer-events-none md:pointer-events-auto">
        <ParticleSphere />
      </div>

      {/* Floating Widgets - Hidden on mobile for cleaner look */}
      {/* Crazy Analysis Dashboard - Tech Tree Layout */}
      <div className="hidden lg:block absolute inset-y-0 right-0 w-[45%] pointer-events-none z-20">

        {/* Main Data Bus Line */}
        <div className="absolute left-8 top-[15%] bottom-[15%] w-0.5 bg-gradient-to-b from-transparent via-primary/50 to-transparent">
          <div className="absolute top-0 left-0 w-full h-full bg-primary/20 animate-pulse" />
        </div>

        {/* Dashboard Groups */}
        <div className="h-full flex flex-col justify-center gap-12 py-20">

          {/* Top Cluster - Revenue & Analytics */}
          <div className="relative group">
            <div className="absolute top-1/2 left-8 w-12 h-px bg-gradient-to-r from-primary/50 to-transparent" />
            <div className="absolute top-1/2 left-8 w-2 h-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary shadow-[0_0_10px_rgba(0,255,255,0.8)]" />

            <div className="pl-24 space-y-4 pointer-events-auto">
              <div className="flex gap-4 items-center">
                <div className="scale-[0.6] origin-left hover:scale-100 transition-transform duration-300">
                  <LineChartWidget />
                </div>
                <div className="absolute left-[280px] -top-8 scale-[0.6] origin-left hover:scale-100 transition-transform duration-300 delay-100">
                  <ChartWidget />
                </div>
              </div>
            </div>
          </div>

          {/* Middle Cluster - Deep Learning & Query */}
          <div className="relative group pl-12">
            <div className="absolute top-1/2 left-8 w-16 h-px bg-gradient-to-r from-secondary/50 to-transparent" />
            <div className="absolute top-1/2 left-8 w-2 h-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-secondary shadow-[0_0_10px_rgba(168,85,247,0.8)]" />

            <div className="flex flex-col gap-2 pointer-events-auto">
              <div className="flex justify-start gap-4">
                <div className="scale-[0.6] origin-left hover:scale-100 transition-transform duration-300">
                  <SQLWidget />
                </div>
              </div>
              <div className="absolute left-[240px] top-6 scale-[0.6] origin-left hover:scale-100 transition-transform duration-300 delay-75">
                <MLWidget />
              </div>
            </div>
          </div>

          {/* Bottom Cluster - Operations & Map */}
          <div className="relative group">
            <div className="absolute top-1/2 left-8 w-12 h-px bg-gradient-to-r from-primary/50 to-transparent" />
            <div className="absolute top-1/2 left-8 w-2 h-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-glow-pink shadow-[0_0_10px_rgba(236,72,153,0.8)]" />

            <div className="pl-20 pointer-events-auto">
              <div className="flex flex-wrap gap-4">
                <div className="scale-[0.6] origin-left hover:scale-100 transition-transform duration-300">
                  <MapWidget />
                </div>
                <div className="absolute left-[220px] -bottom-8 scale-[0.6] origin-left hover:scale-100 transition-transform duration-300 delay-100">
                  <DataProcessingWidget />
                </div>
                <div className="absolute left-[380px] bottom-[80px] scale-[0.6] origin-left hover:scale-100 transition-transform duration-300">
                  <KPIWidget />
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-2xl">
          {/* Terminal-style tagline */}
          <div className="mb-6 opacity-0 animate-fade-in" style={{ animationDelay: '200ms' }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted/40 backdrop-blur-sm border border-primary/20">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              <span className="text-sm font-mono text-muted-foreground">Available for opportunities</span>
            </div>
          </div>

          {/* Name */}
          <h1 className="text-5xl md:text-7xl font-orbitron font-bold mb-4 opacity-0 animate-fade-in" style={{ animationDelay: '400ms' }}>
            <span className="text-foreground">Devansh</span>
          </h1>

          {/* Role */}
          <div className="mb-4 opacity-0 animate-fade-in" style={{ animationDelay: '600ms' }}>
            <h2 className="text-2xl md:text-3xl font-rajdhani font-semibold">
              <span className="text-primary">Data Analyst</span>
              <span className="text-muted-foreground"> & </span>
              <span className="text-gradient-purple">Engineer</span>
            </h2>
          </div>

          {/* Typing Effect */}
          <div className="mb-8 opacity-0 animate-fade-in h-8" style={{ animationDelay: '800ms' }}>
            <TypingEffect
              text="Transforming Raw Data into Actionable Insights"
              className="text-lg md:text-xl font-mono text-muted-foreground"
              speed={50}
              delay={1000}
            />
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-8 mb-10 opacity-0 animate-fade-in-up" style={{ animationDelay: '1200ms' }}>
            {stats.map((stat, index) => (
              <div key={stat.label} className="text-center md:text-left">
                <div className="text-4xl md:text-5xl font-orbitron font-bold text-glow-cyan">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground font-rajdhani tracking-wide">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 opacity-0 animate-fade-in-up" style={{ animationDelay: '1400ms' }}>
            <Button onClick={handleDownloadResume} variant="hero" size="xl">
              Analyze Data
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <a href="#contact">
              <Button variant="heroOutline" size="xl">
                <Mail className="w-5 h-5 mr-2" />
                Get In Touch
              </Button>
            </a>
          </div>
        </div>
      </div>


    </section>
  );
}
