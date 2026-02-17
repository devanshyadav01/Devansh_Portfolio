import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Award, ExternalLink, ArrowLeft, Calendar, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

const certifications = [
  {
    id: 1,
    title: 'Microsoft Power BI Data Analyst',
    issuer: 'Microsoft',
    platform: 'Coursera',
    date: 'December 2023',
    skills: ['Power BI', 'Data Visualization', 'DAX', 'Data Modeling'],
    description: 'Comprehensive certification covering data analysis, visualization, and reporting using Microsoft Power BI.',
    color: 'primary',
    icon: '📊',
    link: 'https://learn.microsoft.com/en-gb/users/devanshsatsangi-2194/',
  },
  {
    id: 2,
    title: 'Introduction to Data Science',
    issuer: 'CISCO',
    platform: 'Cisco Networking Academy',
    date: 'November 2023',
    skills: ['Data Science', 'Python', 'Data Analysis', 'Machine Learning'],
    description: 'Professional certification in data science fundamentals covering data analysis, visualization, and machine learning concepts.',
    color: 'secondary',
    icon: '🐍',
    link: 'https://www.coursera.org/account/accomplishments/verify/',
    pdfPaths: [
      '/certificate/Introduction_to_Data_Science_certificate.pdf',
      '/certificate/Databases and SQL for Data Science with Python.pdf'
    ],
  },
  {
    id: 3,
    title: 'Google Data Analytics Professional Certificate',
    issuer: 'Google',
    platform: 'Coursera',
    date: 'October 2023',
    skills: ['Data Analytics', 'SQL', 'Tableau', 'R'],
    description: 'Comprehensive professional certificate covering the entire data analytics process from collection to visualization.',
    color: 'primary',
    icon: '📈',
    link: 'https://learn.microsoft.com/en-gb/users/devanshsatsangi-2194/',
  },
  {
    id: 4,
    title: 'Oracle Cloud Infrastructure 2025 AI Foundations Associate',
    issuer: 'Oracle',
    platform: 'Oracle University',
    date: 'January 2025',
    skills: ['Cloud Computing', 'AI', 'Machine Learning', 'OCI'],
    description: 'Associate-level certification covering AI and machine learning foundations in Oracle Cloud Infrastructure.',
    color: 'secondary',
    icon: '☁️',
    link: 'https://catalog-education.oracle.com/pls/certview/sharebadge?id=71C4285DCCE95E007FC34E121A50EFCDDB2671F8CBDC109C3E64686D9469A83A',
    pdfPaths: [
      '/certificate/Oracle Cloud Infrastructure 2025 Certified Foundations Associate.pdf',
      '/certificate/Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate.pdf'
    ],
  },
];

export default function Certifications() {
  const navigate = useNavigate();
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const handleCertClick = (cert: typeof certifications[0]) => {
    // If certificate has PDFs, download them
    if (cert.pdfPaths) {
      cert.pdfPaths.forEach((pdfPath: string) => {
        const link = document.createElement('a');
        link.href = pdfPath;
        link.download = pdfPath.split('/').pop() || 'certificate.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      });
    }
    
    // Open the web link
    if (cert.link) {
      window.open(cert.link, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Background Effects */}
      <div className="fixed inset-0 hex-pattern opacity-20 pointer-events-none" />
      <div className="fixed top-0 left-1/4 w-[500px] h-[500px] bg-gradient-radial from-primary/20 via-transparent to-transparent blur-3xl pointer-events-none" />
      <div className="fixed bottom-0 right-1/4 w-[500px] h-[500px] bg-gradient-radial from-secondary/20 via-transparent to-transparent blur-3xl pointer-events-none" />
      
      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <div className="container mx-auto px-4 md:px-6 py-8">
          <Button
            variant="ghost"
            className="gap-2 hover:text-primary transition-colors"
            onClick={() => navigate('/')}
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="font-rajdhani">Back to Home</span>
          </Button>
        </div>

        {/* Hero Section */}
        <section className="container mx-auto px-4 md:px-6 py-12 md:py-16">
          <div className="text-center mb-8 animate-fade-in-up">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted/40 backdrop-blur-sm border border-primary/20 mb-6">
              <Award className="w-5 h-5 text-primary animate-pulse" />
              <span className="text-sm font-mono text-primary">Professional Credentials</span>
            </div>

            {/* Title */}
            <h1 className="text-5xl md:text-7xl font-orbitron font-bold mb-6">
              <span className="text-gradient-cyber">Certifications</span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg md:text-xl text-muted-foreground font-rajdhani max-w-2xl mx-auto leading-relaxed">
              A collection of professional certifications showcasing expertise in{' '}
              <span className="text-primary font-semibold">data analytics</span>,{' '}
              <span className="text-secondary font-semibold">cloud computing</span>,{' '}
              and <span className="text-primary font-semibold">emerging technologies</span>
            </p>

            {/* Stats */}
            <div className="flex flex-wrap justify-center gap-6 md:gap-12 mt-12">
              <div className="glass-card px-6 py-4 rounded-xl">
                <div className="text-3xl md:text-4xl font-orbitron font-bold text-gradient-cyber mb-1">
                  {certifications.length}
                </div>
                <div className="text-sm text-muted-foreground font-rajdhani">
                  Certifications
                </div>
              </div>
              <div className="glass-card px-6 py-4 rounded-xl">
                <div className="text-3xl md:text-4xl font-orbitron font-bold text-gradient-purple mb-1">
                  {certifications.reduce((acc, cert) => acc + cert.skills.length, 0)}
                </div>
                <div className="text-sm text-muted-foreground font-rajdhani">
                  Skills Validated
                </div>
              </div>
              <div className="glass-card px-6 py-4 rounded-xl">
                <div className="text-3xl md:text-4xl font-orbitron font-bold text-primary mb-1">
                  100%
                </div>
                <div className="text-sm text-muted-foreground font-rajdhani">
                  Completion Rate
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Certifications Grid */}
        <section className="container mx-auto px-4 md:px-6 pb-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-7xl mx-auto">
            {certifications.map((cert, index) => {
              const isPrimary = cert.color === 'primary';
              const isHovered = hoveredCard === cert.id;
              
              return (
                <div
                  key={cert.id}
                  className={cn(
                    "glass-card p-8 group cursor-pointer transition-all duration-500",
                    "opacity-0 animate-fade-in-up",
                    isHovered && "scale-[1.02] shadow-[0_0_40px_hsl(185_100%_50%/0.3)]"
                  )}
                  style={{ 
                    animationDelay: `${index * 150}ms`, 
                    animationFillMode: 'forwards' 
                  }}
                  onMouseEnter={() => setHoveredCard(cert.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                  onClick={() => handleCertClick(cert)}
                >
                  {/* Header */}
                  <div className="flex items-start gap-4 mb-6">
                    <div
                      className={cn(
                        "w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0",
                        "text-3xl transition-all duration-500",
                        isPrimary
                          ? "bg-primary/20 shadow-[0_0_30px_hsl(185_100%_50%/0.3)]"
                          : "bg-secondary/20 shadow-[0_0_30px_hsl(270_100%_65%/0.3)]",
                        isHovered && "scale-110 rotate-12"
                      )}
                    >
                      {cert.icon}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <h3 className={cn(
                        "font-orbitron font-bold text-xl mb-2 transition-colors duration-300",
                        isPrimary ? "text-foreground group-hover:text-primary" : "text-foreground group-hover:text-secondary"
                      )}>
                        {cert.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground font-rajdhani">
                        <span className={cn(
                          "font-semibold",
                          isPrimary ? "text-primary" : "text-secondary"
                        )}>
                          {cert.issuer}
                        </span>
                        <span>•</span>
                        <span>{cert.platform}</span>
                      </div>
                    </div>

                    <ExternalLink className={cn(
                      "w-5 h-5 flex-shrink-0 transition-all duration-300",
                      isHovered ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2",
                      isPrimary ? "text-primary" : "text-secondary"
                    )} />
                  </div>

                  {/* Date */}
                  <div className="flex items-center gap-2 mb-4">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground font-rajdhani">
                      {cert.date}
                    </span>
                    <CheckCircle2 className={cn(
                      "w-4 h-4 ml-auto",
                      isPrimary ? "text-primary" : "text-secondary"
                    )} />
                  </div>

                  {/* Description */}
                  <p className="text-muted-foreground font-rajdhani leading-relaxed mb-6">
                    {cert.description}
                  </p>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-2">
                    {cert.skills.map((skill) => (
                      <span
                        key={skill}
                        className={cn(
                          "px-3 py-1 rounded-full text-xs font-medium font-rajdhani",
                          "transition-all duration-300",
                          isPrimary
                            ? "bg-primary/10 text-primary border border-primary/30"
                            : "bg-secondary/10 text-secondary border border-secondary/30",
                          isHovered && "scale-105"
                        )}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  {/* Hover Glow Effect */}
                  <div 
                    className={cn(
                      "absolute inset-0 rounded-xl pointer-events-none transition-opacity duration-500",
                      isPrimary 
                        ? "bg-gradient-to-br from-primary/5 to-transparent"
                        : "bg-gradient-to-br from-secondary/5 to-transparent",
                      isHovered ? "opacity-100" : "opacity-0"
                    )}
                  />
                </div>
              );
            })}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16 animate-fade-in-up space-y-6" style={{ animationDelay: '600ms', animationFillMode: 'forwards' }}>
            <div className="glass-card inline-block px-8 py-6 rounded-2xl">
              <p className="text-lg font-rajdhani text-muted-foreground mb-4">
                Ready to discuss opportunities?
              </p>
              <Button
                onClick={() => navigate('/#contact')}
                className="font-orbitron text-sm shadow-[0_0_20px_hsl(185_100%_50%/0.4)] hover:shadow-[0_0_30px_hsl(185_100%_50%/0.6)]"
              >
                Get In Touch
              </Button>
            </div>
            
            <div className="glass-card inline-block px-8 py-6 rounded-2xl ml-4">
              <p className="text-lg font-rajdhani text-muted-foreground mb-4">
                Explore all lifetime certificates
              </p>
              <Button
                onClick={() => navigate('/all-certificates')}
                variant="secondary"
                className="font-orbitron text-sm"
              >
                View All Certificates
              </Button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
