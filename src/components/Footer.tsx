import { Terminal, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-8 border-t border-border/50 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <Terminal className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-orbitron font-bold text-sm">
              <span className="text-primary">KAS</span>
              <span className="text-secondary">.DY</span>
            </span>
          </div>

          {/* Copyright */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground font-rajdhani">
            <span>Built with</span>
            <Heart className="w-4 h-4 text-secondary fill-secondary" />
            <span>by Devansh © {new Date().getFullYear()}</span>
          </div>

          {/* Terminal-style text */}
          <div className="text-xs font-mono text-muted-foreground">
            <span className="text-primary">$</span> data.transform(raw {'→'} insights)
          </div>
        </div>
      </div>
    </footer>
  );
}
