import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Wrench, GraduationCap, ShieldAlert, ActivitySquare } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { useGetServices } from "@workspace/api-client-react";
import { MOCK_SERVICES } from "@/lib/mock-data";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";

export default function Services() {
  const { data: apiServices, isLoading } = useGetServices();
  const services = apiServices?.length ? apiServices : MOCK_SERVICES;

  const icons = [Wrench, GraduationCap, ShieldAlert, ActivitySquare];

  if (isLoading) return <div className="pt-32 pb-24"><LoadingSpinner /></div>;

  return (
    <div className="min-h-screen bg-background pb-24">
      <PageHeader 
        title="Our Services" 
        subtitle="Comprehensive support, calibration, and maintenance for all your instruments."
        image={`${import.meta.env.BASE_URL}images/service-banner.png`}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {services.map((service, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <div className="bg-white rounded-3xl border border-border overflow-hidden hover:shadow-2xl transition-all duration-300 group flex flex-col h-full">
                  <div className="h-64 overflow-hidden relative">
                    <img 
                      src={service.image || `https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=80`} 
                      alt={service.nameEn} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                    <div className="absolute bottom-6 left-6 flex items-center gap-4">
                      <div className="w-14 h-14 rounded-xl bg-accent text-white flex items-center justify-center shadow-lg">
                        <Icon size={28} />
                      </div>
                      <h3 className="text-2xl font-display font-bold text-white leading-tight">{service.nameEn}</h3>
                    </div>
                  </div>
                  <div className="p-8 flex flex-col flex-1">
                    <h4 className="text-lg text-primary font-semibold mb-4">{service.nameTh}</h4>
                    <p className="text-muted-foreground text-lg leading-relaxed mb-8 flex-1">
                      {service.summaryEn}
                    </p>
                    <Link href={`/services/${service.id}`} className="inline-flex items-center gap-2 px-6 py-3 bg-secondary hover:bg-primary hover:text-white text-foreground rounded-xl font-bold transition-all w-fit group-hover:shadow-md">
                      View Service Details <ArrowRight size={18} />
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
