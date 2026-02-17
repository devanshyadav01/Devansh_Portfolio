import { cn } from '@/lib/utils';
import { Code, Database, BarChart3, Brain, GitBranch, Cloud } from 'lucide-react';
import { useState } from 'react';

const skillCategories = [
  {
    title: 'Programming',
    icon: Code,
    skills: ['Python', 'C++', 'SQL', 'HTML', 'CSS'],
    color: 'cyan',
    description: 'Core logic & algorithms'
  },
  {
    title: 'Data Science',
    icon: Brain,
    skills: ['Statistics', 'Scikit-learn', 'TensorFlow', 'A/B Testing', 'Data Modeling'],
    color: 'purple',
    description: 'ML & predictive analytics'
  },
  {
    title: 'Data Tools',
    icon: Database,
    skills: ['MySQL', 'Pandas', 'NumPy', 'Power BI', 'Tableau'],
    color: 'purple',
    description: 'Processing & Storage'
  },
  {
    title: 'Visualization',
    icon: BarChart3,
    skills: ['Power BI', 'Excel', 'Tableau', 'Google Analytics'],
    color: 'cyan',
    description: 'Visual Storytelling'
  },
  {
    title: 'ML & Analytics',
    icon: Brain,
    skills: ['Data Analysis', 'Problem Solving', 'Complexity Analysis', 'EDA'],
    color: 'purple',
    description: 'Intelligence Layer'
  },
  {
    title: 'Development',
    icon: GitBranch,
    skills: ['Git', 'GitHub', 'VS Code', 'Vercel'],
    color: 'cyan',
    description: 'Version Control & CI/CD'
  },
  {
    title: 'Cloud & APIs',
    icon: Cloud,
    skills: ['Oracle Cloud AI', 'REST APIs', 'Data Pipelines'],
    color: 'purple',
    description: 'Infrastructure'
  },
];

export default function SkillsSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute inset-0 bg-background">
        <div className="absolute inset-0 hex-pattern opacity-30" />
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-radial from-primary/10 via-transparent to-transparent opacity-50" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-orbitron font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-500 to-cyan-400 animate-gradient-x">
              TECHNICAL ARSENAL
            </span>
          </h2>
          <div className="h-1 w-32 mx-auto bg-gradient-to-r from-transparent via-primary to-transparent" />
        </div>

        {/* Hexagonal Grid Layout */}
        <div className="flex flex-wrap justify-center gap-8 max-w-6xl mx-auto perspective-1000">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            const isHovered = hoveredIndex === index;
            const isCyan = category.color === 'cyan';

            return (
              <div
                key={index}
                className="relative group w-[300px] h-[340px] transition-all duration-500 hover:z-50 hover:scale-110"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {/* Hexagon Shape Container using Clip Path */}
                <div
                  className={cn(
                    "absolute inset-0 bg-background/80 backdrop-blur-xl transition-all duration-500",
                    isCyan ? "shadow-[0_0_30px_rgba(34,211,238,0.2)]" : "shadow-[0_0_30px_rgba(168,85,247,0.2)]",
                    isHovered && "bg-background/95"
                  )}
                  style={{
                    clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)"
                  }}
                >
                  {/* Glowing Border effect */}
                  <div
                    className={cn(
                      "absolute inset-0 opacity-50 transition-opacity duration-300",
                      isCyan ? "bg-gradient-to-b from-cyan-500/20 to-transparent" : "bg-gradient-to-b from-purple-500/20 to-transparent",
                      isHovered ? "opacity-100" : "opacity-50"
                    )}
                  />

                  {/* Content */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center pt-12 pb-12">
                    {/* Icon Container with Rings */}
                    <div className="relative mb-6">
                      <div className={cn(
                        "absolute inset-0 rounded-full animate-ping opacity-20",
                        isCyan ? "bg-cyan-500" : "bg-purple-500"
                      )} />
                      <div className={cn(
                        "relative w-16 h-16 rounded-2xl flex items-center justify-center border transition-all duration-300",
                        isCyan ? "border-cyan-500/50 bg-cyan-950/30 text-cyan-400" : "border-purple-500/50 bg-purple-950/30 text-purple-400",
                        isHovered && "scale-110 rotate-3"
                      )}>
                        <Icon className="w-8 h-8" />
                      </div>
                    </div>

                    <h3 className={cn(
                      "text-2xl font-orbitron font-bold mb-2 tracking-wider",
                      isCyan ? "text-cyan-100" : "text-purple-100"
                    )}>
                      {category.title}
                    </h3>

                    <p className="text-xs font-mono text-muted-foreground mb-4 uppercase tracking-widest">
                      {category.description}
                    </p>

                    {/* Skill Tags */}
                    <div className="flex flex-wrap justify-center gap-2 content-center">
                      {category.skills.map((skill, i) => (
                        <span
                          key={i}
                          className={cn(
                            "px-2 py-1 text-[10px] uppercase font-bold rounded-sm border transition-all duration-300 hover:scale-105",
                            isCyan
                              ? "border-cyan-500/30 bg-cyan-500/10 text-cyan-300 hover:bg-cyan-500/20 hover:border-cyan-400"
                              : "border-purple-500/30 bg-purple-500/10 text-purple-300 hover:bg-purple-500/20 hover:border-purple-400"
                          )}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Decorative Connecting Lines (Pseudo-elements simulation) */}
                <div className={cn(
                  "absolute top-1/2 left-full w-8 h-[2px] -translate-y-1/2 opacity-0 transition-opacity duration-300",
                  (index + 1) % 3 !== 0 && "opacity-30", // Show lines between items in a row
                  isCyan ? "bg-cyan-500" : "bg-purple-500"
                )} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
