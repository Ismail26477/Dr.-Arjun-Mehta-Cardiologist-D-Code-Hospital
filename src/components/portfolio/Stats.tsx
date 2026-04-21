import { useCountUp } from "@/hooks/useCountUp";
import { Award, Users, FileText, Stethoscope } from "lucide-react";

const Stat = ({ icon: Icon, value, suffix, label }: { icon: any; value: number; suffix: string; label: string }) => {
  const { ref, value: v } = useCountUp(value);
  return (
    <div className="text-center p-6 rounded-2xl gradient-card border border-border shadow-card">
      <div className="w-12 h-12 rounded-xl gradient-hero mx-auto mb-4 flex items-center justify-center shadow-elegant">
        <Icon className="w-6 h-6 text-primary-foreground" />
      </div>
      <div className="font-display font-bold text-3xl md:text-4xl">
        <span ref={ref}>{v}</span>
        <span className="gradient-text">{suffix}</span>
      </div>
      <div className="text-sm text-muted-foreground mt-1">{label}</div>
    </div>
  );
};

export const Stats = () => (
  <section className="py-8 md:py-10 bg-muted/40">
    <div className="container">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <Stat icon={Stethoscope} value={15} suffix="+" label="Years of Experience" />
        <Stat icon={Users} value={5000} suffix="+" label="Patients Treated" />
        <Stat icon={Award} value={3500} suffix="+" label="Successful Surgeries" />
        <Stat icon={FileText} value={42} suffix="+" label="Research Papers" />
      </div>
    </div>
  </section>
);
