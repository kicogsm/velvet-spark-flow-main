import { createFileRoute } from "@tanstack/react-router";
import {
  Wrench, ArrowUpRight, Star, Smartphone, Laptop, Tablet, Watch,
  Gamepad2, Headphones, MessageCircle, Search, Settings, PackageCheck,
  ShieldCheck, BatteryFull, Clock, Lock, Award, BadgeCheck, Mail, MapPin,
  Phone, ChevronDown,
} from "lucide-react";
import { useState } from "react";
import heroImg from "@/assets/hero-tech.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "KICOGSM — Riparime profesionale teknologjike" },
      { name: "description", content: "Riparime smartphone, laptop, tablet dhe konsola me garanci 90 ditë. Diagnostikim falas, pjesë origjinale, shërbim 24h." },
    ],
  }),
  component: Home,
});

const WA_IT = "https://wa.me/393661407150";
const WA_AL = "https://wa.me/355692804419";

const brands = ["APPLE","SAMSUNG","HUAWEI","XIAOMI","DELL","HP","LENOVO","ASUS","SONY","MICROSOFT"];

const services = [
  { icon: Smartphone, title: "Smartphone", desc: "Riparim ekrani, baterie, kamera dhe komponentësh" },
  { icon: Laptop, title: "Laptop & PC", desc: "Diagnostikim, upgrade RAM/SSD dhe pastrim sistemi" },
  { icon: Tablet, title: "Tablet", desc: "Zëvendësim ekrani dhe riparim hardware" },
  { icon: Watch, title: "Smart Watch", desc: "Bateri, ekran dhe konfigurim softueri" },
  { icon: Gamepad2, title: "Konsola Lojrash", desc: "PlayStation, Xbox, Nintendo Switch" },
  { icon: Headphones, title: "Audio & Aksesorë", desc: "Kufje, altoparlantë dhe aksesorë" },
];

const steps = [
  { n: "01", icon: MessageCircle, title: "Kontaktoni", desc: "Na shkruani ose telefononi për të përshkruar problemin." },
  { n: "02", icon: Search, title: "Diagnostikim", desc: "Sjellni pajisjen ose ne e marrim — diagnostikim falas." },
  { n: "03", icon: Settings, title: "Riparim", desc: "Teknikët tanë e riparojnë me pjesë origjinale." },
  { n: "04", icon: PackageCheck, title: "Dorëzim", desc: "Pajisja juaj kthehet si e re, me garanci 90 ditë." },
];

const benefits = [
  { icon: ShieldCheck, title: "Diagnostikim Falas", desc: "Asnjë pagesë nëse nuk ka riparim." },
  { icon: BatteryFull, title: "Bateri Origjinale", desc: "Vetëm pjesë të çertifikuara." },
  { icon: Clock, title: "Shërbim 24h", desc: "Shumica e riparimeve brenda ditës." },
  { icon: Award, title: "Garanci 90 Ditë", desc: "Mbulim i plotë pas riparimit." },
  { icon: Lock, title: "Të Dhëna të Sigurta", desc: "Privatësia juaj është prioritet." },
  { icon: BadgeCheck, title: "Teknikë të Çertifikuar", desc: "Ekip me eksperiencë 15+ vjeçare." },
];

const testimonials = [
  { q: "Më rregulluan iPhone-in në 2 orë. Shërbim profesional dhe çmim i drejtë!", n: "Ardit M.", r: "Klient" },
  { q: "Laptopi nuk më ndizej fare. KICOGSM e ringjalli dhe tani punon perfekt.", n: "Elsa K.", r: "Studente" },
  { q: "Besueshmëri maksimale. Të vetmit që u besoj pajisjet e zyrës.", n: "Genti B.", r: "Biznesmen" },
  { q: "Ekrani i MacBook u zëvendësua origjinal. Shumë të kujdesshëm me detajet.", n: "Marsida P.", r: "Designere" },
];

const faqs = [
  { q: "Sa kohë zgjat një riparim?", a: "Shumica e riparimeve përfundojnë brenda 24 orëve. Disa raste komplekse mund të zgjasin 2–3 ditë." },
  { q: "A ofroni garanci?", a: "Po, çdo riparim mbulohet me garanci 90 ditë në pjesën dhe punën." },
  { q: "A janë pjesët origjinale?", a: "Përdorim vetëm pjesë origjinale ose të çertifikuara nga prodhuesi." },
  { q: "Sa kushton diagnostikimi?", a: "Diagnostikimi është gjithmonë falas. Paguani vetëm nëse vendosni të riparoni." },
  { q: "A ruhen të dhënat e mia?", a: "Privatësia është prioriteti ynë. Nuk aksesojmë të dhëna personale pa lejen tuaj." },
];

function Nav() {
  const links = [
    { label: "Home", href: "#home" },
    { label: "Shërbimet", href: "#services" },
    { label: "Procesi", href: "#process" },
    { label: "Rreth Nesh", href: "#about" },
    { label: "FAQ", href: "#faq" },
    { label: "Kontakt", href: "#contact" },
  ];
  return (
    <header className="sticky top-4 z-50 mx-auto mt-4 w-[min(1200px,calc(100%-2rem))]">
      <nav className="flex items-center justify-between rounded-full border border-border bg-card/80 px-4 py-2 backdrop-blur-xl card-shadow">
        <a href="#home" className="flex items-center gap-2 pl-2">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-primary text-primary-foreground glow-shadow">
            <Wrench className="h-4 w-4" />
          </span>
          <span className="text-lg font-bold tracking-tight">KICO<span className="text-primary">GSM</span></span>
        </a>
        <div className="hidden items-center gap-7 text-sm text-muted-foreground md:flex">
          {links.map(l => (
            <a key={l.href} href={l.href} className="transition-colors hover:text-foreground">{l.label}</a>
          ))}
        </div>
        <a href={WA_IT} target="_blank" rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:opacity-90 glow-shadow">
          Rezervo <ArrowUpRight className="h-4 w-4" />
        </a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative mx-auto mt-12 max-w-7xl px-6 pb-20 pt-10 lg:pt-20">
      <img src={heroImg} alt="" className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover opacity-25 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" width={1600} height={1200} />
      <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
            Servis i çertifikuar profesional
          </div>
          <h1 className="mt-6 text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Riparime <span className="text-gradient">profesionale</span> për gjithçka teknologjike
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            Nga ekrani i thyer i telefonit deri te logjika e laptopit — KICOGSM e kthen pajisjen tënde në jetë me shpejtësi, kujdes dhe garanci.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={WA_IT} target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground transition hover:opacity-90 glow-shadow">
              Rezervo një riparim <ArrowUpRight className="h-4 w-4" />
            </a>
            <a href="#services"
              className="inline-flex items-center rounded-full border border-border bg-card/60 px-6 py-3 font-semibold backdrop-blur transition hover:bg-card">
              Shiko shërbimet
            </a>
          </div>
          <div className="mt-10 flex items-center gap-4">
            <div className="flex -space-x-3">
              {[0,1,2,3].map(i => (
                <div key={i} className="h-10 w-10 rounded-full border-2 border-background bg-gradient-to-br from-primary to-primary-glow" />
              ))}
            </div>
            <div>
              <div className="flex gap-0.5 text-primary">
                {[0,1,2,3,4].map(i => <Star key={i} className="h-4 w-4 fill-current" />)}
              </div>
              <p className="text-sm text-muted-foreground">1264+ klientë të kënaqur</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-3xl border border-border bg-card/70 p-6 backdrop-blur card-shadow">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-full bg-primary text-primary-foreground glow-shadow">
                  <Wrench className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground">Themelues</p>
                  <p className="text-lg font-bold">KICOGSM</p>
                </div>
              </div>
              <div className="grid h-9 w-9 place-items-center rounded-full bg-primary text-primary-foreground">
                <ArrowUpRight className="h-4 w-4" />
              </div>
            </div>
            <p className="mt-5 italic text-muted-foreground">"Çdo pajisje meriton një shans të dytë. Ne jemi këtu për ta dhënë."</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-3xl border border-border bg-card/70 p-6 card-shadow">
              <p className="text-4xl font-extrabold text-primary">99%</p>
              <p className="mt-1 text-sm text-muted-foreground">Shërbim i besueshëm</p>
            </div>
            <div className="rounded-3xl border border-border bg-card/70 p-6 card-shadow">
              <p className="text-4xl font-extrabold text-primary">12K+</p>
              <p className="mt-1 text-sm text-muted-foreground">Riparime të kryera</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Brands() {
  const loop = [...brands, ...brands];
  return (
    <section className="border-y border-border bg-card/30 py-10">
      <p className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
        Riparojmë të gjitha markat
      </p>
      <div className="overflow-hidden">
        <div className="flex w-max animate-marquee gap-16 px-8">
          {loop.map((b, i) => (
            <span key={i} className="text-2xl font-black tracking-widest text-muted-foreground/40 sm:text-3xl">{b}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

function SectionHeader({ tag, title, sub }: { tag: string; title: string; sub?: string }) {
  return (
    <div className="mx-auto mb-14 max-w-2xl text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">{tag}</p>
      <h2 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">{title}</h2>
      {sub && <p className="mt-4 text-muted-foreground">{sub}</p>}
    </div>
  );
}

function Services() {
  return (
    <section id="services" className="mx-auto max-w-7xl px-6 py-24">
      <SectionHeader tag="Shërbimet tona" title="Çdo gjë që mund të prishet — ne e rregullojmë"
        sub="Ekipi ynë i specialistëve me eksperiencë mbulon një gamë të gjerë pajisjesh me garanci 90-ditore." />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map(s => (
          <div key={s.title}
            className="group relative overflow-hidden rounded-3xl border border-border bg-card/60 p-7 transition hover:border-primary/40 hover:bg-card card-shadow">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary/10 blur-3xl transition group-hover:bg-primary/20" />
            <div className="relative">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-primary/15 text-primary">
                <s.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-xl font-bold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="process" className="mx-auto max-w-7xl px-6 py-24">
      <SectionHeader tag="Si funksionon" title="Procesi ynë në 4 hapa"
        sub="Një rrugëtim transparent dhe i shpejtë, nga kontakti i parë deri tek dorëzimi i pajisjes." />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map(s => (
          <div key={s.n} className="relative rounded-3xl border border-border bg-card/60 p-7 card-shadow">
            <span className="text-5xl font-black text-primary/20">{s.n}</span>
            <div className="mt-2 grid h-11 w-11 place-items-center rounded-2xl bg-primary text-primary-foreground glow-shadow">
              <s.icon className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-lg font-bold">{s.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Benefits() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <SectionHeader tag="Pse KICOGSM" title="Përfitimet që na bëjnë ndryshe" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {benefits.map(b => (
          <div key={b.title} className="flex gap-4 rounded-3xl border border-border bg-card/60 p-6 card-shadow">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-primary/15 text-primary">
              <b.icon className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold">{b.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{b.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function About() {
  const stats = [
    { v: "12K+", l: "Pajisje të riparuara" },
    { v: "99%", l: "Klientë të kënaqur" },
    { v: "24h", l: "Shërbim ekspres" },
    { v: "15+", l: "Vite eksperiencë" },
  ];
  const features = [
    { t: "Garanci 90 ditë", d: "Në të gjitha riparimet tona" },
    { t: "Shërbim ekspres", d: "Shumica e riparimeve brenda 24 orëve" },
    { t: "Pjesë origjinale", d: "Cilësi e garantuar nga prodhuesi" },
  ];
  return (
    <section id="about" className="mx-auto max-w-7xl px-6 py-24">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">Rreth KICOGSM</p>
          <h2 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
            15 vite eksperiencë në riparime <span className="text-gradient">elektronike</span>
          </h2>
          <p className="mt-5 text-muted-foreground">
            Nisëm si një workshop i vogël dhe sot jemi pika e parë e referimit për mijëra klientë.
            Përdorim vetëm pjesë origjinale dhe instrumente profesionale për të garantuar cilësi maksimale në çdo riparim.
          </p>
          <p className="mt-4 text-muted-foreground">
            Misioni ynë është i thjeshtë: të ofrojmë shërbim të shpejtë, transparent dhe me çmime të arsyeshme — sepse teknologjia juaj duhet të punojë për ju, jo kundër jush.
          </p>
          <div className="mt-8 space-y-3">
            {features.map(f => (
              <div key={f.t} className="flex gap-3">
                <BadgeCheck className="h-6 w-6 shrink-0 text-primary" />
                <div>
                  <p className="font-semibold">{f.t}</p>
                  <p className="text-sm text-muted-foreground">{f.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {stats.map(s => (
            <div key={s.l} className="rounded-3xl border border-border bg-card/70 p-7 card-shadow">
              <p className="text-5xl font-extrabold text-primary">{s.v}</p>
              <p className="mt-2 text-sm text-muted-foreground">{s.l}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <SectionHeader tag="Vlerësime" title="Çfarë thonë klientët tanë" />
      <div className="grid gap-5 sm:grid-cols-2">
        {testimonials.map(t => (
          <div key={t.n} className="rounded-3xl border border-border bg-card/60 p-7 card-shadow">
            <div className="flex gap-0.5 text-primary">
              {[0,1,2,3,4].map(i => <Star key={i} className="h-4 w-4 fill-current" />)}
            </div>
            <p className="mt-4 text-lg leading-relaxed">"{t.q}"</p>
            <div className="mt-5 flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-primary-glow" />
              <div>
                <p className="font-semibold">{t.n}</p>
                <p className="text-sm text-muted-foreground">{t.r}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="mx-auto max-w-3xl px-6 py-24">
      <SectionHeader tag="FAQ" title="Pyetje të shpeshta" />
      <div className="space-y-3">
        {faqs.map((f, i) => (
          <button key={i} onClick={() => setOpen(open === i ? null : i)}
            className="block w-full rounded-2xl border border-border bg-card/60 p-6 text-left transition hover:border-primary/40">
            <div className="flex items-center justify-between gap-4">
              <span className="text-lg font-semibold">{f.q}</span>
              <ChevronDown className={`h-5 w-5 shrink-0 text-primary transition ${open === i ? "rotate-180" : ""}`} />
            </div>
            {open === i && <p className="mt-4 text-muted-foreground">{f.a}</p>}
          </button>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-7xl px-6 py-24">
      <div className="relative overflow-hidden rounded-[2.5rem] border border-border bg-card/70 p-10 text-center card-shadow lg:p-20">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,oklch(0.65_0.24_25/0.18),transparent_70%)]" />
        <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
          Gati për ta <span className="text-gradient">rregulluar</span>?
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-muted-foreground">
          Na kontakto për një ofertë falas. Përgjigjemi brenda 30 minutave gjatë orarit të punës.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={WA_IT} target="_blank" rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground glow-shadow transition hover:opacity-90">
            <Phone className="h-4 w-4" /> +39 366 140 7150 (WhatsApp IT)
          </a>
          <a href={WA_AL} target="_blank" rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-6 py-3 font-semibold transition hover:bg-card">
            <Phone className="h-4 w-4" /> +355 69 280 4419 (WhatsApp AL)
          </a>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-2"><Mail className="h-4 w-4 text-primary" /> kicogsm@gmail.com</span>
          <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> Shqipëri / Online Support</span>
          <span className="inline-flex items-center gap-2"><Clock className="h-4 w-4 text-primary" /> Hapur 24/7</span>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-primary text-primary-foreground">
            <Wrench className="h-3.5 w-3.5" />
          </span>
          <span className="font-bold text-foreground">KICO<span className="text-primary">GSM</span></span>
        </div>
        <p>© {new Date().getFullYear()} KICOGSM. Të gjitha të drejtat e rezervuara.</p>
      </div>
    </footer>
  );
}

function Home() {
  return (
    <div className="min-h-screen">
      <Nav />
      <Hero />
      <Brands />
      <Services />
      <Process />
      <Benefits />
      <About />
      <Testimonials />
      <Faq />
      <Contact />
      <Footer />
    </div>
  );
}
