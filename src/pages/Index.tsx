
// TODO: Implement secure Groq API integration with Supabase
// - Store API key securely
// - Set up authentication
// - Implement error handling
// - Add API call utilities

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  BarChart3,
  Shield,
  Webhook,
  LineChart,
  ArrowRight,
  ExternalLink,
  Brain,
  Upload,
  PenTool,
  Database
} from "lucide-react";

const Index = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-6 md:px-12 lg:px-24 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center stagger-animation">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              AI-Powered Security Reporting & Risk Analysis
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
              Ingest, analyze, and report on security data with our Groq AI-powered platform. Streamline vulnerability assessments and pentests while prioritizing risks with context-based scoring.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-foreground text-background hover:bg-foreground/90">
                Start Assessment
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline">
                Try Thought Pad
                <Brain className="ml-2 h-4 w-4" />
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
            {/* Replace with actual logos */}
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
          <Button size="lg" className="bg-foreground text-background hover:bg-foreground/90">
            Try Demo
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Index;
