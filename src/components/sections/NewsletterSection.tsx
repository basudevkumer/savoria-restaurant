"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle } from "lucide-react";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { cn } from "@/utils";

export function NewsletterSection() {
  const [email, setEmail]       = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRx.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section
      className="section-pad bg-[var(--bg-subtle)] border-y border-[var(--border-default)]"
      aria-label="Newsletter subscription"
    >
      <div className="container-custom max-w-2xl mx-auto text-center">
        <SectionTitle
          eyebrow="Newsletter"
          title="Stay"
          titleAccent="Inspired"
          subtitle="Seasonal menus, exclusive events, and culinary stories — delivered to your inbox."
          className="mb-10"
        />

        {submitted ? (
          <div className="flex flex-col items-center gap-4 anim-scale-in">
            <CheckCircle size={48} className="text-[var(--color-success)]" strokeWidth={1.5} />
            <p className="heading-sm !text-[1.125rem]">You&apos;re on the list!</p>
            <p className="text-base-body">Thank you for subscribing. We&apos;ll be in touch soon.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate aria-label="Newsletter form">
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <div className="flex-1 form-field">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  aria-label="Email address"
                  aria-describedby={error ? "newsletter-error" : undefined}
                  className={cn("form-input", error && "is-error")}
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="btn btn-gold shrink-0 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <span className="w-4 h-4 border-2 border-[#1A1208]/30 border-t-[#1A1208] rounded-full anim-spin" />
                ) : (
                  <>Subscribe <ArrowRight size={15} /></>
                )}
              </button>
            </div>
            {error && (
              <p id="newsletter-error" className="form-error justify-center mt-3">
                {error}
              </p>
            )}
            <p className="caption text-[var(--text-faint)] mt-4">
              No spam, ever. Unsubscribe anytime.
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
