"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle, AlertCircle } from "lucide-react";
import { reservationSchema, type ReservationFormValues } from "@/schemas";
import { RESERVATION_TIMES, OCCASIONS } from "@/constants";
import { getTodayDate } from "@/utils";
import { cn } from "@/utils";

type Status = "idle" | "loading" | "success" | "error";

export function ReservationForm() {
  const [status, setStatus] = useState<Status>("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ReservationFormValues>({
    resolver: zodResolver(reservationSchema),
  });

  const onSubmit = async (data: ReservationFormValues) => {
    setStatus("loading");
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1500));
    console.log("Reservation submitted:", data);
    setStatus("success");
    reset();
  };

  if (status === "success") {
    return (
      <div className="flex flex-col items-center justify-center py-16 gap-5 text-center anim-scale-in">
        <CheckCircle size={56} className="text-[var(--color-success)]" strokeWidth={1.5} />
        <h3 className="heading-md !text-[1.5rem]">Reservation Received!</h3>
        <p className="text-base-body max-w-sm">
          Thank you! We&apos;ll confirm your reservation within 2 hours via email.
          We look forward to welcoming you.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="btn btn-outline btn-sm mt-2"
        >
          Make Another Reservation
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate aria-label="Table reservation form">
      <h2 className="heading-sm !text-[1.25rem] mb-6">Reservation Details</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

        {/* Name */}
        <div className="form-field">
          <label htmlFor="res-name" className="form-label">Full Name *</label>
          <input
            id="res-name"
            type="text"
            autoComplete="name"
            placeholder="John Smith"
            {...register("name")}
            aria-describedby={errors.name ? "res-name-err" : undefined}
            className={cn("form-input", errors.name && "is-error")}
          />
          {errors.name && (
            <p id="res-name-err" className="form-error">
              <AlertCircle size={13} /> {errors.name.message}
            </p>
          )}
        </div>

        {/* Email */}
        <div className="form-field">
          <label htmlFor="res-email" className="form-label">Email Address *</label>
          <input
            id="res-email"
            type="email"
            autoComplete="email"
            placeholder="john@example.com"
            {...register("email")}
            aria-describedby={errors.email ? "res-email-err" : undefined}
            className={cn("form-input", errors.email && "is-error")}
          />
          {errors.email && (
            <p id="res-email-err" className="form-error">
              <AlertCircle size={13} /> {errors.email.message}
            </p>
          )}
        </div>

        {/* Phone */}
        <div className="form-field">
          <label htmlFor="res-phone" className="form-label">Phone Number *</label>
          <input
            id="res-phone"
            type="tel"
            autoComplete="tel"
            placeholder="+1 (555) 000-0000"
            {...register("phone")}
            aria-describedby={errors.phone ? "res-phone-err" : undefined}
            className={cn("form-input", errors.phone && "is-error")}
          />
          {errors.phone && (
            <p id="res-phone-err" className="form-error">
              <AlertCircle size={13} /> {errors.phone.message}
            </p>
          )}
        </div>

        {/* Guests */}
        <div className="form-field">
          <label htmlFor="res-guests" className="form-label">Number of Guests *</label>
          <select
            id="res-guests"
            {...register("guests")}
            aria-describedby={errors.guests ? "res-guests-err" : undefined}
            className={cn("form-input cursor-pointer", errors.guests && "is-error")}
          >
            <option value="">Select guests</option>
            {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
              <option key={n} value={String(n)}>
                {n} {n === 1 ? "Guest" : "Guests"}
              </option>
            ))}
            <option value="11+">11+ Guests (call us)</option>
          </select>
          {errors.guests && (
            <p id="res-guests-err" className="form-error">
              <AlertCircle size={13} /> {errors.guests.message}
            </p>
          )}
        </div>

        {/* Date */}
        <div className="form-field">
          <label htmlFor="res-date" className="form-label">Preferred Date *</label>
          <input
            id="res-date"
            type="date"
            min={getTodayDate()}
            {...register("date")}
            aria-describedby={errors.date ? "res-date-err" : undefined}
            className={cn("form-input cursor-pointer", errors.date && "is-error")}
          />
          {errors.date && (
            <p id="res-date-err" className="form-error">
              <AlertCircle size={13} /> {errors.date.message}
            </p>
          )}
        </div>

        {/* Time */}
        <div className="form-field">
          <label htmlFor="res-time" className="form-label">Preferred Time *</label>
          <select
            id="res-time"
            {...register("time")}
            aria-describedby={errors.time ? "res-time-err" : undefined}
            className={cn("form-input cursor-pointer", errors.time && "is-error")}
          >
            <option value="">Select time</option>
            {RESERVATION_TIMES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          {errors.time && (
            <p id="res-time-err" className="form-error">
              <AlertCircle size={13} /> {errors.time.message}
            </p>
          )}
        </div>

        {/* Occasion — full width */}
        <div className="form-field sm:col-span-2">
          <label htmlFor="res-occasion" className="form-label">Occasion (optional)</label>
          <select
            id="res-occasion"
            {...register("occasion")}
            className="form-input cursor-pointer"
          >
            <option value="">Select occasion</option>
            {OCCASIONS.map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
        </div>

        {/* Special requests — full width */}
        <div className="form-field sm:col-span-2">
          <label htmlFor="res-requests" className="form-label">Special Requests (optional)</label>
          <textarea
            id="res-requests"
            rows={4}
            placeholder="Dietary requirements, seating preferences, celebrations..."
            {...register("specialRequests")}
            aria-describedby={errors.specialRequests ? "res-req-err" : undefined}
            className={cn("form-input resize-none", errors.specialRequests && "is-error")}
          />
          {errors.specialRequests && (
            <p id="res-req-err" className="form-error">
              <AlertCircle size={13} /> {errors.specialRequests.message}
            </p>
          )}
        </div>
      </div>

      {/* Error banner */}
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
            Submitting...
          </>
        ) : (
          "Confirm Reservation"
        )}
      </button>

      <p className="caption text-[var(--text-faint)] text-center mt-4">
        By submitting, you agree to our cancellation policy. Confirmation sent via email.
      </p>
    </form>
  );
}
