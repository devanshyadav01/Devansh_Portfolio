import { cn } from '@/lib/utils';
import { Award, ExternalLink, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const certifications = [
  {
    title: 'Microsoft Power BI Data Analyst',
    issuer: 'Microsoft | Coursera',
    color: 'primary',
    link: 'https://learn.microsoft.com/en-gb/users/devanshsatsangi-2194/',
  },
  {
    title: 'Introduction to Data Science',
    issuer: 'CISCO | Cisco Networking Academy',
    color: 'secondary',
    link: 'https://www.coursera.org/account/accomplishments/verify/',
    pdfPaths: [
      '/certificate/Introduction_to_Data_Science_certificate.pdf',
      '/certificate/Databases and SQL for Data Science with Python.pdf'
    ],
  },
  {
    title: 'Google Data Analytics Professional Certificate',
    issuer: 'Google | Coursera',
    color: 'primary',
    link: 'https://learn.microsoft.com/en-gb/users/devanshsatsangi-2194/',
  },
  {
    title: 'Oracle Cloud Infrastructure 2025 AI Foundations Associate',
    issuer: 'Oracle',
    color: 'secondary',
    link: 'https://catalog-education.oracle.com/pls/certview/sharebadge?id=71C4285DCCE95E007FC34E121A50EFCDDB2671F8CBDC109C3E64686D9469A83A',
    pdfPaths: [
      '/certificate/Oracle Cloud Infrastructure 2025 Certified Foundations Associate.pdf',
      '/certificate/Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate.pdf'
    ],
  },
];

export default function CertificationsSection() {
  const navigate = useNavigate();
  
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
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 hex-pattern opacity-30" />
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-gradient-radial from-primary/10 via-transparent to-transparent blur-3xl" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted/40 backdrop-blur-sm border border-primary/20 mb-4">
            <Award className="w-4 h-4 text-primary" />
            <span className="text-sm font-mono text-primary">Certifications</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-orbitron font-bold mb-4">
            <span className="text-gradient-cyber">Credentials</span>
          </h2>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {certifications.map((cert, index) => {
            const isPrimary = cert.color === 'primary';
            return (
              <div
                key={cert.title}
                className={cn(
                  "glass-card p-6 group hover:scale-[1.02] transition-all duration-300 cursor-pointer",
                  "opacity-0 animate-fade-in-up"
                )}
                style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
                onClick={() => handleCertClick(cert)}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={cn(
                      "w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0",
                      "transition-all duration-300 group-hover:scale-110",
                      isPrimary
                        ? "bg-primary/20 text-primary shadow-[0_0_20px_hsl(185_100%_50%/0.3)]"
                        : "bg-secondary/20 text-secondary shadow-[0_0_20px_hsl(270_100%_65%/0.3)]"
                    )}
                  >
                    <Award className="w-6 h-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-orbitron font-bold text-foreground mb-1 group-hover:text-primary transition-colors line-clamp-2">
                      {cert.title}
                    </h3>
                    <p className="text-sm text-muted-foreground font-rajdhani">
                      {cert.issuer}
                    </p>
                  </div>
                  <ExternalLink className={cn(
                    "w-5 h-5 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity",
                    isPrimary ? "text-primary" : "text-secondary"
                  )} />
                </div>
              </div>
            );
          })}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Button
            onClick={() => navigate('/certifications')}
            className="font-orbitron gap-2 shadow-[0_0_20px_hsl(185_100%_50%/0.3)] hover:shadow-[0_0_30px_hsl(185_100%_50%/0.5)]"
          >
            View All Certifications
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
