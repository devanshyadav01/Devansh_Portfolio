import { cn } from '@/lib/utils';
import { ExternalLink, Database, BarChart2, ShoppingCart, Github } from 'lucide-react';
import { Button } from '@/components/ui/button';

const projects = [
  {
    title: 'India Election Result Analysis 2024',
    description: 'Comprehensive SQL-based analysis of India General Election 2024 results, covering vote distribution, winning margins, and party-wise seat performance.',
    tech: ['SQL', 'Data Analysis', 'EVM Analysis'],
    icon: Database,
    color: 'primary',
    highlights: [
      'Vote distribution analysis',
      'Constituency & state-level insights',
      'EVM vs postal vote breakdowns',
    ],
    date: 'October 2024',
    github: 'https://github.com/devanshyadav01',
  },
  {
    title: 'Sales & Customer Insights Dashboard',
    description: 'Interactive Power BI dashboards with KPIs including Total Sales, Average Sales, Item Count, and Average Rating for Blinkit\'s data-driven decision-making.',
    tech: ['SQL', 'Excel', 'Python', 'Power BI'],
    icon: BarChart2,
    color: 'secondary',
    highlights: [
      'Customer satisfaction metrics',
      'Inventory distribution analysis',
      'Interactive KPI dashboards',
    ],
    date: 'July 2025',
    github: 'https://github.com/devanshyadav01',
  },
  {
    title: 'Ecommerce Sales Analysis Dashboard',
    description: 'Interactive Excel dashboard to analyze ecommerce sales trends, customer behavior, and product performance with pivot tables and advanced functions.',
    tech: ['Excel', 'Pivot Tables', 'Data Visualization'],
    icon: ShoppingCart,
    color: 'primary',
    highlights: [
      'Revenue & profit tracking',
      'Regional performance analysis',
      'Customer behavior insights',
    ],
    date: 'July 2025',
    github: 'https://github.com/devanshyadav01',
  },
  {
    title: 'Customer Churn & Revenue Analysis',
    description: 'Performed end-to-end data analysis on customer churn data using Python. Cleaned and analyzed 1K+ customer records to identify churn drivers. Built predictive churn model with 80%+ accuracy. Delivered actionable business insights to reduce customer attrition.',
    tech: ['Python', 'Pandas', 'Machine Learning'],
    icon: BarChart2,
    color: 'secondary',
    highlights: [
      'End-to-end churn analysis',
      'Data cleaning & feature engineering',
      'Predictive model (80%+ accuracy)',
      'Business insights for retention',
    ],
    date: 'October 2025',
    github: 'https://github.com/devanshyadav01',
  },
  {
    title: 'Retail Inventory Optimization',
    description: 'Developed a data-driven solution to optimize inventory levels for a retail chain using Python and SQL. Reduced overstock by 18% and improved stock-out rates through demand forecasting and ABC analysis.',
    tech: ['Python', 'SQL', 'Data Visualization'],
    icon: Database,
    color: 'primary',
    highlights: [
      'Demand forecasting',
      'ABC inventory analysis',
      'Reduced overstock by 18%',
      'Improved stock-out rates',
    ],
    date: 'March 2025',
    github: 'https://github.com/devanshyadav01',
  },
  {
    title: 'Marketing Campaign Effectiveness Analysis',
    description: 'Analyzed multi-channel marketing campaign data to measure ROI and customer engagement. Utilized Python and Tableau to visualize campaign performance and provided recommendations to increase conversion rates.',
    tech: ['Python', 'Tableau', 'Data Analysis'],
    icon: BarChart2,
    color: 'secondary',
    highlights: [
      'ROI measurement',
      'Customer engagement analysis',
      'Campaign performance dashboards',
      'Conversion rate optimization',
    ],
    date: 'June 2025',
    github: 'https://github.com/devanshyadav01',
  },
];

interface ProjectCardProps {
  project: typeof projects[0];
  index: number;
}

function ProjectCard({ project, index }: ProjectCardProps) {
  const Icon = project.icon;
  const isPrimary = project.color === 'primary';

  const handleGitHubClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (project.github) {
      window.open(project.github, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div
      className={cn(
        "glass-card overflow-hidden group flex flex-col h-full",
        "opacity-0 animate-fade-in-up"
      )}
      style={{ animationDelay: `${index * 150}ms`, animationFillMode: 'forwards' }}
    >
      {/* Header */}
      <div className="p-6 border-b border-border/50">
        <div className="flex items-start justify-between mb-4">
          <div
            className={cn(
              "w-14 h-14 rounded-xl flex items-center justify-center",
              "transition-all duration-300 group-hover:scale-110",
              isPrimary
                ? "bg-primary/20 text-primary shadow-[0_0_25px_hsl(185_100%_50%/0.4)]"
                : "bg-secondary/20 text-secondary shadow-[0_0_25px_hsl(270_100%_65%/0.4)]"
            )}
          >
            <Icon className="w-7 h-7" />
          </div>
          <span className="text-xs font-mono text-muted-foreground">{project.date}</span>
        </div>

        <h3 className="text-xl font-orbitron font-bold mb-2 text-foreground group-hover:text-primary transition-colors">
          {project.title}
        </h3>

        <p className="text-sm text-muted-foreground font-rajdhani leading-relaxed">
          {project.description}
        </p>
      </div>

      {/* Tech Stack */}
      <div className="p-6 border-b border-border/50">
        <div className="flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className={cn(
                "px-3 py-1 rounded-full text-xs font-mono",
                isPrimary
                  ? "bg-primary/10 text-primary border border-primary/30"
                  : "bg-secondary/10 text-secondary border border-secondary/30"
              )}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Highlights and Button - flex grow for highlights, button at bottom */}
      <div className="flex flex-col flex-1 p-6">
        <div className="space-y-2 mb-4">
          {project.highlights.map((highlight, i) => (
            <div key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
              <span className={cn(
                "w-1.5 h-1.5 rounded-full",
                isPrimary ? "bg-primary" : "bg-secondary"
              )} />
              {highlight}
            </div>
          ))}
        </div>
        <div className="mt-auto">
          <Button
            onClick={handleGitHubClick}
            variant="ghost"
            className={cn(
              "w-full justify-center gap-2",
              isPrimary ? "hover:text-primary" : "hover:text-secondary"
            )}
          >
            View on GitHub
            <Github className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-24 relative">
      {/* Background */}
      <div className="absolute inset-0 data-grid opacity-20" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-radial from-secondary/10 via-transparent to-transparent blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-radial from-primary/10 via-transparent to-transparent blur-3xl" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted/40 backdrop-blur-sm border border-secondary/20 mb-4">
            <span className="text-sm font-mono text-secondary">{'<projects />'}</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-orbitron font-bold mb-4">
            <span className="text-gradient-purple">Data Projects</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-rajdhani">
            End-to-end analytical solutions transforming raw data into meaningful insights
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
