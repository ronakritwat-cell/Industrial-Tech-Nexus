import { motion } from "framer-motion";
import { CheckCircle2, Award, Clock, Target, Globe, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";

export default function About() {
  const milestones = [
    { year: "2005", title: "Company Founded", desc: "Started as a small calibration lab in Bangkok." },
    { year: "2010", title: "ISO 17025 Accreditation", desc: "Achieved international standards for calibration." },
    { year: "2015", title: "Expanded to Environmental", desc: "Added environmental monitoring product lines." },
    { year: "2020", title: "New Headquarters", desc: "Moved to our current state-of-the-art facility." },
  ];

  return (
    <div className="min-h-screen bg-background">
      <PageHeader 
        title="About InstruTech" 
        subtitle="Delivering precision, reliability, and unparalleled service since 2005."
        image={`${import.meta.env.BASE_URL}images/about-lab.png`}
      />

      {/* Overview */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-display font-bold text-foreground mb-6">Our Story</h2>
              <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
                <p>
                  InstruTech Co., Ltd. was established with a clear vision: to elevate the standard of scientific research and industrial quality control in Thailand by providing access to world-class measurement instruments.
                </p>
                <p>
                  Over the past two decades, we have grown from a small calibration laboratory to a comprehensive solutions provider, representing over 50 leading global manufacturers and serving thousands of clients across various sectors including manufacturing, healthcare, academia, and environmental protection.
                </p>
                <p>
                  We don't just sell equipment; we provide end-to-end solutions including consultation, installation, training, and certified calibration services.
                </p>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              <div className="space-y-4">
                <div className="bg-secondary rounded-2xl p-8 text-center">
                  <div className="text-4xl font-display font-bold text-accent mb-2">50+</div>
                  <div className="text-sm font-bold text-foreground uppercase tracking-wider">Global Brands</div>
                </div>
                <div className="bg-primary text-white rounded-2xl p-8 text-center">
                  <div className="text-4xl font-display font-bold text-accent mb-2">15k+</div>
                  <div className="text-sm font-bold uppercase tracking-wider">Instruments Sold</div>
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="bg-primary text-white rounded-2xl p-8 text-center">
                  <div className="text-4xl font-display font-bold text-accent mb-2">100+</div>
                  <div className="text-sm font-bold uppercase tracking-wider">Expert Staff</div>
                </div>
                <div className="bg-secondary rounded-2xl p-8 text-center">
                  <div className="text-4xl font-display font-bold text-accent mb-2">24/7</div>
                  <div className="text-sm font-bold text-foreground uppercase tracking-wider">Technical Support</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="py-24 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-10 rounded-3xl shadow-lg border border-border"
            >
              <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center text-accent mb-6">
                <Target size={32} />
              </div>
              <h3 className="text-2xl font-display font-bold text-foreground mb-4">Our Mission</h3>
              <p className="text-muted-foreground text-lg leading-relaxed">
                To empower industries and laboratories with precise, reliable, and innovative measurement technologies, backed by exceptional technical expertise and customer service.
              </p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-primary text-white p-10 rounded-3xl shadow-lg"
            >
              <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center text-accent mb-6">
                <Globe size={32} />
              </div>
              <h3 className="text-2xl font-display font-bold mb-4">Our Vision</h3>
              <p className="text-primary-foreground/80 text-lg leading-relaxed">
                To be the undisputed leader and most trusted partner for scientific and industrial instrumentation in Southeast Asia, driving technological advancement and quality standards.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-display font-bold text-foreground mb-4">Why Choose Us</h2>
            <p className="text-muted-foreground text-lg">We don't just supply equipment; we deliver confidence.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: ShieldCheck, title: "Quality Guaranteed", desc: "Every product we deliver undergoes rigorous pre-dispatch inspection." },
              { icon: Award, title: "Certified Experts", desc: "Our engineering team holds certifications from global manufacturers." },
              { icon: Clock, title: "Fast Response", desc: "Dedicated service team guarantees a 24-hour response time for issues." }
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="text-center p-8 rounded-2xl hover:bg-secondary/50 transition-colors"
              >
                <div className="mx-auto w-20 h-20 rounded-full bg-primary flex items-center justify-center text-white mb-6">
                  <feature.icon size={32} />
                </div>
                <h4 className="text-xl font-bold text-foreground mb-3">{feature.title}</h4>
                <p className="text-muted-foreground">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-24 bg-primary text-white relative overflow-hidden">
        <div 
          className="absolute inset-0 opacity-5"
          style={{ backgroundImage: `url(${import.meta.env.BASE_URL}images/pattern-dot.png)`, backgroundSize: '24px' }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h2 className="text-4xl font-display font-bold text-center mb-16">Company History</h2>
          
          <div className="relative">
            {/* Timeline line */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-white/20 -translate-x-1/2" />
            
            <div className="space-y-12">
              {milestones.map((m, idx) => (
                <div key={idx} className={`relative flex flex-col md:flex-row items-center ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                  <div className="md:w-1/2" />
                  <div className="absolute left-4 md:left-1/2 w-8 h-8 rounded-full bg-accent border-4 border-primary -translate-x-1/2 z-10 flex items-center justify-center" />
                  <div className={`w-full md:w-1/2 pl-12 md:px-12 ${idx % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
                    <motion.div 
                      initial={{ opacity: 0, x: idx % 2 === 0 ? 30 : -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      className="bg-white/10 backdrop-blur p-6 rounded-2xl border border-white/10 hover:bg-white/20 transition-colors"
                    >
                      <span className="text-accent font-display font-bold text-2xl mb-2 block">{m.year}</span>
                      <h4 className="text-xl font-bold mb-2">{m.title}</h4>
                      <p className="text-white/70">{m.desc}</p>
                    </motion.div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
