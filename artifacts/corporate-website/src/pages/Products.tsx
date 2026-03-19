import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Search, Filter, Box } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { useGetProducts, useGetCategories } from "@workspace/api-client-react";
import { MOCK_PRODUCTS, MOCK_CATEGORIES } from "@/lib/mock-data";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";

export default function Products() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const { data: apiCategories, isLoading: catLoading } = useGetCategories();
  const { data: apiProducts, isLoading: prodLoading } = useGetProducts({ 
    categoryId: activeCategory !== "all" ? activeCategory : undefined,
    search: searchQuery || undefined 
  });

  const categories = apiCategories?.length ? apiCategories : MOCK_CATEGORIES;
  // If we are filtering MOCK data client side (since API is empty)
  const allProducts = apiProducts?.length ? apiProducts : MOCK_PRODUCTS;
  
  let products = allProducts;
  if (!apiProducts?.length) {
    if (activeCategory !== "all") {
      products = products.filter(p => p.categoryId === activeCategory);
    }
    if (searchQuery) {
      products = products.filter(p => p.nameEn.toLowerCase().includes(searchQuery.toLowerCase()) || p.nameTh.includes(searchQuery));
    }
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      <PageHeader 
        title="Products" 
        subtitle="Explore our comprehensive range of scientific and industrial instruments."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <div className="bg-white rounded-2xl shadow-xl border border-border p-4 md:p-6 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
            <input 
              type="text" 
              placeholder="Search products by name or model..." 
              className="w-full pl-12 pr-4 py-3 bg-secondary/50 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 hide-scrollbar">
            <button
              onClick={() => setActiveCategory("all")}
              className={`whitespace-nowrap px-6 py-3 rounded-xl font-semibold transition-all ${
                activeCategory === "all" ? "bg-primary text-white" : "bg-secondary text-foreground hover:bg-secondary/80"
              }`}
            >
              All Products
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.slug || cat.id)}
                className={`whitespace-nowrap px-6 py-3 rounded-xl font-semibold transition-all ${
                  activeCategory === (cat.slug || cat.id) ? "bg-primary text-white" : "bg-secondary text-foreground hover:bg-secondary/80"
                }`}
              >
                {cat.nameEn}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        {catLoading || prodLoading ? (
          <LoadingSpinner />
        ) : products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((prod, idx) => (
              <motion.div
                key={prod.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
              >
                <Link href={`/products/${prod.id}`} className="block h-full">
                  <div className="bg-white rounded-2xl border border-border overflow-hidden group hover:shadow-xl transition-all duration-300 h-full flex flex-col">
                    <div className="relative h-64 bg-secondary overflow-hidden p-6 flex items-center justify-center">
                      {prod.image ? (
                        <img src={prod.image} alt={prod.nameEn} className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500" />
                      ) : (
                        <Box size={64} className="text-muted-foreground/30" />
                      )}
                      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur text-primary text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                        {prod.categoryName}
                      </div>
                    </div>
                    <div className="p-6 flex flex-col flex-1 border-t border-border/50">
                      <h3 className="font-bold text-lg text-foreground mb-1 group-hover:text-accent transition-colors line-clamp-2">{prod.nameEn}</h3>
                      <p className="text-xs text-muted-foreground mb-4">{prod.nameTh}</p>
                      <p className="text-sm text-foreground/70 mb-4 line-clamp-2">{prod.summaryEn}</p>
                      
                      <div className="mt-auto pt-4 border-t border-border/50 flex justify-between items-center">
                        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{prod.brand || "InstruTech"}</span>
                        <span className="text-sm font-bold text-accent group-hover:translate-x-1 transition-transform">Details →</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-white rounded-3xl border border-border border-dashed">
            <Filter size={48} className="mx-auto text-muted-foreground mb-4 opacity-50" />
            <h3 className="text-2xl font-bold text-foreground mb-2">No products found</h3>
            <p className="text-muted-foreground">Try adjusting your search or category filters.</p>
            <button 
              onClick={() => { setSearchQuery(""); setActiveCategory("all"); }}
              className="mt-6 px-6 py-2 bg-primary text-white rounded-lg font-medium hover:bg-primary/90"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
