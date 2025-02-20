import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  Brain,
  ArrowRight,
  Upload,
  PenTool,
  Database,
  Github,
  Twitter,
  Linkedin,
  Instagram
} from "lucide-react";

const Index = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <div className="min-h-screen">
      {/* Floating Header */}
      <header className="floating-header py-4 px-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h2 className="text-2xl font-bold text-white text-glow">ReFlectReporter</h2>
          <nav className="hidden md:flex space-x-6">
            <a href="/features" className="text-white/80 hover:text-white transition-colors">Features</a>
            <a href="/pricing" className="text-white/80 hover:text-white transition-colors">Pricing</a>
            <a href="/about" className="text-white/80 hover:text-white transition-colors">About</a>
            <a href="/contact" className="text-white/80 hover:text-white transition-colors">Contact</a>
          </nav>
          <Button variant="outline" className="text-white border-white/20 hover:bg-white/10" asChild>
            <a href="/pricing">Get Started</a>
          </Button>
        </div>
      </header>

      {/* Hero Section with Parallax */}
      <section className="relative py-32 px-6 md:px-12 lg:px-24 overflow-hidden parallax" style={{
        backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url("/placeholder.svg")',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center'
      }}>
        <div className="max-w-7xl mx-auto text-white pt-16">
          <div className="text-center stagger-animation">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 text-glow">
              ReFlectReporter
            </h1>
            <p className="text-xl md:text-2xl text-secondary/90 max-w-2xl mx-auto mb-8">
              Advanced Security Reporting & Risk Analysis Platform
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white" asChild>
                <a href="/assessment">
                  Start Assessment
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <Button size="lg" variant="outline" className="text-secondary border-secondary hover:bg-secondary/10" asChild>
                <a href="/pricing">
                  Try Demo
                  <Brain className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Banner */}
      <section className="bg-muted py-12 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-sm font-medium text-muted-foreground mb-8">
            Trusted by Security Teams Worldwide for AI-Powered Risk Assessment
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center opacity-60">
            <div className="h-8 w-32 bg-muted-foreground/20 rounded"></div>
            <div className="h-8 w-32 bg-muted-foreground/20 rounded"></div>
            <div className="h-8 w-32 bg-muted-foreground/20 rounded"></div>
            <div className="h-8 w-32 bg-muted-foreground/20 rounded"></div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section ref={ref} className="py-24 px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 stagger-animation">
            <div className="inline-block bg-muted px-4 py-1.5 rounded-full text-sm font-medium mb-4">
              AI-POWERED FEATURES
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Intelligent Security Analysis & Reporting
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Leverage AI to streamline your security assessment workflow
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            <Card className="border border-border/50 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-6">
                <Upload className="h-12 w-12 mb-6 text-foreground" />
                <h3 className="text-xl font-semibold mb-3">Data Ingestion & AI Processing</h3>
                <p className="text-muted-foreground">
                  Upload vulnerability and pentest data for automatic processing by our Groq AI engine. Get structured reports and security definitions instantly.
                </p>
              </CardContent>
            </Card>

            <Card className="border border-border/50 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-6">
                <PenTool className="h-12 w-12 mb-6 text-foreground" />
                <h3 className="text-xl font-semibold mb-3">AI Thought Pad</h3>
                <p className="text-muted-foreground">
                  Write reports collaboratively with our AI assistant. Connect to Groq API for intelligent suggestions and automated report structuring.
                </p>
              </CardContent>
            </Card>

            <Card className="border border-border/50 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-6">
                <Database className="h-12 w-12 mb-6 text-foreground" />
                <h3 className="text-xl font-semibold mb-3">Context-Based Scoring</h3>
                <p className="text-muted-foreground">
                  Prioritize risks using our intelligent scoring engine. Create comprehensive risk registers based on business context and impact.
                </p>
              </CardContent>
            </Card>

            <Card className="border border-border/50 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-6">
                <Brain className="h-12 w-12 mb-6 text-foreground" />
                <h3 className="text-xl font-semibold mb-3">AI-Powered Analysis</h3>
                <p className="text-muted-foreground">
                  Let our AI analyze your security data to identify patterns, prioritize vulnerabilities, and generate actionable insights.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-muted py-24 px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-4xl font-bold">75%</div>
              <div className="text-muted-foreground">Faster report generation</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold">90%</div>
              <div className="text-muted-foreground">Analysis accuracy</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold">50%</div>
              <div className="text-muted-foreground">Risk reduction</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">
            Experience AI-Powered Security Analysis
          </h2>
          <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
            See how our Groq AI integration can transform your security assessment workflow.
          </p>
          <Button size="lg" className="bg-foreground text-background hover:bg-foreground/90" asChild>
            <a href="/pricing">
              Try Demo
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div>
              <img src="/placeholder.svg" alt="ReFlectReporter Logo" className="h-12 mb-4" />
              <p className="text-gray-400">
                Advanced security assessment and risk analysis platform
              </p>
            </div>
            <div className="flex justify-start md:justify-end items-start space-x-6">
              <a href="https://github.com/TheJ-Erk400/reflectrepoter" className="text-gray-400 hover:text-white" target="_blank" rel="noopener noreferrer">
                <Github className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <Twitter className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <Linkedin className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <Instagram className="h-6 w-6" />
              </a>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8">
            <p className="text-center text-gray-400 text-sm">
              © 2024 ReFlectReporter. All rights reserved.<br />
              All copyrights & trademarks of Snow Citty Solutions™ & GuardingUS.AI. INC™
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
