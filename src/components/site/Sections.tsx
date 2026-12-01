import { useState, type FormEvent } from "react";
import { z } from "zod";
import { toast } from "sonner";
import {
  ArrowRight, ArrowUp, Code2, Github, Globe, Languages, Linkedin, Mail, Menu, MessageSquare,
  Moon, Palette, Quote, Sparkles, Sun, User, X, Dribbble, Twitter, Layers, ShoppingBag, PenTool, LayoutGrid,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { contactInfo } from "@/content/site";
import { usePrefs } from "./prefs";
import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";

const serviceIcons = { palette: Palette, code: Code2, sparkles: Sparkles, message: MessageSquare } as const;
const projectIcons = [PenTool, LayoutGrid, Layers, Sparkles, ShoppingBag, Globe];
const socialIcons: Record<string, typeof Github> = { GitHub: Github, LinkedIn: Linkedin, Dribbble, X: Twitter };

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
    ["skills", t.nav.skills], ["testimonials", t.nav.testimonials], ["contact", t.nav.contact],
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
            <div className="relative grid size-full place-items-center rounded-[2.5rem] border border-border bg-gradient-to-br from-muted to-card shadow-soft">
              <div className="flex flex-col items-center gap-3 text-muted-foreground">
                <User className="size-24 stroke-1" />
                <span className="text-sm">{t.hero.photoAlt}</span>
              </div>
            </div>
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
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.portfolio.items.map((p, i) => {
            const Icon = projectIcons[i % projectIcons.length] ?? Globe;
            return (
              <Reveal key={p.title} delay={(i % 3) * 80}>
                <article className="card-lift group h-full overflow-hidden rounded-2xl border border-border bg-card">
                  <div className={cn("project-thumb relative grid aspect-[4/3] place-items-center overflow-hidden", `thumb-${i % 6}`)}>
                    <Icon className="size-14 stroke-[1.25] text-primary/70 transition-transform duration-500 group-hover:scale-110" />
                  </div>
                  <div className="p-6">
                    <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">{p.category}</span>
                    <h3 className="mt-3 text-lg font-semibold">{p.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
                  </div>
                </article>
              </Reveal>
            );
          })}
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
        <div className="grid grid-cols-3 gap-4">
          {t.about.stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 100}>
              <div className="card-lift rounded-2xl border border-border bg-card p-5 text-center sm:p-7">
                <div className="text-3xl font-extrabold text-primary sm:text-4xl">{s.value}</div>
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
        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal className="space-y-6">
            {t.skills.bars.map((s) => (
              <div key={s.name}>
                <div className="mb-2 flex justify-between text-sm font-medium"><span>{s.name}</span><span className="text-muted-foreground" dir="ltr">{s.level}%</span></div>
                <div className="h-2 overflow-hidden rounded-full bg-border">
                  <div className="skill-bar h-full rounded-full bg-primary" style={{ width: `${s.level}%` }} />
                </div>
              </div>
            ))}
          </Reveal>
          <Reveal delay={120} className="flex flex-wrap content-start gap-3">
            {t.skills.badges.map((b) => (
              <span key={b} className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium transition-colors hover:border-primary hover:text-primary">{b}</span>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  const { t } = usePrefs();
  return (
    <section id="testimonials" className="section">
      <div className="container-site">
        <SectionHead eyebrow={t.testimonials.eyebrow} heading={t.testimonials.heading} />
        <div className="grid gap-6 md:grid-cols-3">
          {t.testimonials.items.map((q, i) => (
            <Reveal key={q.name} delay={i * 100}>
              <figure className="card-lift flex h-full flex-col rounded-2xl border border-border bg-card p-7">
                <Quote className="size-8 text-primary/40 rtl:-scale-x-100" />
                <blockquote className="mt-4 flex-1 leading-relaxed">{q.quote}</blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary/10 font-semibold text-primary">{q.name.charAt(0)}</span>
                  <span className="min-w-0"><span className="block font-semibold">{q.name}</span><span className="block text-sm text-muted-foreground">{q.role}</span></span>
                </figcaption>
              </figure>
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
  const [sending, setSending] = useState(false);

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
    setSending(true);
    // Demo only: replace with a real email service later.
    setTimeout(() => {
      setSending(false);
      form.reset();
      toast.success(c.successTitle, { description: c.successText });
    }, 700);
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
            <a href={`mailto:${contactInfo.email}`} className="mt-1 inline-flex items-center gap-2 text-lg font-semibold hover:text-primary" dir="ltr">
              <Mail className="size-5" /> {contactInfo.email}
            </a>
          </div>
          <div className="mt-8">
            <p className="text-sm font-medium text-muted-foreground">{c.followLabel}</p>
            <div className="mt-3 flex gap-3">
              {contactInfo.socials.map((s) => {
                const Icon = socialIcons[s.name] ?? Globe;
                return (
                  <a key={s.name} href={s.url} target="_blank" rel="noreferrer" aria-label={s.name}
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
            <Button type="submit" size="lg" className="h-12 w-full" disabled={sending}>{sending ? c.sending : c.send}</Button>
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
