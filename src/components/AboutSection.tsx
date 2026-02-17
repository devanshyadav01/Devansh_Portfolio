import { GraduationCap, MapPin, Calendar } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="about" className="py-24 relative">
      {/* Background */}
      <div className="absolute inset-0 data-grid opacity-20" />
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-gradient-radial from-secondary/10 via-transparent to-transparent blur-3xl" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="opacity-0 animate-slide-in-left" style={{ animationDelay: '200ms', animationFillMode: 'forwards' }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted/40 backdrop-blur-sm border border-primary/20 mb-4">
              <span className="text-sm font-mono text-primary">{'<about />'}</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-orbitron font-bold mb-6">
              <span className="text-gradient-cyber">About Me</span>
            </h2>

            <p className="text-lg text-muted-foreground font-rajdhani leading-relaxed mb-6">
              Motivated and results-driven Computer Science Engineering undergraduate aspiring for a challenging role as a Data Analyst. Strong foundation in data analysis, statistics, data visualization, and analytical problem-solving.
            </p>

            <p className="text-lg text-muted-foreground font-rajdhani leading-relaxed mb-8">
              Experienced in working with datasets, identifying trends, and transforming raw data into meaningful insights to support informed decision-making. Passionate about data-driven problem solving and continuously learning to stay aligned with evolving industry trends.
            </p>

            {/* Location Tag */}
            <div className="flex items-center gap-2 text-primary">
              <MapPin className="w-5 h-5" />
              <span className="font-rajdhani font-medium">Mohali, Punjab, India</span>
            </div>
          </div>

          {/* Education Card */}
          <div className="opacity-0 animate-slide-in-right" style={{ animationDelay: '400ms', animationFillMode: 'forwards' }}>
            <div className="glass-card holo-border p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center text-secondary shadow-[0_0_20px_hsl(270_100%_65%/0.3)]">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-orbitron font-bold text-foreground">Education</h3>
              </div>

              <div className="space-y-6">
                {/* University */}
                <div className="relative pl-6 border-l-2 border-primary/50">
                  <div className="absolute w-3 h-3 bg-primary rounded-full -left-[7px] top-1 shadow-[0_0_10px_hsl(185_100%_50%/0.6)]" />
                  <h4 className="font-orbitron font-bold text-foreground">Chandigarh University, Punjab</h4>
                  <p className="text-primary font-rajdhani font-medium">B.E - Computer Science and Engineering</p>
                  <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      July 2026
                    </span>
                    <span className="px-2 py-0.5 rounded bg-primary/20 text-primary text-xs font-mono">
                      CGPA: 7.78
                    </span>
                  </div>
                </div>

                {/* Class XII */}
                <div className="relative pl-6 border-l-2 border-secondary/50">
                  <div className="absolute w-3 h-3 bg-secondary rounded-full -left-[7px] top-1 shadow-[0_0_10px_hsl(270_100%_65%/0.6)]" />
                  <h4 className="font-orbitron font-bold text-foreground text-sm">GSSS, Panchkula</h4>
                  <p className="text-secondary font-rajdhani font-medium text-sm">Class XII </p>
                  <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      June 2022
                    </span>
                    <span className="px-2 py-0.5 rounded bg-secondary/20 text-secondary text-xs font-mono">
                      92.8%
                    </span>
                  </div>
                </div>

                {/* Class X */}
                <div className="relative pl-6 border-l-2 border-primary/50">
                  <div className="absolute w-3 h-3 bg-primary rounded-full -left-[7px] top-1 shadow-[0_0_10px_hsl(185_100%_50%/0.6)]" />
                  <h4 className="font-orbitron font-bold text-foreground text-sm">GMSSS SCHOOL, Taraori</h4>
                  <p className="text-primary font-rajdhani font-medium text-sm">Class X</p>
                  <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      March 2020
                    </span>
                    <span className="px-2 py-0.5 rounded bg-primary/20 text-primary text-xs font-mono">
                      89%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
