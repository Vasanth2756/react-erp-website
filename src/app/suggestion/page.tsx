"use client";

import React, { useState } from "react";
import { Send, User, StickyNote, CheckCircle } from "lucide-react";

export default function SuggestionPage() {
  const [name, setName] = useState("");
  const [suggestion, setSuggestion] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !suggestion.trim()) return;
    
    setIsSubmitting(true);
    
    // Simulate API call with delay for better UX
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setSubmitted(true);
    setIsSubmitting(false);
  };

  const handleReset = () => {
    setName("");
    setSuggestion("");
    setSubmitted(false);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] w-full bg-background">
      <main className="mx-auto w-full max-w-3xl px-4 sm:px-6 lg:px-8 py-8">
        <section className="rounded-xl border bg-card p-6 shadow-sm transition-all duration-300 hover:shadow-md">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-lg bg-primary/10 p-2 transition-transform duration-300 group-hover:scale-110">
              <StickyNote className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-semibold tracking-tight font-heading">Suggestion Box</h1>
              <p className="text-sm text-muted-foreground">We value your feedback. Share your ideas to improve the college experience.</p>
            </div>
          </div>

          {submitted ? (
            <div className="rounded-lg border bg-background p-6 text-center animate-in fade-in duration-500">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <CheckCircle className="h-5 w-5 text-primary" />
              </div>
              <h2 className="text-lg font-semibold font-heading">Thank you for your suggestion, {name.split(" ")[0]}!</h2>
              <p className="mt-1 text-sm text-muted-foreground">Your feedback has been recorded. We'll review it shortly.</p>
              <button
                onClick={handleReset}
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                <Send className="h-4 w-4" /> Submit Another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium">Your Name</label>
                <div className="flex items-center gap-2 rounded-lg border bg-background px-3 py-2 transition-colors focus-within:ring-2 focus-within:ring-primary">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                    maxLength={80}
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="suggestion" className="mb-2 block text-sm font-medium">Suggestion Details</label>
                <textarea
                  id="suggestion"
                  value={suggestion}
                  onChange={(e) => setSuggestion(e.target.value)}
                  placeholder="Describe your suggestion..."
                  className="min-h-36 w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:ring-2 focus:ring-primary"
                  maxLength={1000}
                  required
                />
                <div className="mt-1 text-xs text-muted-foreground">{suggestion.length}/1000</div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-all duration-200 hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 active:scale-95"
                >
                  {isSubmitting ? (
                    <>
                      <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Submit Suggestion
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </section>
      </main>
    </div>
  );
}