"use client";

import { ArrowRight } from "lucide-react";

export function FooterNewsletter() {
  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="flex w-full md:w-auto gap-2"
      aria-label="Newsletter"
    >
      <input
        type="email"
        placeholder="Your email address"
        required
        aria-label="Email address"
        className="form-input flex-1 md:w-72 !bg-[#151210] !border-[#2A2218] !text-[#F5EFE6] focus:!border-[#C9A96E] placeholder:!text-[#5A4F42]"
      />
      <button type="submit" className="btn btn-gold btn-sm shrink-0 flex items-center gap-1.5">
        Subscribe <ArrowRight size={14} />
      </button>
    </form>
  );
}
