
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
              Prioritize Risk & Remediate Faster
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
              Add a layer of data intelligence to prioritize remediation based on business impact and pass tickets with ease leveraging our enhanced client-level Jira integration.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-foreground text-background hover:bg-foreground/90">
                Book a Demo
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline">
                Download Demo
                <ExternalLink className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Banner */}
      <section className="bg-muted py-12 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-sm font-medium text-muted-foreground mb-8">
            Trusted by Fortune 500 Companies and the Largest Service Providers Worldwide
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
              NEW FEATURES
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Find and fix what really matters
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              with findings level risk prioritization
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            <Card className="border border-border/50 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-6">
                <Shield className="h-12 w-12 mb-6 text-foreground" />
                <h3 className="text-xl font-semibold mb-3">Findings Risk Scoring</h3>
                <p className="text-muted-foreground">
                  Easily configure finding scores to prioritize remediation based on business impact, moving beyond CVSS or generic scores to focus on what truly matters.
                </p>
              </CardContent>
            </Card>

            <Card className="border border-border/50 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-6">
                <LineChart className="h-12 w-12 mb-6 text-foreground" />
                <h3 className="text-xl font-semibold mb-3">Client-Level Jira Integration</h3>
                <p className="text-muted-foreground">
                  Seamlessly pass vulnerabilities for remediation or retesting without disrupting processes with our new, client-level Jira integration.
                </p>
              </CardContent>
            </Card>

            <Card className="border border-border/50 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-6">
                <BarChart3 className="h-12 w-12 mb-6 text-foreground" />
                <h3 className="text-xl font-semibold mb-3">Findings Dashboard Metrics</h3>
                <p className="text-muted-foreground">
                  Dynamically interact with real-time findings data for effective decision-making, reporting, and communication with your teams and clients.
                </p>
              </CardContent>
            </Card>

            <Card className="border border-border/50 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-6">
                <Webhook className="h-12 w-12 mb-6 text-foreground" />
                <h3 className="text-xl font-semibold mb-3">Webhooks</h3>
                <p className="text-muted-foreground">
                  Enable event driven automation at both tenancy and client level for report, assessment and scheduling based events.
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
              <div className="text-muted-foreground">Pentest reporting time cut</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold">5x</div>
              <div className="text-muted-foreground">Faster reporting process</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold">25K</div>
              <div className="text-muted-foreground">Increased ROI</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">
            SEE THE NEW FEATURES IN ACTION
          </h2>
          <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
            Watch our mini demos for an overview of our findings risk scoring and Jira integration.
          </p>
          <Button size="lg" className="bg-foreground text-background hover:bg-foreground/90">
            Watch Demo
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Index;
