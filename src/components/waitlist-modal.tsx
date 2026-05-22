
"use client";

import { useState } from "react";
import { useWaitlist } from "./waitlist-context";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CheckCircle2, Loader2, Sparkles } from "lucide-react";

export function WaitlistModal() {
  const { isOpen, closeWaitlist } = useWaitlist();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    // Mocking a network delay for the waitlist submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setLoading(false);
    setSubmitted(true);
  };

  const resetAndClose = () => {
    closeWaitlist();
    // Reset state after a delay to allow the closing animation to finish
    setTimeout(() => {
      setSubmitted(false);
      setEmail("");
    }, 300);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && resetAndClose()}>
      <DialogContent className="sm:max-w-[425px] bg-[#0A0A0A] border-white/10 text-white">
        {!submitted ? (
          <div className="space-y-6 py-4">
            <DialogHeader>
              <div className="size-12 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                <Sparkles className="size-6 text-primary" />
              </div>
              <DialogTitle className="text-2xl font-headline font-bold">
                Join the <span className="text-primary">Inner Circle</span>
              </DialogTitle>
              <DialogDescription className="text-white/40 font-medium">
                Be the first to know when the IFM ecosystem goes live. Founding managers get priority access to Genesis rounds.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-[10px] font-bold uppercase tracking-widest text-white/60">
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="manager@club.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-white/5 border-white/10 focus:border-primary/50 transition-colors h-12"
                />
              </div>
              <Button
                type="submit"
                disabled={loading}
                className="w-full bg-primary text-black font-bold uppercase tracking-widest h-12 rounded-xl hover:bg-primary/90 transition-all shadow-[0_0_20px_rgba(232,139,23,0.2)]"
              >
                {loading ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  "Position Me"
                )}
              </Button>
            </form>

            <p className="text-[10px] text-center text-white/20 font-bold uppercase tracking-widest">
              By joining, you agree to receive IFM updates.
            </p>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-12 text-center space-y-6 animate-in zoom-in duration-300">
            <div className="size-20 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center">
              <CheckCircle2 className="size-10 text-green-500" />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-headline font-bold">You're on the list.</h3>
              <p className="text-white/40 text-sm font-medium">
                Welcome to the future of football management. We'll be in touch soon with your next steps.
              </p>
            </div>
            <Button
              onClick={resetAndClose}
              variant="outline"
              className="border-white/10 hover:bg-white/5 rounded-full px-8 h-10 text-[10px] font-bold uppercase tracking-widest"
            >
              Back to Site
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
