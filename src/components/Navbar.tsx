import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Menu, X, Terminal } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Certifications', href: '/certifications', isRoute: true },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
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

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (link: typeof navLinks[0], e: React.MouseEvent) => {
    if (link.isRoute) {
      e.preventDefault();
      navigate(link.href);
      setIsMobileMenuOpen(false);
    } else {
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled ? "bg-glass border-b border-border/50" : "bg-transparent"
      )}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a 
            href={location.pathname === '/certifications' ? '/' : '#home'} 
            onClick={(e) => {
              if (location.pathname === '/certifications') {
                e.preventDefault();
                navigate('/');
              }
            }}
            className="flex items-center gap-2 group"
          >
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-[0_0_20px_hsl(185_100%_50%/0.4)] group-hover:shadow-[0_0_30px_hsl(185_100%_50%/0.6)] transition-shadow">
              <Terminal className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-orbitron font-bold text-lg md:text-xl tracking-wider">
              <span className="text-primary">KAS</span>
              <span className="text-secondary">.DY</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(link, e)}
                className="relative font-rajdhani font-medium text-muted-foreground hover:text-foreground transition-colors group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-secondary transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button onClick={handleDownloadResume} variant="default" className="font-orbitron text-sm">
              Analyze Data
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-foreground"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden glass-card mt-2 p-4 rounded-xl">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(link, e)}
                  className="font-rajdhani font-medium text-muted-foreground hover:text-foreground transition-colors py-2"
                >
                  {link.name}
                </a>
              ))}
              <Button onClick={handleDownloadResume} variant="default" className="font-orbitron text-sm mt-2 w-full">
                Analyze Data
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
