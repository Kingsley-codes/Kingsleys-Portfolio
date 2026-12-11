"use client";

import type { FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";

export default function ContactForm() {
  function openEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Portfolio inquiry from ${fields.get("name")}`);
    const body = encodeURIComponent(`${fields.get("message")}\r\n\r\nReply to ${fields.get("email")}`);
    window.location.href = `mailto:agbamkingsley@gmail.com?subject=${subject}&body=${body}`;
  }

  return (
    <form className="contact-form" onSubmit={openEmail}>
      <h2>Write a message</h2>
      <div className="contact-fields">
        <label>Your name <input name="name" autoComplete="name" required /></label>
        <label>Email address <input name="email" type="email" autoComplete="email" required /></label>
      </div>
      <label>Message <textarea name="message" rows={6} required /></label>
      <button className="button button-primary" type="submit">Open email app <ArrowUpRight size={17} /></button>
    </form>
  );
}
