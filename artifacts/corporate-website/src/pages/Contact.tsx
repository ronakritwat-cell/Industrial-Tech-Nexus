import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { useSubmitContactForm } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  companyName: z.string().optional(),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().optional(),
  subject: z.string().min(2, "Please enter a subject"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormData = z.infer<typeof formSchema>;

export default function Contact() {
  const { toast } = useToast();
  const mutation = useSubmitContactForm();
  
  const { register, handleSubmit, reset, formState: { errors, isSubmitting, isSubmitSuccessful } } = useForm<FormData>({
    resolver: zodResolver(formSchema)
  });

  const onSubmit = (data: FormData) => {
    mutation.mutate({ data }, {
      onSuccess: () => {
        toast({ title: "Message Sent", description: "We will get back to you shortly." });
        reset();
      },
      onError: () => {
        toast({ title: "Error", description: "Failed to send message.", variant: "destructive" });
      }
    });
  };

  const contactCards = [
    { icon: Phone, title: "Phone", details: "+66 2 123 4567\n+66 2 123 4568" },
    { icon: Mail, title: "Email", details: "sales@instrutech.co.th\nsupport@instrutech.co.th" },
    { icon: Clock, title: "Business Hours", details: "Monday - Friday\n8:30 AM - 5:30 PM" },
  ];

  return (
    <div className="min-h-screen bg-background pb-24">
      <PageHeader 
        title="Contact Us" 
        subtitle="Get in touch with our team for inquiries, support, or partnership opportunities."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {contactCards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-2xl p-8 border border-border text-center shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-16 h-16 rounded-full bg-secondary text-primary mx-auto flex items-center justify-center mb-6">
                <card.icon size={28} />
              </div>
              <h3 className="font-bold text-xl mb-4">{card.title}</h3>
              <p className="text-muted-foreground whitespace-pre-line">{card.details}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white rounded-3xl overflow-hidden shadow-xl border border-border">
          {/* Form */}
          <div className="p-8 md:p-12">
            <h2 className="text-3xl font-display font-bold text-foreground mb-2">Send a Message</h2>
            <p className="text-muted-foreground mb-8">Fill out the form below and our team will respond within 24 hours.</p>

            {isSubmitSuccessful ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-green-50 border border-green-200 rounded-2xl p-10 text-center flex flex-col items-center justify-center h-64"
              >
                <CheckCircle2 size={64} className="text-green-500 mb-4" />
                <h3 className="text-2xl font-bold text-green-800 mb-2">Message Sent!</h3>
                <p className="text-green-700">Thank you for reaching out. We've received your message.</p>
                <button onClick={() => reset()} className="mt-6 text-sm font-bold text-green-700 underline">Send another message</button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-foreground">Full Name *</label>
                    <input 
                      {...register("fullName")}
                      className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-border focus:ring-2 focus:ring-accent focus:border-accent transition-all"
                      placeholder="John Doe"
                    />
                    {errors.fullName && <p className="text-destructive text-sm mt-1">{errors.fullName.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-foreground">Company Name</label>
                    <input 
                      {...register("companyName")}
                      className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-border focus:ring-2 focus:ring-accent focus:border-accent transition-all"
                      placeholder="Company Ltd."
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-foreground">Email Address *</label>
                    <input 
                      {...register("email")}
                      className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-border focus:ring-2 focus:ring-accent focus:border-accent transition-all"
                      placeholder="john@example.com"
                    />
                    {errors.email && <p className="text-destructive text-sm mt-1">{errors.email.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-foreground">Phone Number</label>
                    <input 
                      {...register("phone")}
                      className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-border focus:ring-2 focus:ring-accent focus:border-accent transition-all"
                      placeholder="+66 XX XXX XXXX"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground">Subject *</label>
                  <input 
                    {...register("subject")}
                    className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-border focus:ring-2 focus:ring-accent focus:border-accent transition-all"
                    placeholder="How can we help?"
                  />
                  {errors.subject && <p className="text-destructive text-sm mt-1">{errors.subject.message}</p>}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground">Message *</label>
                  <textarea 
                    {...register("message")}
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl bg-secondary/50 border border-border focus:ring-2 focus:ring-accent focus:border-accent transition-all resize-none"
                    placeholder="Provide detailed information about your inquiry..."
                  />
                  {errors.message && <p className="text-destructive text-sm mt-1">{errors.message.message}</p>}
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting || mutation.isPending}
                  className="w-full py-4 px-6 bg-primary hover:bg-primary/90 text-white rounded-xl font-bold transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting || mutation.isPending ? "Sending..." : <><Send size={20} /> Send Message</>}
                </button>
              </form>
            )}
          </div>

          {/* Map & Office */}
          <div className="bg-secondary relative flex flex-col h-full min-h-[400px]">
            <div className="flex-1 bg-slate-200 relative overflow-hidden">
              {/* Map Placeholder */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400 bg-[#e5e7eb] opacity-80 mix-blend-multiply">
                <MapPin size={48} className="mb-4 text-primary" />
                <span className="font-display font-bold text-xl text-primary">Interactive Map Placeholder</span>
              </div>
            </div>
            
            <div className="p-8 md:p-12 bg-primary text-white">
              <h3 className="text-2xl font-display font-bold mb-6 flex items-center gap-3">
                <MapPin className="text-accent" /> Headquarters
              </h3>
              <p className="text-lg text-primary-foreground/80 leading-relaxed mb-6">
                123 Industrial Estate, Tech Park Road<br/>
                Kwang Bang Na, Khet Bang Na<br/>
                Bangkok 10260<br/>
                Thailand
              </p>
              <div className="w-full h-px bg-white/20 mb-6" />
              <p className="text-sm text-primary-foreground/60">
                Visitor parking available at Building A.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
