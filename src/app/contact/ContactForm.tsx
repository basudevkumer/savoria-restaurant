"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle, AlertCircle, Send } from "lucide-react";
import { contactSchema, type ContactFormValues } from "@/schemas";
import { cn } from "@/utils";

const SUBJECTS = [
  "General Enquiry",
  "Reservation Question",
  "Private Dining & Events",
  "Feedback & Compliments",
  "Press & Media",
  "Partnership",
  "Other",
];

type Status = "idle" | "loading" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormValues) => {
    setStatus("loading");
    await new Promise((r) => setTimeout(r, 1400));
    console.log("Contact form:", data);
    setStatus("success");
    reset();
  };

  if (status === "success") {
    return (
      <div className="flex flex-col items-center justify-center py-16 gap-5 text-center anim-scale-in">
        <CheckCircle size={56} className="text-[var(--color-success)]" strokeWidth={1.5} />
        <h3 className="heading-md !text-[1.5rem]">Message Sent!</h3>
        <p className="text-base-body max-w-sm">
          Thank you for reaching out. A member of our team will get back to
          you within 24 hours.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="btn btn-outline btn-sm mt-2"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate aria-label="Contact form">
      <h2 className="heading-sm !text-[1.25rem] mb-6">Send Us a Message</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

        {/* Name */}
        <div className="form-field">
          <label htmlFor="ct-name" className="form-label">Full Name *</label>
          <input
            id="ct-name"
            type="text"
            autoComplete="name"
            placeholder="John Smith"
            {...register("name")}
            aria-describedby={errors.name ? "ct-name-err" : undefined}
            className={cn("form-input", errors.name && "is-error")}
          />
          {errors.name && (
            <p id="ct-name-err" className="form-error">
              <AlertCircle size={13} /> {errors.name.message}
            </p>
          )}
        </div>

        {/* Email */}
        <div className="form-field">
          <label htmlFor="ct-email" className="form-label">Email Address *</label>
          <input
            id="ct-email"
            type="email"
            autoComplete="email"
            placeholder="john@example.com"
            {...register("email")}
            aria-describedby={errors.email ? "ct-email-err" : undefined}
            className={cn("form-input", errors.email && "is-error")}
          />
          {errors.email && (
            <p id="ct-email-err" className="form-error">
              <AlertCircle size={13} /> {errors.email.message}
            </p>
          )}
        </div>

        {/* Phone */}
        <div className="form-field">
          <label htmlFor="ct-phone" className="form-label">Phone (optional)</label>
          <input
            id="ct-phone"
            type="tel"
            autoComplete="tel"
            placeholder="+1 (555) 000-0000"
            {...register("phone")}
            className="form-input"
          />
        </div>

        {/* Subject */}
        <div className="form-field">
          <label htmlFor="ct-subject" className="form-label">Subject *</label>
          <select
            id="ct-subject"
            {...register("subject")}
            aria-describedby={errors.subject ? "ct-subject-err" : undefined}
            className={cn("form-input cursor-pointer", errors.subject && "is-error")}
          >
            <option value="">Select a subject</option>
            {SUBJECTS.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          {errors.subject && (
            <p id="ct-subject-err" className="form-error">
              <AlertCircle size={13} /> {errors.subject.message}
            </p>
          )}
        </div>

        {/* Message */}
        <div className="form-field sm:col-span-2">
          <label htmlFor="ct-message" className="form-label">Message *</label>
          <textarea
            id="ct-message"
            rows={5}
            placeholder="Tell us how we can help..."
            {...register("message")}
            aria-describedby={errors.message ? "ct-message-err" : undefined}
            className={cn("form-input resize-none", errors.message && "is-error")}
          />
          {errors.message && (
            <p id="ct-message-err" className="form-error">
              <AlertCircle size={13} /> {errors.message.message}
            </p>
          )}
        </div>
      </div>

      {status === "error" && (
        <div className="mt-5 p-4 rounded-lg bg-[rgba(192,57,43,0.08)] border border-[rgba(192,57,43,0.2)] flex items-center gap-3">
          <AlertCircle size={16} className="text-[var(--color-error)] shrink-0" />
          <p className="text-sm-body !text-[var(--color-error)]">
            Something went wrong. Please try again or call us directly.
          </p>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="btn btn-gold btn-lg w-full justify-center mt-8 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === "loading" ? (
          <>
            <span className="w-4 h-4 border-2 border-[#1A1208]/30 border-t-[#1A1208] rounded-full anim-spin" />
            Sending...
          </>
        ) : (
          <>
            Send Message <Send size={15} />
          </>
        )}
      </button>

      <p className="caption text-[var(--text-faint)] text-center mt-4">
        We respond to all messages within 24 hours on business days.
      </p>
    </form>
  );
}
