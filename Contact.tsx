import { useState, type ChangeEvent, type FormEvent } from "react";
import { CheckCircle2, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import { profile } from "../data/portfolio";
import { Section } from "../components/ui/Section";
import { Reveal } from "../components/ui/Reveal";
import { GlassCard } from "../components/ui/GlassCard";
import { Button, ButtonLink, external } from "../components/ui/Button";
import { GithubIcon, LinkedinIcon } from "../components/ui/Icons";

type Fields = { name: string; email: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(v: Fields): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Please enter your name (at least 2 characters).";
  if (!v.email.trim()) e.email = "Please enter your email address.";
  else if (!emailPattern.test(v.email.trim())) e.email = "Please enter a valid email address.";
  if (v.message.trim().length < 10) e.message = "Please write a message of at least 10 characters.";
  return e;
}

const inputBase =
  "w-full rounded-2xl border bg-glass px-4 py-3 text-[15px] text-fg placeholder:text-muted/70 outline-none transition-colors focus:border-accent";

export function Contact() {
  const [values, setValues] = useState<Fields>({ name: "", email: "", message: "" });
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
    setTouched({ name: true, email: true, message: true });
    if (Object.keys(found).length) {
      const first = (["name", "email", "message"] as const).find((k) => found[k]);
      if (first) document.getElementById(`field-${first}`)?.focus();
      return;
    }
    setStatus("sending");
    const subject = encodeURIComponent(`Portfolio enquiry from ${values.name.trim()}`);
    const body = encodeURIComponent(`${values.message.trim()}\n\n— ${values.name.trim()}\n${values.email.trim()}`);
    window.setTimeout(() => {
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setStatus("done");
    }, 400);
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
            {info.map(({ icon: Icon, label, value, href }) => {
              const body = (
                <>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent-strong/15 text-accent">
                    <Icon size={20} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs text-muted">{label}</span>
                    <span className="block break-words text-[15px] font-medium">{value}</span>
                  </span>
                </>
              );
              return href ? (
                <a key={label} href={href} className="glass flex items-center gap-4 rounded-2xl p-4 transition-colors hover:border-accent">
                  {body}
                </a>
              ) : (
                <div key={label} className="glass flex items-center gap-4 rounded-2xl p-4">
                  {body}
                </div>
              );
            })}
            <div className="flex flex-wrap gap-3 pt-2">
              <ButtonLink href={`mailto:${profile.email}`}>
                <Mail size={16} /> Email Me
              </ButtonLink>
              <ButtonLink href={profile.linkedin} {...external} variant="outline">
                <LinkedinIcon className="h-4 w-4" /> LinkedIn
              </ButtonLink>
              <ButtonLink href={profile.github} {...external} variant="outline">
                <GithubIcon className="h-4 w-4" /> GitHub
              </ButtonLink>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <GlassCard className="p-7 sm:p-9">
            <form onSubmit={onSubmit} noValidate aria-label="Contact form" className="space-y-5">
              <div>
                <label htmlFor="field-name" className="mb-2 block text-sm font-medium">Name</label>
                <input type="text" autoComplete="name" placeholder="Your name" {...field("name")} />
                {err("name")}
              </div>
              <div>
                <label htmlFor="field-email" className="mb-2 block text-sm font-medium">Email</label>
                <input type="email" autoComplete="email" placeholder="you@company.com" {...field("email")} />
                {err("email")}
              </div>
              <div>
                <label htmlFor="field-message" className="mb-2 block text-sm font-medium">Message</label>
                <textarea rows={5} placeholder="How can I help?" {...field("message")} className={`${field("message").className} resize-y`} />
                {err("message")}
              </div>
              <Button type="submit" disabled={status === "sending"} className="w-full sm:w-auto">
                {status === "sending" ? <Loader2 size={17} className="animate-spin" /> : <Send size={17} />}
                {status === "sending" ? "Opening your email app…" : "Send Message"}
              </Button>
              <div aria-live="polite" className="min-h-[1.25rem] text-sm">
                {status === "done" && (
                  <p className="flex items-start gap-2 text-accent">
                    <CheckCircle2 size={17} className="mt-0.5 shrink-0" />
                    <span>
                      Your email app should now be open with the message ready to send. If it didn't open, write to{" "}
                      <a className="underline" href={`mailto:${profile.email}`}>{profile.email}</a>.
                    </span>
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
