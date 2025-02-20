
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const PricingTier = ({ title, price, description, features, isDemo = false }: {
  title: string;
  price: string;
  description: string;
  features: string[];
  isDemo?: boolean;
}) => (
  <div className="flex flex-col p-6 bg-card rounded-lg border border-border/50 shadow-lg hover:shadow-xl transition-shadow duration-300">
    <h3 className="text-2xl font-bold">{title}</h3>
    <div className="mt-4 text-4xl font-bold">{price}</div>
    <p className="mt-2 text-muted-foreground">{description}</p>
    <ul className="mt-6 space-y-3">
      {features.map((feature, index) => (
        <li key={index} className="flex items-center">
          <ArrowRight className="h-4 w-4 text-primary mr-2" />
          <span>{feature}</span>
        </li>
      ))}
    </ul>
    <Button className="mt-8" variant={isDemo ? "outline" : "default"}>
      Get Started
    </Button>
  </div>
);

const Pricing = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Simple, Transparent Pricing</h1>
          <p className="text-lg text-muted-foreground">Choose the plan that best fits your needs</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <PricingTier
            title="Free Demo"
            price="Free"
            description="Try our platform with one report"
            features={[
              "1 Security Report",
              "Basic AI Analysis",
              "Email Support",
              "Email Login Required"
            ]}
            isDemo={true}
          />

          <PricingTier
            title="Work Plan"
            price="$49/mo"
            description="Perfect for small teams"
            features={[
              "Unlimited Reports",
              "Advanced AI Analysis",
              "Priority Support",
              "Team Collaboration",
              "Custom Branding"
            ]}
          />

          <PricingTier
            title="School Plan"
            price="$29/mo"
            description="Special pricing for educational institutions"
            features={[
              "Up to 50 Reports/mo",
              "Advanced AI Analysis",
              "Educational Resources",
              "Student Management",
              "Bulk Discounts"
            ]}
          />

          <PricingTier
            title="Enterprise"
            price="Custom"
            description="For large organizations"
            features={[
              "Unlimited Everything",
              "Dedicated Support",
              "Custom Integration",
              "SLA Guarantee",
              "On-Premise Option"
            ]}
          />
        </div>

        <div className="mt-16 text-center">
          <p className="text-muted-foreground mb-8">
            All plans include access to our Groq AI-powered analysis engine
          </p>
          <Button variant="outline" onClick={() => navigate("/contact")}>
            Contact Sales
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
