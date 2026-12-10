import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { offerings } from "@/data/offerings";

/**
 * The harness as a stack of plates: the model at the bottom, each offering a
 * layer on top. Scrolling the section pulls the stack apart, dragging turns it,
 * hovering an offering lifts its plate. Plain CSS 3D, so it works in every browser.
 */

type Layer = { id: string; title: string; text?: string; lines: string[] };

// What each plate shows. Kept to what the offerings themselves say.
const plateLines: Record<string, string[]> = {
  mcp: ["CRM", "Database", "Gmail", "Tickets"],
  skills: ["qualify-lead.md", "weekly-report.md", "contract-review.md"],
  agents: ["plan", "use tools", "check", "report"],
  "coding-agents": ["CLAUDE.md", "subagents", "hooks", "review loop"],
  guardrails: ["read: allowed", "write: allowed", "send: needs approval"],
  training: ["live session", "written guide", "tune-up"],
};

const layers: Layer[] = [
  { id: "model", title: "The AI model", lines: ["Claude", "GPT", "Gemini"] },
  ...offerings.map(({ id, title, text }) => ({ id, title, text, lines: plateLines[id] ?? [] })),
];

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

export function HarnessExplodedView() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0); // 0 = stacked, 1 = apart
  const [forced, setForced] = useState<null | 0 | 1>(null);
  const [active, setActive] = useState<string | null>(null);
  const [turn, setTurn] = useState({ x: 56, z: -38 });
  const [narrow, setNarrow] = useState(false);
  const drag = useRef<{ x: number; y: number; tx: number; tz: number } | null>(null);
  const target = useRef(0);
  const shown = useRef(0);
  const forcedRef = useRef<null | 0 | 1>(null);
  forcedRef.current = forced;

  // Scroll position -> how far apart the plates are.
  useEffect(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (r.bottom < 0 || r.top > vh) setForced(null); // let scroll take over again once it is off screen
      target.current = calm ? 1 : clamp((vh * 0.85 - r.top) / (vh * 0.55), 0, 1);
    };
    const onResize = () => setNarrow(window.innerWidth < 640);
    onScroll();
    onResize();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    let raf = 0;
    const tick = () => {
      const goal = forcedRef.current ?? target.current;
      const next = shown.current + (goal - shown.current) * 0.12;
      if (Math.abs(next - shown.current) > 0.0005) {
        shown.current = next;
        setP(next);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(raf);
    };
  }, []);

  const apart = (forced ?? (p > 0.5 ? 1 : 0)) === 1;
  const gap = narrow ? 54 : 84;
  const ease = p * p * (3 - 2 * p);

  const onPointerDown = (e: React.PointerEvent) => {
    drag.current = { x: e.clientX, y: e.clientY, tx: turn.x, tz: turn.z };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    setTurn({
      x: clamp(d.tx - (e.clientY - d.y) * 0.25, 20, 75),
      z: d.tz + (e.clientX - d.x) * 0.35,
    });
  };
  const onPointerUp = () => {
    drag.current = null;
  };

  return (
    <div ref={sectionRef} className="grid items-center gap-12 lg:grid-cols-[1.15fr_1fr]">
      {/* The stack */}
      <div className="relative">
        <div
          className="relative h-[440px] cursor-grab touch-pan-y select-none active:cursor-grabbing sm:h-[600px]"
          style={{ perspective: "1800px" }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          aria-hidden="true"
        >
          <div
            className="absolute left-1/2 top-1/2"
            style={{
              transformStyle: "preserve-3d",
              transform: `translate(-50%, -50%) translateY(${(narrow ? 110 : 170) * ease}px) rotateX(${turn.x}deg) rotateZ(${turn.z}deg)`,
            }}
          >
            {layers.map((layer, i) => {
              const isActive = active === layer.id;
              const z = i * (6 + (gap - 6) * ease) + (isActive ? 26 * Math.max(ease, 0.4) : 0);
              const isModel = layer.id === "model";
              return (
                <div
                  key={layer.id}
                  onPointerEnter={() => setActive(layer.id)}
                  onPointerLeave={() => setActive(null)}
                  className={`absolute left-0 top-0 flex h-[170px] w-[250px] -translate-x-1/2 -translate-y-1/2 flex-col-reverse justify-between border-2 p-4 transition-[border-color,background-color,box-shadow] duration-200 sm:h-[220px] sm:w-[340px] sm:p-5 ${
                    isModel
                      ? "border-vision-gold bg-vision-gold text-black"
                      : isActive
                        ? "border-vision-gold bg-[#141008] text-white shadow-[0_0_40px_-8px_rgba(245,158,11,0.6)]"
                        : "border-white/25 bg-[#0b0b0b] text-white"
                  }`}
                  style={{ transform: `translate(-50%, -50%) translateZ(${z}px)`, backfaceVisibility: "hidden" }}
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-base font-black uppercase leading-none sm:text-xl">{layer.title}</span>
                    <span className={`text-xs font-bold ${isModel ? "text-black/60" : "text-white/40"}`}>
                      0{i}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {layer.lines.map((line) => (
                      <span
                        key={line}
                        className={`border px-2 py-1 font-mono text-[10px] sm:text-xs ${
                          isModel
                            ? "border-black/30 text-black/80"
                            : isActive
                              ? "border-vision-gold/60 text-vision-gold"
                              : "border-white/15 text-white/60"
                        }`}
                      >
                        {line}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-2 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => setForced(apart ? 0 : 1)}
            className="border-2 border-white bg-white px-5 py-2.5 text-sm font-black uppercase text-black transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_0_#F59E0B]"
          >
            {apart ? "Put it back together" : "Take it apart"}
          </button>
          <span className="text-sm text-white/45">Drag to turn. Scroll to pull apart.</span>
        </div>
      </div>

      {/* The offerings, one per plate */}
      <ol className="divide-y divide-white/10 border-y border-white/10">
        {layers.slice(1).map((layer, i) => (
          <li key={layer.id}>
            <Link
              to={`/services#${layer.id}`}
              onPointerEnter={() => setActive(layer.id)}
              onPointerLeave={() => setActive(null)}
              onFocus={() => setActive(layer.id)}
              onBlur={() => setActive(null)}
              className={`group grid grid-cols-[2.25rem_1fr_auto] items-start gap-3 py-5 transition-colors ${
                active === layer.id ? "text-white" : "text-white/80"
              }`}
            >
              <span
                className={`pt-1 text-sm font-black ${active === layer.id ? "text-vision-gold" : "text-white/35"}`}
              >
                0{i + 1}
              </span>
              <span>
                <span className="block text-xl font-black uppercase leading-tight">{layer.title}</span>
                <span className="mt-1.5 block leading-relaxed text-white/60">{layer.text}</span>
              </span>
              <ArrowUpRight
                className={`mt-1 h-5 w-5 transition-colors ${active === layer.id ? "text-vision-gold" : "text-white/25"}`}
                aria-hidden="true"
              />
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
