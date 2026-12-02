import { useState, type FormEvent } from "react";
import { z } from "zod";
import { toast } from "sonner";
import {
  ArrowRight, ArrowUp, Check, Code2, Copy, Github, Globe, Languages, Linkedin, Mail, Menu,
  MessageSquare, Moon, Palette, Sparkles, Sun, X,
} from "lucide-react";
import portrait from "@/assets/youssef-portrait.jpeg.asset.json";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { contactInfo } from "@/content/site";
import { buildContactMailto } from "@/lib/mailto";
import { usePrefs } from "./prefs";
import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";

const serviceIcons = { palette: Palette, code: Code2, sparkles: Sparkles, message: MessageSquare } as const;
const socialIcons: Record<string, typeof Github> = { GitHub: Github, LinkedIn: Linkedin };

function SectionHead({ eyebrow, heading }: { eyebrow: string; heading: string }) {
  return (
    <Reveal className="mx-auto mb-14 max-w-2xl text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl">{heading}</h2>
    </Reveal>
  );
}

export function Navbar() {
  const { t, toggleLang, toggleTheme, theme } = usePrefs();
  const [open, setOpen] = useState(false);
  const links = [
    ["services", t.nav.services], ["work", t.nav.work], ["about", t.nav.about],
    ["skills", t.nav.skills], ["process", t.nav.process], ["contact", t.nav.contact],
  ] as const;
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/75 backdrop-blur-lg">
      <nav className="container-site flex h-16 items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-2 font-bold tracking-tight">
          <span className="grid size-8 place-items-center rounded-lg bg-primary text-sm text-primary-foreground">
            {t.hero.name.charAt(0)}
          </span>
          <span className="truncate">{t.hero.name}</span>
        </a>
        <ul className="hidden items-center gap-1 lg:flex">
          {links.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground">{label}</a>
            </li>
          ))}
        </ul>
        <div className="flex shrink-0 items-center gap-1">
          <Button variant="ghost" size="sm" onClick={toggleLang} aria-label="Language" className="gap-1.5">
            <Languages className="size-4" /> {t.nav.langToggle}
          </Button>
          <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label={t.nav.themeToggle}>
            {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </Button>
          <Button asChild size="sm" className="hidden sm:inline-flex"><a href="#contact">{t.nav.hire}</a></Button>
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setOpen((o) => !o)} aria-label={t.nav.menu}>
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
      </nav>
      {open && (
        <ul className="container-site flex flex-col gap-1 pb-4 lg:hidden">
          {links.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} onClick={() => setOpen(false)} className="block rounded-md px-3 py-2.5 text-muted-foreground hover:bg-muted hover:text-foreground">{label}</a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}

export function Hero() {
  const { t } = usePrefs();
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="hero-glow pointer-events-none absolute inset-0" />
      <div className="container-site relative grid items-center gap-14 py-20 md:grid-cols-[1.2fr_1fr] md:py-32">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
            <span className="size-2 rounded-full bg-success animate-pulse" /> {t.hero.available}
          </span>
          <h1 className="mt-6 text-5xl font-extrabold tracking-tight sm:text-6xl">{t.hero.name}</h1>
          <p className="mt-4 text-xl font-semibold text-primary sm:text-2xl">{t.hero.title}</p>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">{t.hero.tagline}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild size="lg" className="group h-12 px-7 shadow-accent">
              <a href="#contact">{t.hero.hire}<ArrowRight className="size-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" /></a>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 px-7"><a href="#work">{t.hero.work}</a></Button>
          </div>
        </Reveal>
        <Reveal delay={150} className="mx-auto w-full max-w-sm">
          <div className="relative aspect-square">
            <div className="absolute inset-0 rotate-6 rounded-[2.5rem] bg-primary/15" />
            <img
              src={portrait.url}
              alt={t.hero.photoAlt}
              className="relative size-full rounded-[2.5rem] border border-border object-cover shadow-soft"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Services() {
  const { t } = usePrefs();
  return (
    <section id="services" className="section">
      <div className="container-site">
        <SectionHead eyebrow={t.services.eyebrow} heading={t.services.heading} />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.services.items.map((s, i) => {
            const Icon = serviceIcons[s.icon as keyof typeof serviceIcons] ?? Sparkles;
            return (
              <Reveal key={s.title} delay={i * 80}>
                <div className="card-lift h-full rounded-2xl border border-border bg-card p-7">
                  <div className="grid size-12 place-items-center rounded-xl bg-primary/10 text-primary"><Icon className="size-6" /></div>
                  <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{s.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Portfolio() {
  const { t } = usePrefs();
  return (
    <section id="work" className="section bg-muted/40">
      <div className="container-site">
        <SectionHead eyebrow={t.portfolio.eyebrow} heading={t.portfolio.heading} />
        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
          {t.portfolio.items.map((p) => (
            <Reveal key={p.title}>
              <article className="card-lift group h-full overflow-hidden rounded-2xl border border-border bg-card">
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="flex h-full flex-col">
                  <div className={cn("project-thumb thumb-0 relative grid aspect-[4/3] place-items-center overflow-hidden")}>
                    <Code2 className="size-14 stroke-[1.25] text-primary/70 transition-transform duration-500 group-hover:scale-110" />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <span className="inline-block self-start rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">{p.category}</span>
                    <h3 className="mt-3 text-lg font-semibold">{p.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                      {p.linkLabel}<ArrowRight className="size-4 rtl:rotate-180" />
                    </span>
                  </div>
                </a>
              </article>
            </Reveal>
          ))}
          <Reveal delay={80}>
            <a
              href={t.portfolio.more.url}
              target="_blank"
              rel="noopener noreferrer"
              className="card-lift group flex h-full min-h-72 flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card p-8 text-center hover:border-primary"
            >
              <span className="grid size-14 place-items-center rounded-2xl bg-primary/10 text-primary">
                <Github className="size-7" />
              </span>
              <h3 className="mt-5 text-xl font-semibold">{t.portfolio.more.title}</h3>
              <p className="mt-3 max-w-sm leading-relaxed text-muted-foreground">{t.portfolio.more.text}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                {t.portfolio.more.action}<ArrowRight className="size-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function About() {
  const { t } = usePrefs();
  return (
    <section id="about" className="section">
      <div className="container-site grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">{t.about.eyebrow}</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{t.about.heading}</h2>
          {t.about.bio.map((b) => <p key={b} className="mt-5 text-lg leading-relaxed text-muted-foreground">{b}</p>)}
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-3">
          {t.about.stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 100} className="h-full">
              <div className="card-lift h-full rounded-2xl border border-border bg-card p-5 text-center sm:p-6">
                <div className="break-words text-lg font-extrabold leading-tight text-primary sm:text-xl">{s.value}</div>
                <div className="mt-2 text-xs text-muted-foreground sm:text-sm">{s.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Skills() {
  const { t } = usePrefs();
  return (
    <section id="skills" className="section bg-muted/40">
      <div className="container-site">
        <SectionHead eyebrow={t.skills.eyebrow} heading={t.skills.heading} />
        <Reveal className="mx-auto flex max-w-3xl flex-wrap justify-center gap-3">
          {t.skills.badges.map((b) => (
            <span key={b} className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium transition-colors hover:border-primary hover:text-primary">{b}</span>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export function Process() {
  const { t } = usePrefs();
  return (
    <section id="process" className="section">
      <div className="container-site">
        <SectionHead eyebrow={t.process.eyebrow} heading={t.process.heading} />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.process.steps.map((step, i) => (
            <Reveal key={step.number} delay={i * 80}>
              <div className="card-lift h-full rounded-2xl border border-border bg-card p-7">
                <div className="grid size-12 place-items-center rounded-xl bg-primary/10 text-lg font-bold text-primary">{step.number}</div>
                <h3 className="mt-5 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{step.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

type Errors = Partial<Record<"name" | "email" | "message", string>>;

export function Contact() {
  const { t } = usePrefs();
  const c = t.contact;
  const [errors, setErrors] = useState<Errors>({});
  const [copied, setCopied] = useState(false);

  const schema = z.object({
    name: z.string().trim().min(1, c.errors.name).max(100, c.errors.tooLong),
    email: z.string().trim().email(c.errors.email).max(255, c.errors.tooLong),
    message: z.string().trim().min(10, c.errors.message).max(1000, c.errors.tooLong),
  });

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const res = schema.safeParse({ name: fd.get("name") ?? "", email: fd.get("email") ?? "", message: fd.get("message") ?? "" });
    if (!res.success) {
      const errs: Errors = {};
      for (const issue of res.error.issues) {
        const k = issue.path[0] as keyof Errors;
        if (!errs[k]) errs[k] = issue.message;
      }
      setErrors(errs);
      return;
    }
    setErrors({});
    window.location.href = buildContactMailto({
      to: contactInfo.email,
      subject: c.emailSubject,
      nameLabel: c.name,
      emailLabel: c.email,
      name: res.data.name,
      email: res.data.email,
      message: res.data.message,
    });
    toast.success(c.successTitle, { description: c.successText });
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactInfo.email);
      setCopied(true);
    } catch {
      toast.error(c.copyError);
    }
  };

  return (
    <section id="contact" className="section bg-muted/40">
      <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.3fr]">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">{c.eyebrow}</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{c.heading}</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{c.text}</p>
          <div className="mt-8">
            <p className="text-sm font-medium text-muted-foreground">{c.emailLabel}</p>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <a href={`mailto:${contactInfo.email}`} className="inline-flex items-center gap-2 text-lg font-semibold hover:text-primary" dir="ltr">
                <Mail className="size-5" /> {contactInfo.email}
              </a>
              <Button type="button" variant="outline" size="sm" onClick={copyEmail} className="h-8 gap-1.5">
                {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
                {copied ? c.copied : c.copy}
              </Button>
            </div>
          </div>
          <div className="mt-8">
            <p className="text-sm font-medium text-muted-foreground">{c.followLabel}</p>
            <div className="mt-3 flex gap-3">
              {contactInfo.socials.map((s) => {
                const Icon = socialIcons[s.name] ?? Globe;
                return (
                  <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.name}
                    className="grid size-11 place-items-center rounded-xl border border-border bg-card transition-all hover:-translate-y-0.5 hover:border-primary hover:text-primary">
                    <Icon className="size-5" />
                  </a>
                );
              })}
            </div>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <form onSubmit={onSubmit} noValidate className="space-y-5 rounded-2xl border border-border bg-card p-6 shadow-soft sm:p-8">
            {(["name", "email"] as const).map((f) => (
              <div key={f} className="space-y-2">
                <Label htmlFor={f}>{c[f]}</Label>
                <Input id={f} name={f} type={f === "email" ? "email" : "text"} placeholder={f === "email" ? c.emailPh : c.namePh}
                  aria-invalid={!!errors[f]} className="h-11" maxLength={f === "email" ? 255 : 100} />
                {errors[f] && <p className="text-sm text-destructive">{errors[f]}</p>}
              </div>
            ))}
            <div className="space-y-2">
              <Label htmlFor="message">{c.message}</Label>
              <Textarea id="message" name="message" rows={5} placeholder={c.messagePh} aria-invalid={!!errors.message} maxLength={1000} />
              {errors.message && <p className="text-sm text-destructive">{errors.message}</p>}
            </div>
            <Button type="submit" size="lg" className="h-12 w-full">{c.send}</Button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  const { t } = usePrefs();
  return (
    <footer className="border-t border-border py-10">
      <div className="container-site flex flex-col items-center justify-between gap-4 text-sm text-muted-foreground sm:flex-row">
        <p>© {new Date().getFullYear()} {t.hero.name}. {t.footer.rights}</p>
        <a href="#top" className="inline-flex items-center gap-1.5 hover:text-foreground"><ArrowUp className="size-4" /> {t.footer.backToTop}</a>
      </div>
    </footer>
  );
}
