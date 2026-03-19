import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Box, CheckCircle2, Shield, Users, ArrowUpRight, Microscope, FlaskConical, Leaf, Gauge } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import { useGetCategories, useGetProducts, useGetServices, useGetActivities } from "@workspace/api-client-react";
import { MOCK_CATEGORIES, MOCK_PRODUCTS, MOCK_SERVICES, MOCK_ACTIVITIES } from "@/lib/mock-data";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";

export default function Home() {
  const { data: categories, isLoading: catLoading } = useGetCategories();
  const { data: products, isLoading: prodLoading } = useGetProducts({ featured: true });
  const { data: services, isLoading: srvLoading } = useGetServices({ featured: true });
  const { data: activities, isLoading: actLoading } = useGetActivities({ limit: 3 });

  const displayCategories = categories?.length ? categories : MOCK_CATEGORIES;
  const displayProducts = products?.length ? products : MOCK_PRODUCTS;
  const displayServices = services?.length ? services : MOCK_SERVICES;
  const displayActivities = activities?.length ? activities : MOCK_ACTIVITIES;

  const [emblaRef] = useEmblaCarousel({ loop: true, align: "start" });

  if (catLoading || prodLoading || srvLoading || actLoading) {
    return <div className="pt-24"><LoadingSpinner /></div>;
  }

  return (
    <div className="min-h-screen">
      {/* 1. Hero Section */}
      <section className="relative h-screen min-h-[600px] max-h-[900px] flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={`${import.meta.env.BASE_URL}images/hero-industry.png`} 
            alt="Industrial Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/80 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white text-sm font-medium mb-8">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              Advanced Scientific Instruments
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-white leading-tight mb-6">
              Precision That Drives <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-blue-400">Innovation</span>
            </h1>
            <p className="text-xl text-gray-300 mb-10 max-w-2xl leading-relaxed">
              We provide world-class industrial and scientific measurement solutions for laboratories, manufacturing, and environmental monitoring.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Link href="/products" className="px-8 py-4 bg-accent hover:bg-accent/90 text-white rounded-xl font-bold transition-all shadow-lg shadow-accent/25 hover:-translate-y-1 hover:shadow-xl hover:shadow-accent/40 flex items-center gap-2">
                View Products <ArrowRight size={20} />
              </Link>
              <Link href="/quotation" className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white rounded-xl font-bold transition-all border border-white/20 hover:-translate-y-1 flex items-center gap-2">
                Request Quotation
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Company Introduction */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative rounded-3xl overflow-hidden shadow-2xl"
            >
              {/* laboratory research testing */}
              <img 
                src="https://pixabay.com/get/g5cba1c41b3c97984552f2e29178e606ff4976424f4089c8e70fd4f772da30c39855c661b1923d3d8281c7f1802101fec16861fa4df89ce29917c62d333b7d867_1280.jpg" 
                alt="Laboratory" 
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-3xl" />
              <div className="absolute bottom-6 left-6 right-6 glass-panel rounded-2xl p-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center text-white font-display font-bold text-2xl">
                    15+
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-foreground">Years of Excellence</h4>
                    <p className="text-muted-foreground text-sm">Trusted by 500+ companies</p>
                  </div>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-accent font-bold tracking-wider uppercase text-sm mb-3">About InstruTech</h2>
              <h3 className="text-4xl font-display font-bold text-foreground mb-6">Your Trusted Partner in Measurement & Analysis</h3>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                InstruTech Co., Ltd. is a leading distributor of highly accurate and reliable instruments for scientific research, industrial quality control, and environmental monitoring. We represent top global brands to bring cutting-edge technology to Thailand.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                {[
                  { icon: Shield, title: "ISO Certified" },
                  { icon: Users, title: "Expert Support" },
                  { icon: Box, title: "Premium Brands" },
                  { icon: CheckCircle2, title: "Quality Assured" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center text-primary">
                      <item.icon size={24} />
                    </div>
                    <span className="font-bold text-foreground">{item.title}</span>
                  </div>
                ))}
              </div>
              
              <Link href="/about" className="inline-flex items-center gap-2 font-bold text-primary hover:text-accent transition-colors">
                Learn more about us <ArrowRight size={20} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. Featured Categories */}
      <section className="py-24 bg-secondary/50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-display font-bold text-foreground mb-4">Product Categories</h2>
            <p className="text-muted-foreground text-lg">Browse our comprehensive range of professional instruments designed for various industries.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {displayCategories.map((cat, i) => (
              <motion.div 
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link href={`/products?categoryId=${cat.slug}`} className="block group">
                  <div className="bg-white rounded-2xl p-8 border border-border shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 h-full flex flex-col items-center text-center">
                    <div className="w-20 h-20 rounded-full bg-secondary group-hover:bg-accent/10 flex items-center justify-center text-primary group-hover:text-accent transition-colors mb-6">
                      <Microscope size={32} />
                    </div>
                    <h3 className="font-bold text-lg text-foreground mb-2">{cat.nameEn}</h3>
                    <p className="text-sm text-muted-foreground">{cat.nameTh}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Products Showcase Slider */}
      <section className="py-24 bg-background overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-display font-bold text-foreground mb-4">Featured Products</h2>
              <p className="text-muted-foreground text-lg">Discover our most popular and highly rated instruments.</p>
            </div>
            <Link href="/products" className="hidden md:flex items-center gap-2 font-bold text-primary hover:text-accent transition-colors">
              View All <ArrowRight size={20} />
            </Link>
          </div>
          
          <div className="embla" ref={emblaRef}>
            <div className="embla__container flex gap-6 pb-8">
              {displayProducts.map((prod) => (
                <div key={prod.id} className="embla__slide flex-[0_0_100%] sm:flex-[0_0_50%] lg:flex-[0_0_33.333%] min-w-0">
                  <Link href={`/products/${prod.id}`} className="block h-full">
                    <div className="bg-white rounded-2xl border border-border overflow-hidden group hover:shadow-xl transition-all duration-300 h-full flex flex-col">
                      <div className="relative h-64 bg-secondary overflow-hidden">
                        {prod.image ? (
                          <img src={prod.image} alt={prod.nameEn} className="w-full h-full object-cover mix-blend-multiply group-hover:scale-105 transition-transform duration-500" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                            <Box size={48} opacity={0.2} />
                          </div>
                        )}
                        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur text-primary text-xs font-bold px-3 py-1 rounded-full">
                          {prod.categoryName}
                        </div>
                      </div>
                      <div className="p-6 flex flex-col flex-1">
                        <h3 className="font-bold text-lg text-foreground mb-1 group-hover:text-accent transition-colors line-clamp-1">{prod.nameEn}</h3>
                        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{prod.summaryEn}</p>
                        <div className="mt-auto flex items-center font-semibold text-accent text-sm">
                          View Details <ArrowUpRight size={16} className="ml-1" />
                        </div>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-24 industrial-gradient relative overflow-hidden">
        <div 
          className="absolute inset-0 opacity-10"
          style={{ backgroundImage: `url(${import.meta.env.BASE_URL}images/pattern-dot.png)`, backgroundSize: '24px' }}
        />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Need a custom measurement solution?</h2>
          <p className="text-xl text-white/80 mb-10">Our engineering team is ready to help you select the right instruments for your specific application requirements.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="px-8 py-4 bg-white text-primary rounded-xl font-bold transition-all hover:bg-gray-100 hover:-translate-y-1 shadow-xl">
              Contact Sales Team
            </Link>
            <Link href="/services" className="px-8 py-4 bg-transparent border-2 border-white/30 text-white rounded-xl font-bold transition-all hover:bg-white/10 hover:-translate-y-1">
              Explore Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
