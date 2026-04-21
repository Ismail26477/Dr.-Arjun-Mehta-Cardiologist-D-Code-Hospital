import { useState } from "react";
import { z } from "zod";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";
import { CheckCircle2, Calendar } from "lucide-react";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(80),
  phone: z.string().trim().min(10, "Enter a valid phone number").max(15),
  email: z.string().trim().email("Invalid email").max(120),
  date: z.string().min(1, "Pick a date"),
  time: z.string().min(1, "Pick a time"),
  message: z.string().max(500).optional(),
});

const slots = ["10:00 AM", "11:30 AM", "01:00 PM", "03:30 PM", "05:00 PM", "06:30 PM"];

export const BookingDialog = ({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) => {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [time, setTime] = useState("");

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = {
      name: String(fd.get("name") || ""),
      phone: String(fd.get("phone") || ""),
      email: String(fd.get("email") || ""),
      date: String(fd.get("date") || ""),
      time,
      message: String(fd.get("message") || ""),
    };
    const result = schema.safeParse(data);
    if (!result.success) {
      const errs: Record<string, string> = {};
      result.error.issues.forEach((i) => (errs[String(i.path[0])] = i.message));
      setErrors(errs);
      return;
    }
    setErrors({});
    setSubmitted(true);
    toast({ title: "Appointment requested!", description: `We'll confirm via call/SMS within 30 minutes.` });
    setTimeout(() => {
      setSubmitted(false);
      setTime("");
      onOpenChange(false);
    }, 2400);
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg max-h-[92vh] overflow-y-auto">
        {submitted ? (
          <div className="py-10 text-center animate-scale-in">
            <div className="w-16 h-16 rounded-full bg-secondary/15 mx-auto flex items-center justify-center mb-4">
              <CheckCircle2 className="w-8 h-8 text-secondary" />
            </div>
            <h3 className="font-display font-bold text-2xl mb-2">Request Received!</h3>
            <p className="text-muted-foreground text-sm">Our team will confirm your slot shortly.</p>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle className="font-display text-2xl flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary" />
                Book an Appointment
              </DialogTitle>
              <DialogDescription>Fill in your details. We'll confirm within 30 minutes.</DialogDescription>
            </DialogHeader>
            <form onSubmit={onSubmit} className="space-y-4 mt-2">
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <Label htmlFor="name">Full Name *</Label>
                  <Input id="name" name="name" placeholder="John Doe" maxLength={80} />
                  {errors.name && <p className="text-xs text-destructive mt-1">{errors.name}</p>}
                </div>
                <div>
                  <Label htmlFor="phone">Phone *</Label>
                  <Input id="phone" name="phone" type="tel" placeholder="+91 98765 43210" maxLength={15} />
                  {errors.phone && <p className="text-xs text-destructive mt-1">{errors.phone}</p>}
                </div>
              </div>
              <div>
                <Label htmlFor="email">Email *</Label>
                <Input id="email" name="email" type="email" placeholder="you@email.com" maxLength={120} />
                {errors.email && <p className="text-xs text-destructive mt-1">{errors.email}</p>}
              </div>
              <div>
                <Label htmlFor="date">Preferred Date *</Label>
                <Input id="date" name="date" type="date" min={today} />
                {errors.date && <p className="text-xs text-destructive mt-1">{errors.date}</p>}
              </div>
              <div>
                <Label>Preferred Time *</Label>
                <div className="grid grid-cols-3 gap-2 mt-1.5">
                  {slots.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setTime(s)}
                      className={`px-2 py-2 rounded-lg text-xs font-medium border transition-smooth ${
                        time === s
                          ? "bg-primary text-primary-foreground border-primary shadow-soft"
                          : "bg-card border-border hover:border-primary/40"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
                {errors.time && <p className="text-xs text-destructive mt-1">{errors.time}</p>}
              </div>
              <div>
                <Label htmlFor="message">Message (optional)</Label>
                <Textarea id="message" name="message" placeholder="Briefly describe your concern" maxLength={500} rows={3} />
              </div>
              <Button type="submit" variant="cta" size="lg" className="w-full">
                Confirm Appointment Request
              </Button>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};
