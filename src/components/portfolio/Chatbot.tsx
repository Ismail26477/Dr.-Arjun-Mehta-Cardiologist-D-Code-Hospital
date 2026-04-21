import { useState } from "react";
import { MessageCircle, X, Send, Bot } from "lucide-react";
import { Button } from "@/components/ui/button";

const replies: Record<string, string> = {
  hello: "Hi there! 👋 I'm Dr. Mehta's assistant. How can I help — booking, services, or directions?",
  book: "You can book instantly using the 'Book Appointment' button at the top, or call +91 98765 43210.",
  hours: "Clinic hours: Mon–Sat, 10 AM – 7 PM. Sundays for emergencies only.",
  fees: "Initial consultation is ₹1,200. Follow-ups ₹600. Insurance accepted.",
};

const respond = (q: string) => {
  const lower = q.toLowerCase();
  if (lower.includes("book") || lower.includes("appoint")) return replies.book;
  if (lower.includes("hour") || lower.includes("time") || lower.includes("open")) return replies.hours;
  if (lower.includes("fee") || lower.includes("cost") || lower.includes("price")) return replies.fees;
  if (lower.includes("hi") || lower.includes("hello") || lower.includes("hey")) return replies.hello;
  return "Great question! For specifics, please call +91 98765 43210 or book a consultation — Dr. Mehta will personally address it.";
};

export const Chatbot = () => {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<{ role: "bot" | "user"; text: string }[]>([
    { role: "bot", text: "Hi! 👋 I'm Dr. Mehta's assistant. Ask me about booking, hours, or services." },
  ]);
  const [input, setInput] = useState("");

  const send = () => {
    const text = input.trim();
    if (!text) return;
    setMsgs((m) => [...m, { role: "user", text }]);
    setInput("");
    setTimeout(() => setMsgs((m) => [...m, { role: "bot", text: respond(text) }]), 500);
  };

  return (
    <>
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-5 left-5 z-40 w-14 h-14 rounded-full gradient-cta shadow-cta hover:shadow-elegant hover:scale-110 transition-smooth flex items-center justify-center animate-pulse-glow"
          aria-label="Open chat"
        >
          <MessageCircle className="w-6 h-6 text-accent-foreground" />
        </button>
      )}
      {open && (
        <div className="fixed bottom-5 left-5 z-40 w-[calc(100vw-2.5rem)] sm:w-80 h-[440px] bg-card rounded-2xl shadow-elegant border border-border flex flex-col overflow-hidden animate-scale-in">
          <div className="gradient-hero text-primary-foreground p-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <div className="font-display font-semibold text-sm">D-Code Assistant</div>
                <div className="text-xs opacity-80">Online · Replies instantly</div>
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="w-8 h-8 rounded-full hover:bg-primary-foreground/15 flex items-center justify-center" aria-label="Close">
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-muted/30">
            {msgs.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[80%] px-3 py-2 rounded-2xl text-sm ${m.role === "user" ? "bg-primary text-primary-foreground rounded-br-sm" : "bg-card border border-border rounded-bl-sm"}`}>
                  {m.text}
                </div>
              </div>
            ))}
          </div>
          <div className="p-3 border-t border-border flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Type a message..."
              className="flex-1 px-3 py-2 rounded-lg bg-muted border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
            <Button onClick={send} size="icon" variant="cta" aria-label="Send"><Send className="w-4 h-4" /></Button>
          </div>
        </div>
      )}
    </>
  );
};
