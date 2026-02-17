import { Button } from '@/components/ui/button';
import { Mail, Phone, MapPin, Linkedin, Github, Code } from 'lucide-react';
import { toast } from "sonner";

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'devanshyadav566@gmail.com',
    href: 'mailto:k4496910@gmail.com',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+91-9034871940',
    href: 'tel:+919034871940',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Mohali, Punjab',
    href: '#',
  },
];

const socialLinks = [
  { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/devansh-satsangi-404a992a2' },
  { icon: Github, label: 'GitHub', href: 'https://github.com/devanshyadav01' },
  { icon: Code, label: 'LeetCode', href: 'https://leetcode.com/u/kasdy143/' },
];

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 relative">
      {/* Background */}
      <div className="absolute inset-0 data-grid opacity-20" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-gradient-radial from-secondary/10 via-transparent to-transparent blur-3xl" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted/40 backdrop-blur-sm border border-secondary/20 mb-4">
            <span className="text-sm font-mono text-secondary">{'<contact />'}</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-orbitron font-bold mb-4">
            <span className="text-gradient-purple">Get In Touch</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-rajdhani">
            Ready to transform your data into insights? Let's connect and discuss your next project
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-6">
            <h3 className="text-2xl font-orbitron font-bold text-foreground mb-6">
              Contact Information
            </h3>

            {contactInfo.map((item, index) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className="glass-card p-4 flex items-center gap-4 group hover:scale-[1.02] transition-all duration-300 opacity-0 animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground font-mono">{item.label}</div>
                    <div className="font-rajdhani font-medium text-foreground">{item.value}</div>
                  </div>
                </a>
              );
            })}

            {/* Social Links */}
            <div className="pt-6">
              <h4 className="text-sm font-mono text-muted-foreground mb-4">Connect with me</h4>
              <div className="flex gap-4">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      className="w-12 h-12 rounded-xl glass-card flex items-center justify-center text-muted-foreground hover:text-primary hover:shadow-[0_0_20px_hsl(185_100%_50%/0.4)] transition-all duration-300"
                      aria-label={social.label}
                    >
                      <Icon className="w-5 h-5" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="glass-card p-8 opacity-0 animate-fade-in-up" style={{ animationDelay: '300ms', animationFillMode: 'forwards' }}>
            <h3 className="text-2xl font-orbitron font-bold text-foreground mb-6">
              Send a Message
            </h3>

            <form
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                toast.success("Message sent successfully!", {
                  description: "Thanks for reaching out. I'll get back to you soon.",
                });
                (e.target as HTMLFormElement).reset();
              }}
            >
              <div>
                <label className="block text-sm font-mono text-muted-foreground mb-2">Name</label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 rounded-lg bg-muted/50 border border-border focus:border-primary focus:outline-none focus:shadow-[0_0_20px_hsl(185_100%_50%/0.2)] transition-all font-rajdhani"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-sm font-mono text-muted-foreground mb-2">Email</label>
                <input
                  type="email"
                  required
                  className="w-full px-4 py-3 rounded-lg bg-muted/50 border border-border focus:border-primary focus:outline-none focus:shadow-[0_0_20px_hsl(185_100%_50%/0.2)] transition-all font-rajdhani"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="block text-sm font-mono text-muted-foreground mb-2">Message</label>
                <textarea
                  rows={4}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-muted/50 border border-border focus:border-primary focus:outline-none focus:shadow-[0_0_20px_hsl(185_100%_50%/0.2)] transition-all font-rajdhani resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>
              <Button type="submit" variant="hero" className="w-full">
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
