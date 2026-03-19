import { useEffect } from "react";
import { useRoute, Link } from "wouter";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight, MessageSquare } from "lucide-react";
import { useGetServiceById } from "@workspace/api-client-react";
import { MOCK_SERVICES } from "@/lib/mock-data";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";

export default function ServiceDetail() {
  const [, params] = useRoute("/services/:id");
  const id = params?.id || "";
  
  const { data: apiService, isLoading } = useGetServiceById(id);
  const service = apiService || MOCK_SERVICES.find(s => s.id === id) as any;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (isLoading) return <div className="pt-32 pb-24"><LoadingSpinner /></div>;
  if (!service) return <div className="pt-32 text-center text-2xl font-bold">Service not found</div>;

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Banner */}
      <div className="relative pt-32 pb-24 bg-primary overflow-hidden">
        <div className="absolute inset-0 bg-primary/80 mix-blend-multiply z-10" />
        <img 
          src={service.image || "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1600&q=80"} 
          alt={service.nameEn} 
          className="absolute inset-0 w-full h-full object-cover z-0" 
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <Breadcrumbs items={[
            { label: "Services", path: "/services" },
            { label: service.nameEn }
          ]} />
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mt-4 mb-4"
          >
            {service.nameEn}
          </motion.h1>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl md:text-2xl text-accent font-medium"
          >
            {service.nameTh}
          </motion.h2>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            <section className="prose max-w-none text-lg text-foreground/80">
              <h3 className="text-3xl font-display font-bold text-primary mb-6">Service Overview</h3>
              <p className="leading-relaxed">
                {service.descriptionEn || service.summaryEn || "Detailed description of the service offering goes here. We provide top-tier support utilizing certified engineers and calibrated standards."}
              </p>
            </section>

            <section>
              <h3 className="text-3xl font-display font-bold text-primary mb-6">Scope of Work</h3>
              <div className="bg-white rounded-2xl border border-border p-8 shadow-sm">
                <ul className="space-y-4">
                  {[
                    "Initial assessment and diagnostics",
                    "Cleaning and preventive maintenance",
                    "Calibration against ISO/IEC 17025 standards",
                    "Issuance of official certification documents",
                    "Staff briefing on equipment status"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="text-accent mt-1 shrink-0" size={20} />
                      <span className="text-foreground/80">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div>
            <div className="bg-secondary rounded-3xl p-8 sticky top-32">
              <h3 className="text-2xl font-display font-bold text-primary mb-4">Need this service?</h3>
              <p className="text-muted-foreground mb-8">
                Contact our service team directly to schedule an appointment or request a quotation for your facility.
              </p>
              
              <div className="space-y-4">
                <Link href="/contact" className="w-full py-4 px-6 bg-primary hover:bg-primary/90 text-white rounded-xl font-bold transition-all shadow-lg flex items-center justify-center gap-2 group">
                  <MessageSquare size={20} className="group-hover:scale-110 transition-transform" /> Contact Support
                </Link>
                <Link href="/quotation" className="w-full py-4 px-6 bg-white hover:bg-gray-50 text-primary border border-border rounded-xl font-bold transition-all flex items-center justify-center gap-2 group">
                  Request Quotation <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              <div className="mt-8 pt-8 border-t border-border">
                <p className="text-sm font-bold text-foreground mb-2">Direct Service Line</p>
                <p className="text-xl font-display font-bold text-accent">+66 2 123 4567 ext 2</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
