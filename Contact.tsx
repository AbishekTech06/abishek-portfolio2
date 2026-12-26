import { useState, type ChangeEvent, type FormEvent } from "react";
import { CheckCircle2, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import { profile } from "./portfolio";
import { Section } from "./Section";
import { Reveal } from "./Reveal";
import { GlassCard } from "./GlassCard";
import { Button, ButtonLink, external } from "./Button";
import { GithubIcon, LinkedinIcon } from "./Icons";

type Fields = { name: string; email: string; subject: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(v: Fields): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Please enter your name (at least 2 characters).";
  if (!v.email.trim()) e.email = "Please enter your email address.";
  else if (!emailPattern.test(v.email.trim())) e.email = "Please enter a valid email address.";
  if (v.subject.trim().length < 3) e.subject = "Please enter a subject (at least 3 characters).";
  if (v.message.trim().length < 10) e.message = "Please write a message of at least 10 characters.";
  return e;
}

const inputBase =
  "w-full rounded-2xl border bg-glass px-4 py-3 text-[15px] text-fg placeholder:text-muted/70 outline-none transition-colors focus:border-accent-hot";

export function Contact() {
  const [values, setValues] = useState<Fields>({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof Fields, boolean>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const next = { ...values, [e.target.name]: e.target.value } as Fields;
    setValues(next);
    if (touched[e.target.name as keyof Fields]) setErrors(validate(next));
    if (status === "done") setStatus("idle");
  };
  const onBlur = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setTouched((t) => ({ ...t, [e.target.name]: true }));
    setErrors(validate(values));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    setTouched({ name: true, email: true, subject: true, message: true });
    if (Object.keys(found).length) {
      const first = (["name", "email", "subject", "message"] as const).find((k) => found[k]);
      if (first) document.getElementById(`field-${first}`)?.focus();
      return;
    }
    setStatus("sending");
    const subject = encodeURIComponent(`${values.subject.trim()} — from ${values.name.trim()}`);
    const body = encodeURIComponent(`${values.message.trim()}\n\n— ${values.name.trim()}\n${values.email.trim()}`);
    window.setTimeout(() => {
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setStatus("done");
    }, 350);
  };

  const field = (k: keyof Fields) => ({
    id: `field-${k}`,
    name: k,
    value: values[k],
    onChange,
    onBlur,
    "aria-invalid": touched[k] && errors[k] ? true : undefined,
    "aria-describedby": touched[k] && errors[k] ? `err-${k}` : undefined,
    className: `${inputBase} ${touched[k] && errors[k] ? "border-red-400/70" : "border-line"}`,
  });
  const err = (k: keyof Fields) =>
    touched[k] && errors[k] ? (
      <p id={`err-${k}`} role="alert" className="mt-1.5 text-xs text-red-400">
        {errors[k]}
      </p>
    ) : null;

  const info = [
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: "Phone", value: profile.phone, href: profile.phoneHref },
    { icon: MapPin, label: "Location", value: profile.location },
  ];

  return (
    <Section id="contact" eyebrow="07 — Contact" title="Let's Build Something Intelligent Together.">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <div className="space-y-4">
            {info.map(({ icon: Icon, label, value, href }) => (
              <GlassCard key={label} className="p-5">
                <div className="flex items-center gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent-strong/15 text-accent">
                    <Icon size={20} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-muted">{label}</p>
                    {href ? (
                      <a href={href} className="block truncate font-medium transition-colors hover:text-accent">
                        {value}
                      </a>
                    ) : (
                      <p className="font-medium">{value}</p>
                    )}
                  </div>
                </div>
              </GlassCard>
            ))}

            <GlassCard className="p-6">
              <p className="text-sm text-muted">Connect with me</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <ButtonLink href={profile.github} {...external} size="sm" variant="outline">
                  <GithubIcon className="h-4 w-4" /> GitHub
                </ButtonLink>
                <ButtonLink href={profile.linkedin} {...external} size="sm" variant="outline">
                  <LinkedinIcon className="h-4 w-4" /> LinkedIn
                </ButtonLink>
              </div>
            </GlassCard>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <GlassCard className="neon-border p-7 sm:p-9">
            <form onSubmit={onSubmit} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="field-name" className="mb-2 block text-xs font-medium text-muted">
                    Name
                  </label>
                  <input type="text" placeholder="Your name" autoComplete="name" {...field("name")} />
                  {err("name")}
                </div>
                <div>
                  <label htmlFor="field-email" className="mb-2 block text-xs font-medium text-muted">
                    Email
                  </label>
                  <input type="email" placeholder="you@example.com" autoComplete="email" {...field("email")} />
                  {err("email")}
                </div>
              </div>
              <div>
                <label htmlFor="field-subject" className="mb-2 block text-xs font-medium text-muted">
                  Subject
                </label>
                <input type="text" placeholder="Project collaboration, internship, or inquiry" {...field("subject")} />
                {err("subject")}
              </div>
              <div>
                <label htmlFor="field-message" className="mb-2 block text-xs font-medium text-muted">
                  Message
                </label>
                <textarea rows={4} placeholder="Tell me about your project or opportunity..." {...field("message")} />
                {err("message")}
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <Button type="submit" disabled={status === "sending"}>
                  {status === "sending" ? (
                    <>
                      <Loader2 size={16} className="animate-spin" /> Opening email app...
                    </>
                  ) : (
                    <>
                      <Send size={16} /> Send Message
                    </>
                  )}
                </Button>
                {status === "done" && (
                  <p role="status" className="inline-flex items-center gap-2 text-sm text-accent">
                    <CheckCircle2 size={16} /> Your email app was opened with the pre-filled message.
                  </p>
                )}
              </div>
            </form>
          </GlassCard>
        </Reveal>
      </div>
    </Section>
  );
}
