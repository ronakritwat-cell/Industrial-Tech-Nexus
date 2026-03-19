import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Trash2, ShoppingCart, Minus, Plus, ArrowRight, CheckCircle2, FileText } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { useQuotationStore } from "@/lib/store";
import { useSubmitQuotation } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  fullName: z.string().min(2, "Name is required"),
  companyName: z.string().optional(),
  email: z.string().email("Valid email required"),
  phone: z.string().min(8, "Valid phone required"),
  address: z.string().optional(),
  taxId: z.string().optional(),
  projectName: z.string().optional(),
  note: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

export default function Quotation() {
  const { toast } = useToast();
  const mutation = useSubmitQuotation();
  
  const { items, updateQuantity, removeItem, clearCart } = useQuotationStore();
  const [isSuccess, setIsSuccess] = useState(false);

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(formSchema)
  });

  const onSubmit = (data: FormData) => {
    if (items.length === 0) {
      toast({ title: "Cart is empty", variant: "destructive" });
      return;
    }

    const payload = {
      ...data,
      items: items.map(i => ({
        productId: i.productId,
        productName: i.productName,
        quantity: i.quantity,
      }))
    };

    mutation.mutate({ data: payload }, {
      onSuccess: () => {
        setIsSuccess(true);
        clearCart();
        window.scrollTo(0, 0);
      },
      onError: () => {
        toast({ title: "Error submitting request", variant: "destructive" });
      }
    });
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-background pt-32 pb-24">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-3xl p-12 shadow-xl border border-border"
          >
            <CheckCircle2 size={80} className="text-green-500 mx-auto mb-6" />
            <h1 className="text-4xl font-display font-bold text-foreground mb-4">Request Submitted!</h1>
            <p className="text-xl text-muted-foreground mb-8">
              Thank you for your interest. Our sales engineering team will review your requested items and contact you with a formal quotation shortly.
            </p>
            <Link href="/" className="px-8 py-4 bg-primary text-white rounded-xl font-bold inline-block hover:bg-primary/90 transition-all">
              Return to Homepage
            </Link>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      <PageHeader 
        title="Quotation Request" 
        subtitle="Review your selected items and provide details to receive an official quote."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Cart Items */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-6">
              <ShoppingCart className="text-primary" size={28} />
              <h2 className="text-2xl font-display font-bold text-foreground">Your Selected Items</h2>
              <span className="ml-auto bg-secondary text-primary px-3 py-1 rounded-full text-sm font-bold">
                {items.length} Items
              </span>
            </div>

            {items.length === 0 ? (
              <div className="bg-white rounded-2xl border border-dashed border-border p-16 text-center shadow-sm">
                <FileText size={64} className="mx-auto text-muted-foreground/30 mb-4" />
                <h3 className="text-xl font-bold text-foreground mb-2">Your list is empty</h3>
                <p className="text-muted-foreground mb-8">Browse our catalog to add products to your quotation request.</p>
                <Link href="/products" className="px-8 py-4 bg-primary text-white rounded-xl font-bold inline-block hover:bg-primary/90 transition-all">
                  Browse Products
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map((item) => (
                  <motion.div 
                    key={item.productId}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-2xl p-4 sm:p-6 border border-border shadow-sm flex flex-col sm:flex-row gap-6 items-center"
                  >
                    <div className="w-24 h-24 bg-secondary rounded-xl overflow-hidden shrink-0 flex items-center justify-center p-2">
                      {item.image ? (
                        <img src={item.image} alt={item.productName} className="w-full h-full object-contain mix-blend-multiply" />
                      ) : (
                        <ShoppingCart className="text-muted-foreground/30" size={32} />
                      )}
                    </div>
                    
                    <div className="flex-1 text-center sm:text-left">
                      <div className="text-xs font-bold text-accent uppercase tracking-wider mb-1">{item.categoryName}</div>
                      <h4 className="font-bold text-lg text-foreground line-clamp-2">{item.productName}</h4>
                    </div>

                    <div className="flex items-center gap-6">
                      <div className="flex items-center bg-secondary rounded-lg border border-border/50">
                        <button 
                          onClick={() => updateQuantity(item.productId, Math.max(1, item.quantity - 1))}
                          className="w-10 h-10 flex items-center justify-center text-foreground hover:bg-black/5 rounded-l-lg transition-colors"
                        >
                          <Minus size={16} />
                        </button>
                        <span className="w-12 text-center font-bold">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                          className="w-10 h-10 flex items-center justify-center text-foreground hover:bg-black/5 rounded-r-lg transition-colors"
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                      <button 
                        onClick={() => removeItem(item.productId)}
                        className="w-10 h-10 flex items-center justify-center text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          {/* Form */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl shadow-xl border border-border p-8 sticky top-32">
              <h3 className="text-2xl font-display font-bold text-primary mb-6 border-b border-border pb-4">Contact Information</h3>
              
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-foreground">Full Name *</label>
                  <input {...register("fullName")} className="w-full px-4 py-2.5 rounded-lg bg-secondary/50 border border-border focus:ring-2 focus:ring-accent outline-none" />
                  {errors.fullName && <p className="text-destructive text-xs">{errors.fullName.message}</p>}
                </div>
                
                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-foreground">Company Name</label>
                  <input {...register("companyName")} className="w-full px-4 py-2.5 rounded-lg bg-secondary/50 border border-border focus:ring-2 focus:ring-accent outline-none" />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-sm font-bold text-foreground">Email *</label>
                    <input {...register("email")} className="w-full px-4 py-2.5 rounded-lg bg-secondary/50 border border-border focus:ring-2 focus:ring-accent outline-none" />
                    {errors.email && <p className="text-destructive text-xs">{errors.email.message}</p>}
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-bold text-foreground">Phone *</label>
                    <input {...register("phone")} className="w-full px-4 py-2.5 rounded-lg bg-secondary/50 border border-border focus:ring-2 focus:ring-accent outline-none" />
                    {errors.phone && <p className="text-destructive text-xs">{errors.phone.message}</p>}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-foreground">Project Name (Optional)</label>
                  <input {...register("projectName")} className="w-full px-4 py-2.5 rounded-lg bg-secondary/50 border border-border focus:ring-2 focus:ring-accent outline-none" />
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-foreground">Additional Notes</label>
                  <textarea {...register("note")} rows={3} className="w-full px-4 py-2.5 rounded-lg bg-secondary/50 border border-border focus:ring-2 focus:ring-accent outline-none resize-none" placeholder="Special requirements or questions..." />
                </div>

                <button 
                  type="submit" 
                  disabled={items.length === 0 || isSubmitting || mutation.isPending}
                  className="w-full mt-6 py-4 bg-primary text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-primary/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
                >
                  {isSubmitting || mutation.isPending ? "Submitting..." : <>Submit Request <ArrowRight size={20} /></>}
                </button>
                <p className="text-xs text-center text-muted-foreground mt-4">
                  By submitting this request, you agree to our privacy policy. No payment is required.
                </p>
              </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
