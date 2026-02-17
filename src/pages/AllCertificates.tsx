import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Award, ExternalLink, ArrowLeft, Calendar, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

interface Certificate {
  title: string;
  category: string;
  date?: string;
  description?: string;
  icon: string;
  pdfPath: string;
  link?: string;
  color: 'primary' | 'secondary';
}

const allCertificates: Certificate[] = [
  // Data Analytics & Science
  {
    title: 'Introduction to Data Science',
    category: 'Data Science',
    date: 'November 2023',
    description: 'Fundamentals of data science and analysis',
    icon: '📊',
    pdfPath: '/certificate/Introduction_to_Data_Science_certificate.pdf',
    color: 'primary',
  },
  {
    title: 'Exploratory Data Analysis for Machine Learning',
    category: 'Data Science',
    date: '2023',
    description: 'Advanced data exploration techniques',
    icon: '🔍',
    pdfPath: '/certificate/Exploratory Data Analysis for Machine Learning.pdf',
    color: 'primary',
  },
  {
    title: 'Introduction to R Programming for Data Science',
    category: 'Data Science',
    date: '2023',
    description: 'R programming for statistical analysis',
    icon: '📈',
    pdfPath: '/certificate/Introduction to R Programming for Data Science.pdf',
    color: 'primary',
  },
  {
    title: 'Databases and SQL for Data Science with Python',
    category: 'Data Science',
    date: '2023',
    description: 'SQL and database management for data science',
    icon: '🗄️',
    pdfPath: '/certificate/Databases and SQL for Data Science with Python.pdf',
    color: 'primary',
  },
  {
    title: 'SQL - A Practical Introduction for Querying',
    category: 'Data Science',
    date: '2023',
    description: 'Query databases effectively with SQL',
    icon: '💾',
    pdfPath: '/certificate/SQL- A Practical Introduction for Querying.pdf',
    color: 'primary',
  },
  {
    title: 'Introduction to Relational Databases (RDBMS)',
    category: 'Data Science',
    date: '2023',
    description: 'Relational database concepts and design',
    icon: '🔗',
    pdfPath: '/certificate/Introduction to Relational Databases (RDBMS).pdf',
    color: 'primary',
  },
  {
    title: 'Introduction to Databases',
    category: 'Data Science',
    date: '2023',
    description: 'Database fundamentals and architecture',
    icon: '📚',
    pdfPath: '/certificate/Introduction to Databases.pdf',
    color: 'primary',
  },
  {
    title: 'NoSQL, Big Data, and Spark Foundation',
    category: 'Data Science',
    date: '2023',
    description: 'Big data processing with NoSQL and Spark',
    icon: '⚡',
    pdfPath: '/certificate/NoSQL, Big Data, and spark foundation.pdf',
    color: 'primary',
  },
  {
    title: 'Introduction to Big Data with Spark and Hadoop',
    category: 'Data Science',
    date: '2023',
    description: 'Big data frameworks and distributed computing',
    icon: '🌐',
    pdfPath: '/certificate/Introduction to Big Data with Spark and Hadoop.pdf',
    color: 'primary',
  },
  {
    title: 'Machine Learning with Apache Spark',
    category: 'Data Science',
    date: '2023',
    description: 'Machine learning at scale with Spark',
    icon: '🤖',
    pdfPath: '/certificate/Machine Learning with Apache Spark.pdf',
    color: 'primary',
  },
  {
    title: 'Supervised Learning',
    category: 'Data Science',
    date: '2023',
    description: 'Supervised learning algorithms and techniques',
    icon: '🎯',
    pdfPath: '/certificate/Supervised Learning.pdf',
    color: 'primary',
  },
  {
    title: 'Supervised Machine Learning Regression',
    category: 'Data Science',
    date: '2023',
    description: 'Regression models and predictive analytics',
    icon: '📉',
    pdfPath: '/certificate/Supervised Machine Learning Regression.pdf',
    color: 'primary',
  },
  {
    title: 'Unsupervised Machine Learning',
    category: 'Data Science',
    date: '2023',
    description: 'Clustering and dimensionality reduction',
    icon: '🔬',
    pdfPath: '/certificate/Unsupervised Machine Learning.pdf',
    color: 'primary',
  },

  // Cloud & Infrastructure
  {
    title: 'Oracle Cloud Infrastructure 2025 Certified Foundations Associate',
    category: 'Cloud & Infrastructure',
    date: 'January 2025',
    description: 'OCI fundamentals and core services',
    icon: '☁️',
    pdfPath: '/certificate/Oracle Cloud Infrastructure 2025 Certified Foundations Associate.pdf',
    link: 'https://catalog-education.oracle.com/pls/certview/sharebadge?id=71C4285DCCE95E007FC34E121A50EFCDDB2671F8CBDC109C3E64686D9469A83A',
    color: 'secondary',
  },
  {
    title: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate',
    category: 'Cloud & Infrastructure',
    date: 'January 2025',
    description: 'AI and machine learning on Oracle Cloud',
    icon: '🤖',
    pdfPath: '/certificate/Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate.pdf',
    link: 'https://catalog-education.oracle.com/pls/certview/sharebadge?id=71C4285DCCE95E007FC34E121A50EFCDDB2671F8CBDC109C3E64686D9469A83A',
    color: 'secondary',
  },

  // Networking & 5G
  {
    title: '5G Mobile Networks',
    category: 'Networking & 5G',
    date: '2023',
    description: '5G network architecture and technologies',
    icon: '📡',
    pdfPath: '/certificate/5G Mobile Networks.pdf',
    color: 'primary',
  },
  {
    title: '5G Network Architecture and Protocols',
    category: 'Networking & 5G',
    date: '2023',
    description: 'Advanced 5G protocol design',
    icon: '🛰️',
    pdfPath: '/certificate/5G Network Architecture and Protocols.pdf',
    color: 'primary',
  },
  {
    title: 'Wireless Communications for Everybody',
    category: 'Networking & 5G',
    date: '2023',
    description: 'Wireless communication fundamentals',
    icon: '📶',
    pdfPath: '/certificate/Wireless Communications for Everybody.pdf',
    color: 'primary',
  },
  {
    title: 'Principles and Technologies of 5G Mobile Networks',
    category: 'Networking & 5G',
    date: '2023',
    description: '5G principles and implementation',
    icon: '🔌',
    pdfPath: '/certificate/Principles and Technologies of 5G Mobile Networks.pdf',
    color: 'primary',
  },
  {
    title: 'Use Cases, the Future of 5G, and Beyond',
    category: 'Networking & 5G',
    date: '2023',
    description: '5G applications and future technologies',
    icon: '🚀',
    pdfPath: '/certificate/Use Cases, the Future of 5G, and Beyond.pdf',
    color: 'primary',
  },
  {
    title: '4G Network Fundamentals',
    category: 'Networking & 5G',
    date: '2023',
    description: '4G LTE basics and architecture',
    icon: '📱',
    pdfPath: '/certificate/4G Network Fundamentals.pdf',
    color: 'primary',
  },

  // Security
  {
    title: 'Network Defense Essentials (NDE)',
    category: 'Cybersecurity & Defense',
    date: '2023',
    description: 'Network security and defense mechanisms',
    icon: '🛡️',
    pdfPath: '/certificate/Network Defense Essentials (NDE).pdf',
    color: 'secondary',
  },
  {
    title: 'Digital Forensics Essentials (DFE)',
    category: 'Cybersecurity & Defense',
    date: '2023',
    description: 'Digital evidence collection and analysis',
    icon: '🔐',
    pdfPath: '/certificate/Digital Forensics Essentials (DFE).pdf',
    color: 'secondary',
  },
  {
    title: 'Cybersecurity Attack and Defense Fundamentals',
    category: 'Cybersecurity & Defense',
    date: '2023',
    description: 'Cyber attack strategies and defenses',
    icon: '⚔️',
    pdfPath: '/certificate/Cybersecurity Attack and defense fundamentals.pdf',
    color: 'secondary',
  },

  // Other
  {
    title: 'Project Planning and Machine Learning',
    category: 'Professional Development',
    date: '2023',
    description: 'Project management in ML projects',
    icon: '📋',
    pdfPath: '/certificate/Project Planning and Machine Learning.pdf',
    color: 'primary',
  },
  {
    title: 'Successful Negotiation: Essential Strategies and Skills',
    category: 'Professional Development',
    date: '2023',
    description: 'Negotiation and communication skills',
    icon: '🤝',
    pdfPath: '/certificate/Successful Negotiation Essential Strategies and skills.pdf',
    color: 'primary',
  },
  {
    title: 'Modeling and Debugging Embedded Systems',
    category: 'Professional Development',
    date: '2023',
    description: 'Embedded systems design and debugging',
    icon: '🔧',
    pdfPath: '/certificate/Modeling and Debugging Embedded Systems.pdf',
    color: 'primary',
  },
];

// Group certificates by category
const groupedCertificates = allCertificates.reduce((acc, cert) => {
  const categoryIndex = acc.findIndex(g => g.category === cert.category);
  if (categoryIndex === -1) {
    acc.push({ category: cert.category, certificates: [cert] });
  } else {
    acc[categoryIndex].certificates.push(cert);
  }
  return acc;
}, [] as Array<{ category: string; certificates: Certificate[] }>);

// Sort by Data Science first, then others
const sortedGroups = groupedCertificates.sort((a, b) => {
  if (a.category === 'Data Science') return -1;
  if (b.category === 'Data Science') return 1;
  return a.category.localeCompare(b.category);
});

export default function AllCertificates() {
  const navigate = useNavigate();
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  const handleDownload = (pdfPath: string) => {
    const link = document.createElement('a');
    link.href = pdfPath;
    link.download = pdfPath.split('/').pop() || 'certificate.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCertClick = (cert: Certificate) => {
    // Download the certificate
    handleDownload(cert.pdfPath);
    
    // Open the web link if available
    if (cert.link) {
      setTimeout(() => {
        window.open(cert.link, '_blank', 'noopener,noreferrer');
      }, 500);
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
            onClick={() => navigate('/certifications')}
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="font-rajdhani">Back to Featured</span>
          </Button>
        </div>

        {/* Hero Section */}
        <section className="container mx-auto px-4 md:px-6 py-12 md:py-16">
          <div className="text-center mb-8 animate-fade-in-up">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted/40 backdrop-blur-sm border border-primary/20 mb-6">
              <Award className="w-5 h-5 text-primary animate-pulse" />
              <span className="text-sm font-mono text-primary">Lifetime Achievements</span>
            </div>

            {/* Title */}
            <h1 className="text-5xl md:text-7xl font-orbitron font-bold mb-6">
              <span className="text-gradient-cyber">All Certificates</span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg md:text-xl text-muted-foreground font-rajdhani max-w-3xl mx-auto leading-relaxed">
              A comprehensive collection of {allCertificates.length} professional certifications across{' '}
              <span className="text-primary font-semibold">Data Science</span>,{' '}
              <span className="text-secondary font-semibold">Cloud Infrastructure</span>,{' '}
              <span className="text-primary font-semibold">Networking</span>,{' '}
              <span className="text-secondary font-semibold">Security</span>, and more.
            </p>
          </div>
        </section>

        {/* Certificates by Category */}
        <section className="container mx-auto px-4 md:px-6 pb-24">
          {sortedGroups.map((group, groupIndex) => (
            <div key={group.category} className="mb-20">
              {/* Category Header */}
              <div className="mb-8 animate-fade-in-up" style={{ animationDelay: `${groupIndex * 100}ms` }}>
                <h2 className="text-3xl md:text-4xl font-orbitron font-bold">
                  <span className={cn(
                    group.category === 'Data Science' 
                      ? 'text-gradient-cyber' 
                      : 'text-gradient-purple'
                  )}>
                    {group.category}
                  </span>
                </h2>
                <div className="h-1 w-20 bg-gradient-to-r from-primary to-secondary mt-2 rounded-full" />
              </div>

              {/* Certificates Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {group.certificates.map((cert, index) => {
                  const isPrimary = cert.color === 'primary';
                  const cardId = `${group.category}-${cert.title}`;
                  const isHovered = hoveredCard === cardId;

                  return (
                    <div
                      key={cert.title}
                      className={cn(
                        "glass-card p-6 group cursor-pointer transition-all duration-500",
                        "opacity-0 animate-fade-in-up",
                        isHovered && "scale-[1.02] shadow-[0_0_40px_hsl(185_100%_50%/0.3)]"
                      )}
                      style={{
                        animationDelay: `${(groupIndex * 100) + (index * 50)}ms`,
                        animationFillMode: 'forwards'
                      }}
                      onMouseEnter={() => setHoveredCard(cardId)}
                      onMouseLeave={() => setHoveredCard(null)}
                      onClick={() => handleCertClick(cert)}
                    >
                      {/* Icon */}
                      <div
                        className={cn(
                          "w-12 h-12 rounded-xl flex items-center justify-center mb-4",
                          "text-2xl transition-all duration-500",
                          isPrimary
                            ? "bg-primary/20 shadow-[0_0_20px_hsl(185_100%_50%/0.2)]"
                            : "bg-secondary/20 shadow-[0_0_20px_hsl(270_100%_65%/0.2)]",
                          isHovered && "scale-110 rotate-12"
                        )}
                      >
                        {cert.icon}
                      </div>

                      {/* Title */}
                      <h3 className={cn(
                        "font-orbitron font-bold text-lg mb-2 transition-colors duration-300 line-clamp-2",
                        isPrimary ? "text-foreground group-hover:text-primary" : "text-foreground group-hover:text-secondary"
                      )}>
                        {cert.title}
                      </h3>

                      {/* Description */}
                      {cert.description && (
                        <p className="text-sm text-muted-foreground font-rajdhani mb-3 line-clamp-2">
                          {cert.description}
                        </p>
                      )}

                      {/* Date */}
                      {cert.date && (
                        <div className="flex items-center gap-2 text-xs text-muted-foreground font-rajdhani mb-4">
                          <Calendar className="w-3 h-3" />
                          {cert.date}
                        </div>
                      )}

                      {/* Download Icon */}
                      <div className="flex items-center gap-2">
                        <Download className={cn(
                          "w-4 h-4 transition-all duration-300",
                          isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2",
                          isPrimary ? "text-primary" : "text-secondary"
                        )} />
                        <span className={cn(
                          "text-xs font-rajdhani font-medium transition-all duration-300",
                          isHovered ? "opacity-100" : "opacity-0",
                          isPrimary ? "text-primary" : "text-secondary"
                        )}>
                          Download
                        </span>
                      </div>

                      {/* Hover Glow */}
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
            </div>
          ))}

          {/* Summary Stats */}
          <div className="mt-20 glass-card p-8 rounded-2xl text-center animate-fade-in-up" style={{ animationDelay: '600ms' }}>
            <h3 className="text-2xl font-orbitron font-bold mb-6">Achievement Summary</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div>
                <div className="text-4xl font-bold text-primary mb-2">{allCertificates.length}</div>
                <div className="text-sm text-muted-foreground font-rajdhani">Total Certificates</div>
              </div>
              {sortedGroups.map(group => (
                <div key={group.category}>
                  <div className="text-4xl font-bold text-secondary mb-2">{group.certificates.length}</div>
                  <div className="text-sm text-muted-foreground font-rajdhani">{group.category.split(' ')[0]}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
