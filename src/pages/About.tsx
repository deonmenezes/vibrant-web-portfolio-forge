import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { SEOBreadcrumbs } from "@/components/SEOBreadcrumbs";
import { useAnalyticsEvents } from "@/hooks/use-analytics";
import { BOOK_CALL_URL } from "@/lib/contact";
import { offerings, openSource } from "@/data/offerings";

const principles = [
  {
    title: "The model is the easy part",
    text: "Anyone can sign up for Claude or ChatGPT in a minute. The work is in what goes around it: connecting it to your systems, writing down how your team does the job and deciding what it is allowed to change. That setup is what we build.",
  },
  {
    title: "One job at a time",
    text: "We start with a single job, such as chasing invoices or preparing the weekly report. The new setup runs next to the old way until the numbers say it is better. Then we move to the next job on the list.",
  },
  {
    title: "You own what we build",
    text: "The code and the written guides are handed over to you. MCP is an open standard, so the servers we build are not tied to one AI vendor. If you have engineers, we work in your repositories.",
  },
];

const About = () => {
  const { trackButtonClick } = useAnalyticsEvents();

  return (
    <>
      <SEOBreadcrumbs title="About" />
      <div className="flex min-h-screen flex-col bg-black text-white">
        <Navbar />

        <main className="flex-1">
          {/* Hero */}
          <section className="relative overflow-hidden border-b border-white/10 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:64px_64px]">
            <div className="container pb-20 pt-32 md:pt-40">
              <p className="mb-6 inline-flex w-fit items-center gap-2 border-2 border-white/20 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-white/70">
                <span className="h-2 w-2 bg-vision-gold" aria-hidden="true" />
                About Virelity
              </p>
              <h1 className="max-w-4xl text-5xl font-black uppercase leading-[0.95] tracking-tight sm:text-6xl xl:text-7xl">
                The people who set up <span className="text-vision-gold">your AI</span>
              </h1>
              <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/70 md:text-xl">
                Virelity is an AI transformation and harness company, founded by Deon Menezes and based in San
                Francisco and Mumbai. We set up what goes around an AI model so it can do work inside your business:
                the connections to your tools, the instructions it follows and the checks that keep it safe. Then we
                train your team to run it.
              </p>
            </div>
          </section>

          {/* Principles */}
          <section className="py-24 md:py-32">
            <div className="container">
              <div className="mb-14 max-w-2xl">
                <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-vision-gold">What we believe</p>
                <h2 className="text-4xl font-black uppercase leading-none md:text-6xl">Why a harness</h2>
              </div>
              <ol className="grid gap-10 md:grid-cols-3 md:gap-8">
                {principles.map((principle, i) => (
                  <li key={principle.title} className="border-t-4 border-vision-gold pt-6">
                    <span className="text-sm font-black text-white/40">0{i + 1}</span>
                    <h3 className="mb-3 mt-2 break-words text-2xl font-black uppercase">{principle.title}</h3>
                    <p className="leading-relaxed text-white/65">{principle.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* Who we are */}
          <section className="border-y border-white/10 bg-white/[0.02] py-24 md:py-32">
            <div className="container grid items-start gap-14 lg:grid-cols-[1fr_1.5fr]">
              <figure className="mx-auto w-full max-w-sm border-2 border-white/20 bg-black shadow-[8px_8px_0_0_#F59E0B] lg:mx-0">
                <img
                  src="/deonmenezes.png"
                  alt="Deon Menezes"
                  width="632"
                  height="1007"
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover object-top"
                />
                <figcaption className="border-t-2 border-white/20 px-5 py-3 text-xs font-bold uppercase tracking-[0.2em] text-white/50">
                  Deon Menezes, Founder &amp; CEO
                </figcaption>
              </figure>

              <div className="min-w-0">
                <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-vision-gold">Who we are</p>
                <h2 className="text-4xl font-black uppercase leading-none md:text-6xl">Founder and team</h2>
                <p className="mt-6 text-lg leading-relaxed text-white/65">
                  Virelity was founded by Deon Menezes, who runs it as founder and CEO. The company is based in the San
                  Francisco Bay Area, with a team in Mumbai.
                </p>
                <p className="mt-4 text-lg leading-relaxed text-white/65">
                  Deon publishes his harness work on GitHub, so you can read the code before you talk to us:
                </p>
                <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
                  {openSource.map((project) => (
                    <li key={project.name} className="min-w-0">
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 break-words font-mono font-bold text-white transition-colors hover:text-vision-gold"
                      >
                        {project.name} <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                  <Link
                    to="/deonmenezes"
                    className="inline-flex items-center justify-center gap-2 border-2 border-white/30 px-8 py-4 text-base font-bold uppercase tracking-wider text-white transition-colors hover:border-white"
                  >
                    About the founder
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* Offerings */}
          <section className="py-24 md:py-32">
            <div className="container">
              <div className="mb-14 max-w-2xl">
                <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-vision-gold">What we set up</p>
                <h2 className="text-4xl font-black uppercase leading-none md:text-6xl">Six parts of a harness</h2>
              </div>
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {offerings.map(({ id, icon: Icon, title }) => (
                  <li key={id}>
                    <Link
                      to={`/services#${id}`}
                      className="flex h-full items-center gap-4 border-2 border-white/15 bg-black px-6 py-5 transition-colors hover:border-white"
                    >
                      <Icon className="h-6 w-6 shrink-0 text-vision-gold" aria-hidden="true" />
                      <span className="min-w-0 break-words text-lg font-black uppercase">{title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                to="/services"
                className="mt-12 inline-flex items-center gap-2 font-bold uppercase tracking-wider text-vision-gold hover:underline"
              >
                See what each one includes <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </section>

          {/* Final CTA */}
          <section className="container pb-24 md:pb-32">
            <div className="border-2 border-black bg-vision-gold px-6 py-16 text-center text-black shadow-[10px_10px_0_0_#fff] md:py-20">
              <h2 className="mx-auto max-w-3xl text-4xl font-black uppercase leading-none md:text-6xl">
                Start with one job
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-lg font-medium text-black/75">
                Book a free call. We'll look at how your team works today and name the first job worth handing to AI.
                If there isn't one yet, we'll say so.
              </p>
              <a
                href={BOOK_CALL_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackButtonClick("Book a call", "About CTA")}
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

export default About;
