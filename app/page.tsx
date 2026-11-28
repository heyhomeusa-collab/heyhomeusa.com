import type { Metadata } from "next";
import { Building2, ChartNoAxesCombined, Globe2, GraduationCap, Mail, MapPin, Monitor, Smartphone } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { contactEmail } from "@/components/site-content";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const divisions = [
  {
    id: "mobile-applications", icon: Smartphone, title: "Mobile & Consumer Applications",
    status: "Active", tone: "bg-emerald-50 text-emerald-800",
    description: "Full-cycle iOS and Android development across cognitive gaming, student utilities, and consumer apps, including Brain8.",
    topics: ["iOS & Android", { label: "Brain8", href: "https://b8.heyhomeusa.com/" }],
  },
  {
    id: "education-division", icon: Globe2, title: "Global Partnerships Alliance & Academy",
    status: "Active Initiative", tone: "bg-blue-50 text-blue-800",
    description: "International education consulting and digital student onboarding in alliance with the English Language Institute at Seminole State College.",
    topics: [{ label: "Enrollment Website", href: "https://www.globalpalliance.com/" }, "Student Support Mobile App"],
  },
  {
    id: "quantitative-tech", icon: ChartNoAxesCombined, title: "Quantitative Finance & Algorithmic Systems",
    status: "R&D", tone: "bg-violet-50 text-violet-800",
    description: "Proprietary software for statistical market forecasting, volatility modeling, walk-forward backtesting, and automated execution systems.",
    topics: ["Market Modeling", "Backtesting"],
  },
  {
    id: "hospitality", icon: Building2, title: "Short-Term Property Management",
    status: "Coming Soon", tone: "bg-amber-50 text-amber-900",
    description: "Smart hospitality management for short-term rentals, with automated guest operations and dynamic pricing.",
    topics: ["Guest Operations", "Dynamic Pricing"],
  },
];

const roadmap = [
  { icon: Monitor, title: "Enrollment Web Portal", description: "A web portal to explore the English language pathway, find application guidance, and prepare for enrollment." },
  { icon: Smartphone, title: "Student Support App", description: "A mobile companion to help students stay organized during onboarding and find resources as they settle into their program." },
];

export default function Home() {
  return (
    <>
      <section className="hero isolate overflow-hidden bg-ink text-white" aria-labelledby="hero-title">
        <div className="shell hero-layout relative grid items-center lg:grid-cols-[1.12fr_1fr]">
          <div className="relative z-10 pb-5 pt-14 sm:pt-20 lg:py-[76px]">
            <p className="eyebrow mb-6 flex items-center gap-3 text-blue-300 before:h-px before:w-6 before:bg-blue-400">Florida Technology &amp; Ventures Studio</p>
            <h1 id="hero-title" className="max-w-[710px] text-balance text-[clamp(2.25rem,4.55vw,4rem)] font-extrabold leading-[1.075] tracking-[-0.057em]">
              Engineering Digital Products, Global Education Bridges, and <span className="text-blue-400 sm:whitespace-nowrap">Automated Systems.</span>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
              HeyHome LLC is a Florida-based studio building consumer software, international education tools, quantitative systems, and hospitality technology.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#ventures" className="button button-primary">Explore Our Divisions</a>
              <a href="#contact" className="button button-outline">Partner With Us</a>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true" />
        </div>
      </section>

      <section id="ventures" className="section bg-surface" aria-labelledby="divisions-title">
        <div className="shell">
          <div className="mb-9 max-w-2xl">
            <p className="eyebrow text-cobalt">Our Ventures</p>
            <h2 id="divisions-title" className="section-title">Four Core Divisions</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {divisions.map(({ id, icon: Icon, title, status, tone, description, topics }) => (
              <article id={id} key={id} className="card flex flex-col p-6 sm:p-7">
                <div className="mb-5 flex items-start justify-between gap-3">
                  <span className="icon-tile"><Icon aria-hidden="true" size={23} /></span>
                  <span className={`status ${tone}`}><span aria-hidden="true" className="size-1.5 rounded-full bg-current" />{status}</span>
                </div>
                <h3 className="text-xl font-extrabold tracking-tight sm:text-[1.4rem]">{title}</h3>
                <p className="mb-5 mt-2 max-w-lg leading-7 text-slate-600">{description}</p>
                <ul aria-label={`${title} areas of work`} className="mt-auto flex flex-wrap gap-2">
                  {topics.map((topic) => {
                    const pillClass = "rounded-md border border-slate-200 bg-surface px-2.5 py-1 text-xs font-semibold text-slate-600";

                    if (typeof topic === "string") {
                      return <li key={topic} className={pillClass}>{topic}</li>;
                    }

                    return (
                      <li key={topic.label}>
                        <a href={topic.href} className={`${pillClass} block underline underline-offset-2 hover:border-blue-200 hover:text-cobalt`}>
                          {topic.label}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="global-partnerships" className="section border-y border-blue-100 bg-[#edf3ff]" aria-labelledby="spotlight-title">
        <div className="shell grid items-center gap-9 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div className="max-w-xl">
            <span className="icon-tile mb-5 bg-white"><GraduationCap aria-hidden="true" size={24} /></span>
            <p className="eyebrow text-cobalt">Global Education Spotlight</p>
            <h2 id="spotlight-title" className="section-title">Global Partnerships Alliance &amp; Academy</h2>
            <p className="mt-5 leading-7 text-slate-700">In alliance with the <a href="https://www.seminolestate.edu/eli" className="font-bold text-ink underline decoration-blue-300 underline-offset-4 hover:decoration-cobalt">English Language Institute at Seminole State College</a>, we’re building practical tools to help international students navigate the path from initial inquiry and enrollment through arrival and onboarding.</p>
          </div>
          <div className="grid gap-4" aria-label="Education product roadmap">
            {roadmap.map(({ icon: Icon, title, description }) => (
              <article key={title} className="card flex flex-col gap-4 p-5 sm:flex-row sm:gap-5 sm:p-6">
                <span className="icon-tile"><Icon aria-hidden="true" size={21} /></span>
                <div>
                  <p className="mb-1 text-xs font-extrabold uppercase tracking-[0.12em] text-cobalt">In Development</p>
                  <h3 className="text-xl font-extrabold tracking-tight">{title}</h3>
                  <p className="mt-2 leading-7 text-slate-600">{description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="section bg-surface" aria-labelledby="contact-title">
        <div className="shell">
          <div className="mb-8 max-w-xl">
            <p className="eyebrow text-cobalt">Contact</p>
            <h2 id="contact-title" className="section-title">Get in touch</h2>
            <p className="mt-3 leading-7 text-slate-600">Reach out about partnerships, product inquiries, or working with one of our divisions.</p>
          </div>
          <div className="grid items-start gap-6 lg:grid-cols-[1.55fr_1fr]">
            <ContactForm />
            <aside aria-labelledby="corporate-title" className="corporate-card overflow-hidden rounded-2xl bg-ink p-7 text-white sm:p-8">
              <h3 id="corporate-title" className="text-xl font-extrabold tracking-tight">Corporate Details</h3>
              <dl className="mt-5 divide-y divide-white/10">
                <div className="corporate-row"><Building2 aria-hidden="true" /><div><dt>Legal entity</dt><dd>HeyHome LLC</dd></div></div>
                <div className="corporate-row"><MapPin aria-hidden="true" /><div><dt>Jurisdiction</dt><dd>State of Florida, USA</dd></div></div>
                <div className="corporate-row"><Mail aria-hidden="true" /><div><dt>Official email</dt><dd><a href={`mailto:${contactEmail}`} className="text-blue-300 hover:underline">{contactEmail}</a></dd></div></div>
              </dl>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
