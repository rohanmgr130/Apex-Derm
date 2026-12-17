"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { siteConfig } from "@/data/site-config";

export function ContactForm() {
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    const formElement = event.currentTarget;
    if (!siteConfig.contactFormEndpoint) {
      setIsError(true);
      setMessage("The contact form is not connected yet. Please use the configured contact details when they are available.");
      return;
    }

    try {
      const response = await fetch(siteConfig.contactFormEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(formElement).entries())),
      });
      if (!response.ok) throw new Error(`Contact form request failed (${response.status}).`);
      setIsError(false);
      setMessage("Your message was sent.");
      formElement.reset();
    } catch (error) {
      console.error("Could not send the contact form.", error);
      setIsError(true);
      setMessage("We could not send your message. Please try again later.");
    }
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <label>Full name<input name="name" autoComplete="name" required /></label>
      <label>Email address<input name="email" type="email" autoComplete="email" required /></label>
      <label>Phone number <span className="optional">(optional)</span><input name="phone" type="tel" autoComplete="tel" /></label>
      <label>Subject<input name="subject" required /></label>
      <label>Message<textarea name="message" rows={5} required /></label>
      {message && <p className={isError ? "form-error" : "form-success"} role="status">{message}</p>}
      <button className="button button-primary" type="submit">Send message <span>↗</span></button>
    </form>
  );
}
