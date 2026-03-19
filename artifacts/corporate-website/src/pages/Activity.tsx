import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { format } from "date-fns";
import { ArrowRight, Calendar } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { useGetActivities } from "@workspace/api-client-react";
import { MOCK_ACTIVITIES } from "@/lib/mock-data";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";

export default function Activity() {
  const [filter, setFilter] = useState<string>("all");
  const { data: apiActivities, isLoading } = useGetActivities();

  const allActivities = apiActivities?.length ? apiActivities : MOCK_ACTIVITIES;
  
  const activities = filter === "all" 
    ? allActivities 
    : allActivities.filter(a => a.type === filter);

  const featured = allActivities.find(a => a.featured) || allActivities[0];

  const types = [
    { id: "all", label: "All Updates" },
    { id: "news", label: "News" },
    { id: "promotion", label: "Promotions" },
    { id: "activity", label: "Activities" },
  ];

  if (isLoading) return <div className="pt-32 pb-24"><LoadingSpinner /></div>;

  return (
    <div className="min-h-screen bg-background pb-24">
      <PageHeader 
        title="News & Activities" 
        subtitle="Stay updated with our latest company news, events, and special promotions."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        {/* Featured Post Hero */}
        {featured && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-16 rounded-3xl overflow-hidden shadow-2xl border border-border group block relative"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[400px]">
              <div className="relative overflow-hidden h-64 lg:h-auto">
                <img 
                  src={featured.image || "https://images.unsplash.com/photo-1540553016722-983e48a2cd10?w=1200&q=80"} 
                  alt={featured.titleEn}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-6 left-6 bg-accent text-white px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider shadow-md">
                  {featured.type}
                </div>
              </div>
              <div className="p-8 md:p-12 flex flex-col justify-center bg-white">
                <div className="flex items-center gap-2 text-muted-foreground mb-4 font-medium text-sm">
                  <Calendar size={16} />
                  {format(new Date(featured.publishedAt), 'MMMM dd, yyyy')}
                </div>
                <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                  {featured.titleEn}
                </h2>
                <h3 className="text-xl text-muted-foreground mb-6 font-medium">{featured.titleTh}</h3>
                <p className="text-foreground/80 text-lg leading-relaxed mb-8 line-clamp-3">
                  {featured.excerptEn}
                </p>
                <Link href={`/activity/${featured.id}`} className="mt-auto inline-flex items-center gap-2 text-primary font-bold text-lg hover:text-accent transition-colors w-fit">
                  Read Full Article <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-10 justify-center">
          {types.map(t => (
            <button
              key={t.id}
              onClick={() => setFilter(t.id)}
              className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all ${
                filter === t.id 
                  ? "bg-primary text-white shadow-md shadow-primary/20" 
                  : "bg-white text-foreground border border-border hover:border-primary/30 hover:bg-secondary"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Grid List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activities.filter(a => a.id !== featured?.id).map((activity, idx) => (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <Link href={`/activity/${activity.id}`} className="block h-full group">
                <div className="bg-white rounded-2xl border border-border overflow-hidden hover:shadow-xl transition-all duration-300 h-full flex flex-col">
                  <div className="relative h-56 overflow-hidden">
                    <img 
                      src={activity.image || "https://images.unsplash.com/photo-1540553016722-983e48a2cd10?w=800&q=80"} 
                      alt={activity.titleEn}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur text-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                      {activity.type}
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-2 text-muted-foreground mb-3 text-xs font-semibold">
                      <Calendar size={14} />
                      {format(new Date(activity.publishedAt), 'MMM dd, yyyy')}
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-accent transition-colors line-clamp-2">
                      {activity.titleEn}
                    </h3>
                    <p className="text-muted-foreground text-sm line-clamp-3 mb-6 flex-1">
                      {activity.excerptEn}
                    </p>
                    <span className="text-accent font-bold text-sm flex items-center group-hover:underline">
                      Read more <ArrowRight size={16} className="ml-1" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
