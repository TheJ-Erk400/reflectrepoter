
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import ThoughtPad from "./pages/ThoughtPad";
import DataUpload from "./pages/DataUpload";
import RiskDashboard from "./pages/RiskDashboard";
import Assessment from "./pages/Assessment";
import Pricing from "./pages/Pricing";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter basename="/reflectrepoter">
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/thought-pad" element={<ThoughtPad />} />
          <Route path="/data-upload" element={<DataUpload />} />
          <Route path="/dashboard" element={<RiskDashboard />} />
          <Route path="/assessment" element={<Assessment />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
