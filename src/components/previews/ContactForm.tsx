"use client";

import { startTransition, useActionState, type FormEvent } from "react";
import { sendContactMessage, type ContactState } from "@/app/contact/actions";

interface ContactFormProps {
  email: string;
  isLight: boolean;
}

const display = { fontFamily: "var(--font-sankofa), sans-serif" };

export function ContactForm({ email, isLight }: ContactFormProps) {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendContactMessage, null);
  const field =
    "mt-2 w-full bg-transparent px-0 py-3 text-base outline-none border-b transition-colors " +
    (isLight
      ? "border-black/15 placeholder:text-[#0F1B14]/30 focus:border-[#006B3F]"
      : "border-white/20 placeholder:text-[#EFEDE4]/30 focus:border-[#FCD116]");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    startTransition(() => {
      action(data);
    });
  }

  if (state && "ok" in state) {
    return (
      <p
        role="status"
        className={`mt-10 text-base leading-relaxed ${isLight ? "text-[#006B3F]" : "text-[#FCD116]"}`}
      >
        Thank you. We received your message and will reply by email.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mt-10">
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
        <label>
          Website
          <input name="website" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block text-sm">
          <span className={isLight ? "text-[#0F1B14]/55" : "text-[#EFEDE4]/55"}>Name</span>
          <input name="name" type="text" required autoComplete="name" className={field} />
        </label>
        <label className="block text-sm">
          <span className={isLight ? "text-[#0F1B14]/55" : "text-[#EFEDE4]/55"}>Email</span>
          <input name="email" type="email" required autoComplete="email" className={field} />
        </label>
      </div>
      <label className="mt-6 block text-sm">
        <span className={isLight ? "text-[#0F1B14]/55" : "text-[#EFEDE4]/55"}>
          Phone <span className="opacity-60">(optional)</span>
        </span>
        <input name="phone" type="tel" autoComplete="tel" className={field} />
      </label>
      <label className="mt-6 block text-sm">
        <span className={isLight ? "text-[#0F1B14]/55" : "text-[#EFEDE4]/55"}>Message</span>
        <textarea name="message" required rows={6} className={`${field} resize-y`} />
      </label>
      <button
        type="submit"
        disabled={pending}
        className={`btn-premium disabled:opacity-60 mt-10 rounded-full px-8 py-3.5 text-sm font-semibold ${
          isLight ? "bg-[#006B3F] text-white" : "bg-[#FCD116] text-[#06110D]"
        }`}
        style={display}
      >
        {pending ? "Sending..." : "Send message"}
      </button>
      {state && "error" in state ? (
        <p role="alert" className={`mt-4 text-sm leading-relaxed ${isLight ? "text-[#9B1C1C]" : "text-[#FF9C9C]"}`}>
          {state.error}
        </p>
      ) : (
        <p className={`mt-4 text-sm leading-relaxed ${isLight ? "text-[#0F1B14]/50" : "text-[#EFEDE4]/50"}`}>
          Prefer email? Write to{" "}
          <a href={`mailto:${email}`} className="underline underline-offset-4">
            {email}
          </a>
          .
        </p>
      )}
    </form>
  );
}
