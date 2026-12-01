import { useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { AppProvider, useApp } from "./context";
import { PHONE_DISPLAY, wa, works } from "./i18n";
import type { Cat, WorkId } from "./i18n";
import OrderSheet from "./OrderSheet";
import { GlassButton, GlassCard, GlassDialog, GlassMenu, GlassSwitch, Reveal, Segmented, specular } from "./ui/glass";
import {
  CheckIcon,
  ChatIcon,
  ChevLeftIcon,
  ChevRightIcon,
  ExpandIcon,
  GemIcon,
  GiftIcon,
  GlobeIcon,
  GridIcon,
  HeartIcon,
  HomeIcon,
  MoonIcon,
  SparklesIcon,
  SunIcon,
  WhatsAppIcon,
} from "./ui/icons";

const SECTIONS = ["home", "works", "why", "contact"] as const;
type Section = (typeof SECTIONS)[number];

function Ambient() {
  const blob = (c: string, size: number, top: string, side: Record<string, string>, delay: number): ReactNode => (
    <div className="blob" style={{ width: size, height: size, top, background: c, animationDelay: `${delay}s`, ...side }} />
  );
  return (
    <div className="ambient" aria-hidden>
      {blob("var(--c1)", 520, "-8%", { insetInlineStart: "-8%" }, 0)}
      {blob("var(--c2)", 460, "18%", { insetInlineEnd: "-10%" }, -6)}
      {blob("var(--c3)", 560, "58%", { insetInlineStart: "10%" }, -12)}
      {blob("var(--c4)", 420, "80%", { insetInlineEnd: "5%" }, -3)}
    </div>
  );
}

function useActiveSection(): [Section, (s: Section) => void] {
  const [active, setActive] = useState<Section>("home");
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id as Section)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  const go = (s: Section) => {
    setActive(s);
    document.getElementById(s)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  return [active, go];
}

function Controls() {
  const { lang, setLang, theme, setTheme, t } = useApp();
  return (
    <div className="flex items-center gap-2.5">
      <GlassMenu
        rtl={lang === "ar"}
        trigger={({ onClick }) => (
          <GlassButton label={t.ui.language} onClick={onClick} className="!w-10 !h-10">
            <GlobeIcon size={20} />
          </GlassButton>
        )}
      >
        {(close) => (
          <>
            {(["ar", "en"] as const).map((l) => (
              <button
                key={l}
                role="menuitem"
                onClick={() => {
                  setLang(l);
                  close();
                }}
                className="w-full flex items-center justify-between gap-6 rounded-2xl px-4 py-2.5 text-[15px] hover:bg-[var(--flat)] transition"
                style={{ color: "var(--fg)" }}
              >
                <span>{l === "ar" ? "العربية" : "English"}</span>
                {lang === l && <CheckIcon size={18} />}
              </button>
            ))}
          </>
        )}
      </GlassMenu>
      <GlassSwitch
        checked={theme === "dark"}
        onChange={(v) => setTheme(v ? "dark" : "light")}
        label={theme === "dark" ? t.ui.light : t.ui.dark}
        offIcon={<SunIcon size={16} />}
        onIcon={<MoonIcon size={16} />}
      />
    </div>
  );
}

function Header({ active, go }: { active: Section; go: (s: Section) => void }) {
  const { t } = useApp();
  const items = SECTIONS.map((k) => ({ key: k, label: t.nav[k === "why" ? "why" : k] }));
  return (
    <header className="fixed top-3 md:top-4 inset-x-0 z-40 px-3 md:px-4 pointer-events-none">
      <div onPointerMove={specular} className="glass glass-strong pointer-events-auto mx-auto max-w-5xl rounded-full flex items-center justify-between gap-3 ps-6 pe-2 py-2">
        <a href="#home" onClick={(e) => { e.preventDefault(); go("home"); }} className="font-display text-2xl font-bold tracking-wide" style={{ color: "var(--fg)" }}>
          {t.brand}
          <span className="text-base font-normal" style={{ color: "var(--fg-3)" }}>.com</span>
        </a>
        <div className="hidden md:block">
          <Segmented flat items={items} value={active} onChange={go} />
        </div>
        <Controls />
      </div>
    </header>
  );
}

function TabBar({ active, go }: { active: Section; go: (s: Section) => void }) {
  const { t } = useApp();
  const icons: Record<Section, ReactNode> = {
    home: <HomeIcon size={22} />,
    works: <GridIcon size={22} />,
    why: <SparklesIcon size={22} />,
    contact: <ChatIcon size={22} />,
  };
  const items = SECTIONS.map((k) => ({ key: k, label: t.nav[k], icon: icons[k] }));
  return (
    <nav className="md:hidden fixed bottom-3 inset-x-4 z-40 mx-auto max-w-sm" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
      <Segmented variant="tab" items={items} value={active} onChange={go} />
    </nav>
  );
}

function Hero({ onOrder, go }: { onOrder: () => void; go: (s: Section) => void }) {
  const { t } = useApp();
  const frame = "glass glass-strong rounded-[2rem] p-2 floaty";
  const img = "rounded-[1.5rem] w-full aspect-[3/4] object-cover";
  return (
    <section id="home" className="pt-32 md:pt-40 pb-16 md:pb-24 px-5">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <Reveal className="text-center md:text-start">
          <p className="text-xs tracking-[0.3em] mb-4" style={{ color: "var(--fg-3)" }}>{t.hero.eyebrow}</p>
          <h1 className="font-display text-7xl md:text-9xl font-bold leading-none" style={{ color: "var(--fg)" }}>
            {t.brand}
          </h1>
          <p className="font-display text-2xl mt-1 mb-6" style={{ color: "var(--fg-3)" }}>.com</p>
          <p className="text-lg md:text-xl leading-loose max-w-lg mx-auto md:mx-0" style={{ color: "var(--fg-2)" }}>{t.hero.sub}</p>
          <div className="mt-8 flex flex-wrap gap-3 justify-center md:justify-start">
            <GlassButton onClick={onOrder} className="px-7 py-3.5 text-base">
              <WhatsAppIcon size={20} /> {t.hero.cta1}
            </GlassButton>
            <GlassButton variant="clear" onClick={() => go("works")} className="px-7 py-3.5 text-base" >
              <span style={{ color: "var(--fg)" }}>{t.hero.cta2}</span>
            </GlassButton>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div className="relative h-[430px] md:h-[540px]">
            <div className={`${frame} absolute top-0 end-4 md:end-10 w-52 md:w-64`}>
              <img src="/images/frame.jpg" alt="" className={img} />
            </div>
            <div className={`${frame} absolute bottom-0 start-2 md:start-8 w-44 md:w-56`} style={{ animationDelay: "1.5s" }}>
              <img src="/images/mirror.jpg" alt="" className={img} />
            </div>
            <div className={`${frame} absolute top-28 md:top-36 start-20 md:start-32 w-32 md:w-40 hidden sm:block`} style={{ animationDelay: "3s" }}>
              <img src="/images/acrylic.jpg" alt="" className={img} />
            </div>
            <span className="glass glass-strong absolute top-4 start-2 md:start-0 rounded-full px-4 py-2 text-sm font-medium" style={{ color: "var(--fg)" }}>{t.hero.badge1}</span>
            <span className="glass glass-strong absolute bottom-10 end-2 md:end-6 rounded-full px-4 py-2 text-sm font-medium" style={{ color: "var(--fg)" }}>{t.hero.badge2}</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Works({ onOrder, onOpen }: { onOrder: (id: WorkId) => void; onOpen: (id: WorkId, list: WorkId[]) => void }) {
  const { t } = useApp();
  const [cat, setCat] = useState<"all" | Cat>("all");
  const list = useMemo(() => works.filter((w) => cat === "all" || w.cat === cat), [cat]);
  const ids = list.map((w) => w.id);
  const filters = (["all", "decor", "textile", "accessories"] as const).map((k) => ({ key: k, label: t.works.filters[k] }));

  return (
    <section id="works" className="py-16 md:py-24 px-5 scroll-mt-4">
      <div className="max-w-6xl mx-auto">
        <Reveal className="text-center mb-10">
          <h2 className="font-display text-4xl md:text-5xl" style={{ color: "var(--fg)" }}>{t.works.title}</h2>
          <p className="mt-3" style={{ color: "var(--fg-3)" }}>{t.works.sub}</p>
          <div className="mt-8 flex justify-center">
            <div className="max-w-full overflow-x-auto px-3 py-5 -my-5">
              <Segmented items={filters} value={cat} onChange={setCat} className="min-w-[20rem]" />
            </div>
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {list.map((w, i) => {
            const it = t.works.items[w.id];
            return (
              <div key={`${cat}-${w.id}`} className="a-card-in" style={{ animationDelay: `${i * 70}ms` }}>
                <GlassCard className="rounded-[2rem] p-2.5 group transition-transform duration-500 hover:-translate-y-1.5 h-full">
                  <div className="relative overflow-hidden rounded-[1.5rem] aspect-[4/5] bg-white/40">
                    <button onClick={() => onOpen(w.id, ids)} className="block w-full h-full" aria-label={it.title}>
                      <img src={w.img} alt={it.title} loading="lazy" className="w-full h-full object-cover transition duration-700 group-hover:scale-105" />
                    </button>
                    <GlassButton label={t.works.details} onClick={() => onOpen(w.id, ids)} className="!absolute top-3 end-3 !w-10 !h-10">
                      <ExpandIcon size={18} />
                    </GlassButton>
                  </div>
                  <div className="p-4 pb-3">
                    <h3 className="font-display text-xl mb-2" style={{ color: "var(--fg)" }}>{it.title}</h3>
                    <p className="text-sm leading-relaxed mb-5" style={{ color: "var(--fg-2)" }}>{it.desc}</p>
                    <GlassButton onClick={() => onOrder(w.id)} className="px-5 py-2.5 text-sm">
                      <WhatsAppIcon size={16} /> {t.works.order}
                    </GlassButton>
                  </div>
                </GlassCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Why() {
  const { t } = useApp();
  const icons = [<SparklesIcon key="a" size={26} />, <HeartIcon key="b" size={26} />, <GemIcon key="c" size={26} />, <GiftIcon key="d" size={26} />];
  return (
    <section id="why" className="py-16 md:py-24 px-5">
      <div className="max-w-6xl mx-auto">
        <Reveal className="text-center mb-12">
          <h2 className="font-display text-4xl md:text-5xl" style={{ color: "var(--fg)" }}>{t.why.title}</h2>
          <p className="mt-3" style={{ color: "var(--fg-3)" }}>{t.why.sub}</p>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {t.why.items.map((f, i) => (
            <Reveal key={f.t} delay={i * 90}>
              <GlassCard className="rounded-[2rem] p-8 text-center h-full group transition-transform duration-500 hover:-translate-y-1.5">
                <div className="glass-black w-16 h-16 mx-auto mb-5 rounded-[1.25rem] flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3">
                  {icons[i]}
                </div>
                <h3 className="font-display text-lg mb-2" style={{ color: "var(--fg)" }}>{f.t}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "var(--fg-2)" }}>{f.d}</p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const { t } = useApp();
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");
  return (
    <section id="contact" className="py-16 md:py-24 px-5">
      <Reveal>
        <GlassCard strong className="max-w-4xl mx-auto rounded-[2.5rem] p-6 md:p-10">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="text-center md:text-start">
              <span className="glass-black w-16 h-16 rounded-[1.25rem] inline-flex items-center justify-center mb-5"><ChatIcon size={28} /></span>
              <h2 className="font-display text-4xl" style={{ color: "var(--fg)" }}>{t.contact.title}</h2>
              <p className="mt-3 mb-8" style={{ color: "var(--fg-3)" }}>{t.contact.sub}</p>
              <p className="text-sm" style={{ color: "var(--fg-3)" }}>{t.contact.orCall}</p>
              <a href={wa()} target="_blank" rel="noreferrer" dir="ltr" className="inline-block mt-1 text-3xl font-display transition-opacity hover:opacity-60" style={{ color: "var(--fg)" }}>
                {PHONE_DISPLAY}
              </a>
            </div>
            <div className="grid gap-3">
              <input className="field" value={name} onChange={(e) => setName(e.target.value)} placeholder={t.contact.name} />
              <textarea className="field resize-none" rows={4} value={msg} onChange={(e) => setMsg(e.target.value)} placeholder={t.contact.msg} />
              <GlassButton href={wa(`${t.contact.hello}${name ? `, ${t.contact.iam} ${name}` : ""}\n${msg}`)} className="py-3.5 text-base">
                <WhatsAppIcon size={20} /> {t.contact.send}
              </GlassButton>
            </div>
          </div>
        </GlassCard>
      </Reveal>
    </section>
  );
}

function Lightbox({
  id,
  open,
  list,
  onClose,
  onNav,
  onOrder,
}: {
  id: WorkId;
  open: boolean;
  list: WorkId[];
  onClose: () => void;
  onNav: (id: WorkId) => void;
  onOrder: (id: WorkId) => void;
}) {
  const { t } = useApp();
  const w = works.find((x) => x.id === id)!;
  const it = t.works.items[id];
  const i = Math.max(0, list.indexOf(id));
  const step = (d: number) => onNav(list[(i + d + list.length) % list.length]);

  useEffect(() => {
    if (!open) return;
    // In RTL, "next" lives on the left, so arrow keys follow the visual direction.
    const rtl = document.documentElement.dir === "rtl";
    const k = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(rtl ? -1 : 1);
      if (e.key === "ArrowLeft") step(rtl ? 1 : -1);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  });

  return (
    <GlassDialog open={open} onClose={onClose} label={it.title}>
      <div className="relative rounded-[1.5rem] overflow-hidden bg-white/40">
        <img src={w.img} alt={it.title} className="w-full max-h-[58vh] object-contain" />
        {list.length > 1 && (
          <>
            <GlassButton label={t.ui.prev} onClick={() => step(-1)} className="!absolute top-1/2 -translate-y-1/2 start-3 !w-10 !h-10">
              <ChevLeftIcon size={20} className="flip-rtl" />
            </GlassButton>
            <GlassButton label={t.ui.next} onClick={() => step(1)} className="!absolute top-1/2 -translate-y-1/2 end-3 !w-10 !h-10">
              <ChevRightIcon size={20} className="flip-rtl" />
            </GlassButton>
          </>
        )}
        <GlassButton label={t.ui.close} onClick={onClose} className="!absolute top-3 end-3 !w-9 !h-9">
          <span className="text-lg leading-none">×</span>
        </GlassButton>
      </div>
      <div className="px-3 pt-4 pb-2 text-center">
        <h3 className="font-display text-xl mb-1" style={{ color: "var(--fg)" }}>{it.title}</h3>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--fg-2)" }}>{it.desc}</p>
        <GlassButton onClick={() => onOrder(id)} className="px-6 py-3 text-sm">
          <WhatsAppIcon size={18} /> {t.works.order}
        </GlassButton>
      </div>
    </GlassDialog>
  );
}

function Shell() {
  const { t } = useApp();
  const [active, go] = useActiveSection();
  const [sheetOpen, setSheetOpen] = useState(false);
  const [piece, setPiece] = useState<WorkId>("frame");
  const [light, setLight] = useState<{ id: WorkId; list: WorkId[]; open: boolean }>({ id: "frame", list: [], open: false });

  const order = (id: WorkId) => {
    setPiece(id);
    setLight((l) => ({ ...l, open: false }));
    setSheetOpen(true);
  };

  return (
    <div className="min-h-screen">
      <Ambient />
      <Header active={active} go={go} />
      <main className="pb-28 md:pb-0">
        <Hero onOrder={() => order("frame")} go={go} />
        <Works onOrder={order} onOpen={(id, list) => setLight({ id, list, open: true })} />
        <Why />
        <Contact />
      </main>

      <footer className="pb-32 md:pb-10 pt-4 text-center text-sm" style={{ color: "var(--fg-3)" }}>
        <p className="font-display text-xl mb-1" style={{ color: "var(--fg)" }}>{t.brand}.com</p>
        © {new Date().getFullYear()} {t.footer}
      </footer>

      <TabBar active={active} go={go} />

      <GlassButton href={wa(t.defaultMsg)} label={t.ui.whatsapp} className="!fixed bottom-24 md:bottom-6 end-5 z-40 !w-14 !h-14">
        <WhatsAppIcon size={28} />
      </GlassButton>

      <Lightbox
        id={light.id}
        list={light.list}
        open={light.open}
        onClose={() => setLight((l) => ({ ...l, open: false }))}
        onNav={(id) => setLight((l) => ({ ...l, id }))}
        onOrder={order}
      />
      <OrderSheet open={sheetOpen} onClose={() => setSheetOpen(false)} piece={piece} />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Shell />
    </AppProvider>
  );
}
