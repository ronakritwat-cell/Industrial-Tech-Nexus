import { Microscope } from "lucide-react";

export function LoadingSpinner() {
  return (
    <div className="min-h-[400px] w-full flex flex-col items-center justify-center text-primary gap-4">
      <div className="relative">
        <div className="absolute inset-0 rounded-full border-4 border-primary/20 animate-pulse"></div>
        <div className="absolute inset-0 rounded-full border-4 border-t-accent animate-spin"></div>
        <div className="w-16 h-16 flex items-center justify-center">
          <Microscope className="w-6 h-6 text-primary animate-pulse" />
        </div>
      </div>
      <p className="text-sm font-medium tracking-widest uppercase text-muted-foreground">Loading Data...</p>
    </div>
  );
}
