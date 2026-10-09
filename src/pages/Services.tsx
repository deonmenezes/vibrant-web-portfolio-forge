import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { SEOBreadcrumbs } from "@/components/SEOBreadcrumbs";
import { useAnalyticsEvents } from "@/hooks/use-analytics";
import { BOOK_CALL_URL } from "@/lib/contact";
import { faqs, offerings, steps } from "@/data/offerings";

const Services = () => {
  const { trackButtonClick } = useAnalyticsEvents();
  const location = useLocation();

  // Homepage cards link to /services#mcp and friends; scroll there once rendered.
  useEffect(() => {
    if (!location.hash) return;
    const el = document.getElementById(location.hash.slice(1));
    if (el) requestAnimationFrame(() => el.scrollIntoView({ behavior: "smooth" }));
  }, [location.hash, location.key]);

  const bookCall = (where: string) => () => trackButtonClick("Book a call", where);

  return (
    <>
      <SEOBreadcrumbs title="Services" />
      <div className="flex min-h-screen flex-col bg-black text-white">
        <Navbar />

        <main className="flex-1">
          {/* Hero */}
          <section className="border-b border-white/10 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:64px_64px]">
            <div className="container pb-20 pt-32 md:pb-24 md:pt-40">
              <p className="mb-6 inline-flex w-fit items-center gap-2 border-2 border-white/20 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-white/70">
                <span className="h-2 w-2 bg-vision-gold" aria-hidden="true" />
                Services
              </p>
              <h1 className="max-w-4xl break-words text-5xl font-black uppercase leading-[0.95] tracking-tight sm:text-6xl md:text-7xl">
                Everything your AI needs to <span className="text-vision-gold">do the job</span>
              </h1>
              <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/70 md:text-xl">
                We do one thing: set up the harness around AI so it works inside your business. Six parts, built in
                the order your team needs them.
              </p>
              <ul className="mt-10 flex flex-wrap gap-3">
                {offerings.map(({ id, title }) => (
                  <li key={id}>
                    <Link
                      to={`/services#${id}`}
                      className="inline-block border-2 border-white/20 px-4 py-2 text-sm font-bold uppercase tracking-wider text-white/75 transition-colors hover:border-vision-gold hover:text-vision-gold"
                    >
                      {title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Offerings */}
          <section className="py-8 md:py-12">
            <div className="container divide-y divide-white/10">
              {offerings.map(({ id, icon: Icon, title, text, deliverables }, i) => (
                <article key={id} id={id} className="grid scroll-mt-24 gap-8 py-14 md:grid-cols-[1fr_1fr] md:gap-16 md:py-20">
                  <div>
                    <span className="text-sm font-black text-white/40">0{i + 1}</span>
                    <h2 className="mt-2 flex items-start gap-4 text-3xl font-black uppercase leading-none md:text-5xl">
                      <Icon className="mt-1 h-8 w-8 shrink-0 text-vision-gold md:h-10 md:w-10" aria-hidden="true" />
                      {title}
                    </h2>
                    <p className="mt-6 text-lg leading-relaxed text-white/70">{text}</p>
                  </div>
                  <div className="border-2 border-white/15 bg-white/[0.02] p-8">
                    <h3 className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-white/40">What you get</h3>
                    <ul className="space-y-4">
                      {deliverables.map((item) => (
                        <li key={item} className="flex gap-3 leading-relaxed text-white/80">
                          <Check className="mt-1 h-5 w-5 shrink-0 text-vision-gold" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Process */}
          <section className="border-y border-white/10 bg-white/[0.02] py-24 md:py-32">
            <div className="container">
              <div className="mb-14 max-w-2xl">
                <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-vision-gold">How we work</p>
                <h2 className="text-4xl font-black uppercase leading-none md:text-6xl">One job at a time</h2>
              </div>
              <ol className="grid gap-10 md:grid-cols-3 md:gap-8">
                {steps.map((step, i) => (
                  <li key={step.title} className="border-t-4 border-vision-gold pt-6">
                    <span className="text-sm font-black text-white/40">0{i + 1}</span>
                    <h3 className="mb-3 mt-2 text-3xl font-black uppercase">{step.title}</h3>
                    <p className="leading-relaxed text-white/65">{step.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* FAQ */}
          <section id="faq" className="scroll-mt-20 py-24 md:py-32">
            <div className="container grid gap-12 md:grid-cols-[1fr_1.6fr]">
              <div>
                <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-vision-gold">Questions</p>
                <h2 className="text-4xl font-black uppercase leading-none md:text-6xl">Before you call</h2>
              </div>
              <dl className="divide-y divide-white/10 border-y border-white/10">
                {faqs.map(({ q, a }) => (
                  <div key={q} className="py-8">
                    <dt className="mb-3 text-xl font-black">{q}</dt>
                    <dd className="leading-relaxed text-white/65">{a}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          {/* Final CTA */}
          <section className="container pb-24 md:pb-32">
            <div className="border-2 border-black bg-vision-gold px-6 py-16 text-center text-black shadow-[10px_10px_0_0_#fff] md:py-20">
              <h2 className="mx-auto max-w-3xl text-4xl font-black uppercase leading-none md:text-6xl">
                Not sure where to start?
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-lg font-medium text-black/75">
                A good first step is one MCP server and one skill. Book a free call and we'll tell you which ones.
              </p>
              <a
                href={BOOK_CALL_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={bookCall("Services CTA")}
                className="mt-10 inline-flex items-center gap-2 border-2 border-black bg-black px-8 py-4 font-black uppercase tracking-wider text-white transition-transform hover:-translate-y-0.5"
              >
                Book a free call <ArrowRight className="h-5 w-5" />
              </a>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Services;
