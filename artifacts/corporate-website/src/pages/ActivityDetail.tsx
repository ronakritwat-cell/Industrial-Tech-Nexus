import { useEffect } from "react";
import { useRoute } from "wouter";
import { motion } from "framer-motion";
import { format } from "date-fns";
import { Calendar, Tag, Share2 } from "lucide-react";
import { useGetActivityById } from "@workspace/api-client-react";
import { MOCK_ACTIVITIES } from "@/lib/mock-data";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";

export default function ActivityDetail() {
  const [, params] = useRoute("/activity/:id");
  const id = params?.id || "";
  
  const { data: apiActivity, isLoading } = useGetActivityById(id);
  const activity = apiActivity || MOCK_ACTIVITIES.find(a => a.id === id) as any;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (isLoading) return <div className="pt-32 pb-24"><LoadingSpinner /></div>;
  if (!activity) return <div className="pt-32 text-center text-2xl font-bold">Article not found</div>;

  return (
    <div className="min-h-screen bg-background pt-24 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Breadcrumbs items={[
          { label: "News & Activity", path: "/activity" },
          { label: activity.titleEn }
        ]} />

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 mb-10"
        >
          <div className="flex items-center gap-4 mb-6">
            <span className="bg-accent/10 text-accent px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider border border-accent/20">
              {activity.type}
            </span>
            <span className="flex items-center gap-2 text-muted-foreground font-medium text-sm">
              <Calendar size={16} />
              {format(new Date(activity.publishedAt), 'MMMM dd, yyyy')}
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4 leading-tight">
            {activity.titleEn}
          </h1>
          <h2 className="text-2xl text-muted-foreground font-medium mb-8">
            {activity.titleTh}
          </h2>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="rounded-3xl overflow-hidden shadow-xl mb-12 border border-border"
        >
          <img 
            src={activity.image || "https://images.unsplash.com/photo-1540553016722-983e48a2cd10?w=1600&q=80"} 
            alt={activity.titleEn} 
            className="w-full h-[400px] md:h-[500px] object-cover"
          />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="prose prose-lg max-w-none text-foreground/80 bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-border"
        >
          <div className="text-xl font-medium leading-relaxed mb-8 pb-8 border-b border-border text-foreground">
            {activity.excerptEn}
          </div>
          
          <div className="space-y-6">
            <p>
              {activity.contentEn || "Full article content goes here. The backend will provide the rich HTML or text string. For now, this is a placeholder demonstrating the elegant typography and spacing of the article layout."}
            </p>
            {activity.contentTh && (
              <p className="text-muted-foreground mt-8">
                {activity.contentTh}
              </p>
            )}
          </div>

          <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-6">
            <div className="flex gap-2">
              <Tag size={20} className="text-muted-foreground" />
              <span className="text-sm font-semibold text-muted-foreground bg-secondary px-3 py-1 rounded-md">Corporate</span>
              <span className="text-sm font-semibold text-muted-foreground bg-secondary px-3 py-1 rounded-md">Update</span>
            </div>
            
            <button className="flex items-center gap-2 px-6 py-2.5 rounded-full border border-border hover:bg-secondary transition-colors font-bold text-sm">
              <Share2 size={16} /> Share Article
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
