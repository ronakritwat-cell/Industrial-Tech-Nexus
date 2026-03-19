import { useState, useEffect } from "react";
import { useRoute } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, FileText, PlayCircle, Settings2, Box, Check, LayoutGrid } from "lucide-react";
import { useQuotationStore } from "@/lib/store";
import { useGetProductById, useGetProducts } from "@workspace/api-client-react";
import { MOCK_PRODUCTS } from "@/lib/mock-data";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { useToast } from "@/hooks/use-toast";

type TabId = "overview" | "specs" | "video" | "downloads";

export default function ProductDetail() {
  const [, params] = useRoute("/products/:id");
  const id = params?.id || "";
  const { toast } = useToast();
  
  const { data: apiProduct, isLoading } = useGetProductById(id);
  // Fallback to mock if API errors or returns nothing
  const product = apiProduct || MOCK_PRODUCTS.find(p => p.id === id) as any;

  const addItem = useQuotationStore((state) => state.addItem);
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [added, setAdded] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (isLoading) {
    return <div className="pt-32 pb-24"><LoadingSpinner /></div>;
  }

  if (!product) {
    return (
      <div className="pt-32 pb-24 text-center">
        <h2 className="text-2xl font-bold text-foreground">Product not found</h2>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      productName: product.nameEn,
      categoryName: product.categoryName,
      image: product.image,
      quantity: 1
    });
    setAdded(true);
    toast({
      title: "Added to Quotation Cart",
      description: `${product.nameEn} has been added to your request list.`,
    });
    setTimeout(() => setAdded(false), 2000);
  };

  const tabs = [
    { id: "overview", label: "Overview", icon: LayoutGrid },
    { id: "specs", label: "Technical Data", icon: Settings2 },
    { id: "video", label: "Video", icon: PlayCircle },
    { id: "downloads", label: "Downloads", icon: FileText },
  ] as const;

  return (
    <div className="min-h-screen bg-background pt-24 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Breadcrumbs items={[
          { label: "Products", path: "/products" },
          { label: product.categoryName, path: `/products?categoryId=${product.categoryId}` },
          { label: product.nameEn }
        ]} />

        {/* Top Section */}
        <div className="bg-white rounded-3xl p-6 md:p-10 shadow-lg border border-border mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Image Gallery */}
            <div className="flex flex-col gap-4">
              <div className="aspect-square bg-secondary rounded-2xl flex items-center justify-center p-8 border border-border/50 relative overflow-hidden">
                {product.image ? (
                  <img src={product.image} alt={product.nameEn} className="w-full h-full object-contain mix-blend-multiply" />
                ) : (
                  <Box size={100} className="text-muted-foreground/30" />
                )}
                {product.featured && (
                  <div className="absolute top-4 left-4 bg-accent text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
                    Featured
                  </div>
                )}
              </div>
              {/* Optional thumbnails could go here */}
            </div>

            {/* Info */}
            <div className="flex flex-col justify-center">
              <div className="inline-block px-3 py-1 bg-secondary text-primary rounded-full text-xs font-bold uppercase tracking-wider mb-4 w-fit">
                {product.categoryName}
              </div>
              <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-2">
                {product.nameEn}
              </h1>
              <h2 className="text-xl text-muted-foreground mb-6 font-medium">
                {product.nameTh}
              </h2>
              
              <div className="w-full h-px bg-border my-6" />
              
              <p className="text-lg text-foreground/80 leading-relaxed mb-8">
                {product.descriptionEn || product.summaryEn || "No detailed description available."}
              </p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <div>
                  <span className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1">Brand</span>
                  <span className="font-semibold text-foreground">{product.brand || "Standard"}</span>
                </div>
                <div>
                  <span className="block text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1">Model</span>
                  <span className="font-semibold text-foreground">{product.modelNumber || "N/A"}</span>
                </div>
              </div>

              <div className="mt-auto pt-6 flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={handleAddToCart}
                  className={`flex-1 py-4 px-6 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg ${
                    added ? "bg-green-500 text-white shadow-green-500/25" : "bg-primary hover:bg-primary/90 text-white shadow-primary/25 hover:-translate-y-1"
                  }`}
                >
                  {added ? <><Check size={20} /> Added to Cart</> : <><ShoppingCart size={20} /> Add to Quotation</>}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="bg-white rounded-3xl shadow-sm border border-border overflow-hidden">
          <div className="flex overflow-x-auto border-b border-border bg-secondary/30 hide-scrollbar">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-8 py-5 text-sm font-bold uppercase tracking-wider whitespace-nowrap transition-colors relative ${
                  activeTab === tab.id ? "text-primary" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <tab.icon size={18} />
                {tab.label}
                {activeTab === tab.id && (
                  <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-1 bg-accent" />
                )}
              </button>
            ))}
          </div>

          <div className="p-8 md:p-12 min-h-[400px]">
            <AnimatePresence mode="wait">
              {activeTab === "overview" && (
                <motion.div key="overview" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="prose max-w-none text-foreground/80">
                  <h3 className="text-2xl font-display font-bold text-foreground mb-4">Product Overview</h3>
                  <p>{product.descriptionEn || product.summaryEn || "Comprehensive overview of the product capabilities and features."}</p>
                  {product.descriptionTh && <p className="mt-4 text-muted-foreground">{product.descriptionTh}</p>}
                </motion.div>
              )}
              
              {activeTab === "specs" && (
                <motion.div key="specs" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                  <h3 className="text-2xl font-display font-bold text-foreground mb-6">Technical Specifications</h3>
                  {product.technicalSpecs?.length ? (
                    <div className="border border-border rounded-xl overflow-hidden">
                      <table className="w-full text-left border-collapse">
                        <tbody className="divide-y divide-border">
                          {product.technicalSpecs.map((spec: any, i: number) => (
                            <tr key={i} className={i % 2 === 0 ? "bg-secondary/30" : "bg-white"}>
                              <th className="px-6 py-4 font-semibold text-foreground w-1/3 border-r border-border">{spec.labelEn}</th>
                              <td className="px-6 py-4 text-muted-foreground">{spec.value} {spec.unit}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <p className="text-muted-foreground">Detailed technical specifications are available upon request.</p>
                  )}
                </motion.div>
              )}

              {activeTab === "video" && (
                <motion.div key="video" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                  <h3 className="text-2xl font-display font-bold text-foreground mb-6">Product Videos</h3>
                  <div className="aspect-video max-w-3xl mx-auto bg-slate-900 rounded-2xl flex items-center justify-center text-white/50 border border-slate-800">
                    <div className="text-center">
                      <PlayCircle size={64} className="mx-auto mb-4 opacity-50" />
                      <p>Video presentation placeholder</p>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "downloads" && (
                <motion.div key="downloads" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                  <h3 className="text-2xl font-display font-bold text-foreground mb-6">Downloads & Manuals</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {["User Manual (PDF)", "Technical Datasheet (PDF)", "Brochure (PDF)"].map((doc, i) => (
                      <a key={i} href="#" className="flex items-center gap-4 p-4 rounded-xl border border-border hover:border-accent hover:shadow-md transition-all group">
                        <div className="w-12 h-12 rounded-lg bg-secondary text-primary flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-colors">
                          <FileText size={24} />
                        </div>
                        <div className="flex-1 font-semibold text-foreground group-hover:text-accent transition-colors">
                          {doc}
                        </div>
                        <span className="text-xs text-muted-foreground uppercase font-bold tracking-wider px-3 py-1 bg-secondary rounded-full">Download</span>
                      </a>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
