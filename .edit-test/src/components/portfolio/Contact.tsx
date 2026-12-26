import { FormEvent, useState } from "react";
import { toast } from "sonner";
import { z } from "zod";
import emailjs from "@emailjs/browser";
import { profile } from "../../data";
import { Section } from "./Section";

const EMAILJS_SERVICE_ID = "service_rs9y4oo";
const EMAILJS_TEMPLATE_ID = "template_z7r0txs";
const EMAILJS_PUBLIC_KEY = "3fkYf63gVTHQlS_FL";

const schema = z.object({
  name: z.string().trim().min(1, "Name required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  message: z.string().trim().min(1, "Message required").max(1000),
});

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      toast.success("Email copied to clipboard");
    } catch {
      toast.error("Couldn't copy — email it directly instead.");
    }
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const result = schema.safeParse(form);
    if (!result.success) {
      toast.error(result.error.issues[0].message);
      return;
    }
    setLoading(true);
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          message: form.message,
          reply_to: form.email,
        },
        { publicKey: EMAILJS_PUBLIC_KEY },
      );
      toast.success("Message sent! I'll get back to you soon.");
      setForm({ name: "", email: "", message: "" });
    } catch {
      toast.error("Failed to send. Please try again or email directly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Section id="contact" title="Contact" subtitle="Have an opportunity, project, or just want to say hi? Drop a message.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="card">
          <h3 className="text-lg">Email</h3>
          <a href={`mailto:${profile.email}`} className="link break-all">{profile.email}</a>
          <button type="button" onClick={copyEmail} className="button button-outline block mt-3">Copy email</button>
          <h3 className="text-lg mt-6">Location</h3>
          <p>{profile.location}</p>
        </div>

        <form onSubmit={submit} noValidate className="card space-y-4">
          <label className="block">
            Name
            <input
              className="input"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              maxLength={100}
            />
          </label>
          <label className="block">
            Email
            <input
              className="input"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              maxLength={255}
            />
          </label>
          <label className="block">
            Message
            <textarea
              className="input"
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              maxLength={1000}
            />
          </label>
          <button type="submit" disabled={loading} className="button">
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </Section>
  );
}
