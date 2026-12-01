import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, PointerEvent, ReactNode } from "react";
import { createPortal } from "react-dom";
import { CloseIcon } from "./icons";

/* ---------- helpers ---------- */

// Specular highlight that follows the pointer
export function specular(e: PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

// Keeps content mounted while the exit animation plays
function usePresence(open: boolean, ms: number) {
  const [mounted, setMounted] = useState(open);
  useEffect(() => {
    if (open) {
      setMounted(true);
      return;
    }
    const id = setTimeout(() => setMounted(false), ms);
    return () => clearTimeout(id);
  }, [open, ms]);
  return mounted;
}

function useLockAndEsc(active: boolean, onClose: () => void) {
  useEffect(() => {
    if (!active) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [active, onClose]);
}

/* ---------- Reveal on scroll ---------- */
export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${shown ? "in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

/* ---------- Card ---------- */
export function GlassCard({ children, className = "", strong = false }: { children: ReactNode; className?: string; strong?: boolean }) {
  return (
    <div onPointerMove={specular} className={`glass ${strong ? "glass-strong" : ""} ${className}`}>
      {children}
    </div>
  );
}

/* ---------- Button ---------- */
type BtnProps = {
  children?: ReactNode;
  variant?: "dark" | "clear";
  className?: string;
  href?: string;
  onClick?: () => void;
  label?: string;
  disabled?: boolean;
};
export function GlassButton({ children, variant = "dark", className = "", href, onClick, label, disabled }: BtnProps) {
  const cls = `${variant === "dark" ? "glass-black" : "glass"} press inline-flex items-center justify-center gap-2 rounded-full font-medium select-none ${className}`;
  if (href)
    return (
      <a href={href} target="_blank" rel="noreferrer" aria-label={label} onPointerMove={specular} className={cls}>
        {children}
      </a>
    );
  return (
    <button type="button" aria-label={label} disabled={disabled} onClick={onClick} onPointerMove={specular} className={cls}>
      {children}
    </button>
  );
}

/* ---------- Segmented control / tab bar ---------- */
export type SegItem<K extends string> = { key: K; label: string; icon?: ReactNode };
export function Segmented<K extends string>({
  items,
  value,
  onChange,
  variant = "pill",
  flat = false,
  className = "",
}: {
  items: SegItem<K>[];
  value: K | null;
  onChange: (k: K) => void;
  variant?: "pill" | "tab";
  flat?: boolean;
  className?: string;
}) {
  const n = items.length;
  const idx = items.findIndex((i) => i.key === value);
  const style: CSSProperties = {
    opacity: idx < 0 ? 0 : 1,
    width: `calc((100% - 8px) / ${n})`,
    insetInlineStart: `calc(4px + (100% - 8px) / ${n} * ${Math.max(idx, 0)})`,
  };
  return (
    <div
      role="tablist"
      onPointerMove={flat ? undefined : specular}
      className={`seg ${flat ? "seg-flat" : "glass glass-strong"} ${variant === "tab" ? "seg-tab" : ""} ${className}`}
    >
      <span aria-hidden className="seg-thumb" style={style} />
      {items.map((it) => (
        <button key={it.key} role="tab" aria-selected={it.key === value} onClick={() => onChange(it.key)} className="seg-item">
          {it.icon}
          <span>{it.label}</span>
        </button>
      ))}
    </div>
  );
}

/* ---------- Switch ---------- */
export function GlassSwitch({
  checked,
  onChange,
  label,
  onIcon,
  offIcon,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  onIcon?: ReactNode;
  offIcon?: ReactNode;
}) {
  return (
    <button type="button" role="switch" aria-checked={checked} aria-label={label} onClick={() => onChange(!checked)} className="switch">
      <span className="switch-thumb">{checked ? onIcon : offIcon}</span>
    </button>
  );
}

/* ---------- Slider ---------- */
export function GlassSlider({
  value,
  min,
  max,
  onChange,
  label,
}: {
  value: number;
  min: number;
  max: number;
  onChange: (v: number) => void;
  label: string;
}) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <input
      type="range"
      aria-label={label}
      min={min}
      max={max}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className="glass-range"
      style={{ ["--p" as string]: `${pct}%` } as CSSProperties}
    />
  );
}

/* ---------- Bottom sheet ---------- */
export function GlassSheet({
  open,
  onClose,
  title,
  subtitle,
  closeLabel,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  closeLabel: string;
  children: ReactNode;
}) {
  const mounted = usePresence(open, 360);
  useLockAndEsc(open, onClose);
  const [dy, setDy] = useState(0);
  const drag = useRef<{ y: number } | null>(null);

  if (!mounted) return null;
  const closing = !open;

  return createPortal(
    <div className="fixed inset-0 z-[70] flex items-end md:items-center justify-center" role="dialog" aria-modal="true" aria-label={title}>
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-black/30 ${closing ? "a-fade-out" : "a-fade-in"}`}
        style={{ backdropFilter: "blur(3px)", WebkitBackdropFilter: "blur(3px)" }}
      />
      <div
        className={`relative w-full md:max-w-lg ${closing ? "a-sheet-out" : "a-sheet-in"}`}
      >
        <div
          className="glass glass-strong rounded-t-[32px] md:rounded-[32px] max-h-[90vh] flex flex-col overflow-hidden pb-[env(safe-area-inset-bottom)]"
          style={{ transform: dy ? `translateY(${dy}px)` : undefined, transition: drag.current ? "none" : "transform .35s cubic-bezier(.2,.9,.3,1)" }}
        >
          <div
            className="cursor-grab touch-none pt-2.5 pb-1"
            onPointerDown={(e) => {
              drag.current = { y: e.clientY };
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerMove={(e) => drag.current && setDy(Math.max(0, e.clientY - drag.current.y))}
            onPointerUp={() => {
              const moved = dy;
              drag.current = null;
              setDy(0);
              if (moved > 110) onClose();
            }}
          >
            <div className="mx-auto h-1.5 w-10 rounded-full bg-[var(--fg-3)]/50" />
          </div>
          <div className="flex items-start justify-between gap-4 px-6 pt-2 pb-3">
            <div>
              <h3 className="font-display text-2xl" style={{ color: "var(--fg)" }}>{title}</h3>
              {subtitle && <p className="text-sm mt-1" style={{ color: "var(--fg-3)" }}>{subtitle}</p>}
            </div>
            <GlassButton variant="clear" label={closeLabel} onClick={onClose} className="!w-9 !h-9 shrink-0" >
              <CloseIcon size={16} />
            </GlassButton>
          </div>
          <div className="overflow-y-auto px-6 pb-6">{children}</div>
        </div>
      </div>
    </div>,
    document.body
  );
}

/* ---------- Dialog ---------- */
export function GlassDialog({
  open,
  onClose,
  label,
  children,
}: {
  open: boolean;
  onClose: () => void;
  label: string;
  children: ReactNode;
}) {
  const mounted = usePresence(open, 280);
  useLockAndEsc(open, onClose);
  if (!mounted) return null;
  const closing = !open;
  return createPortal(
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={label}>
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-black/35 ${closing ? "a-fade-out" : "a-fade-in"}`}
        style={{ backdropFilter: "blur(6px)", WebkitBackdropFilter: "blur(6px)" }}
      />
      <div className={`relative w-full max-w-md ${closing ? "a-pop-out" : "a-pop-in"}`}>
        <div className="glass glass-strong rounded-[32px] p-3 max-h-[92vh] overflow-y-auto">{children}</div>
      </div>
    </div>,
    document.body
  );
}

/* ---------- Menu (popover) ---------- */
export function GlassMenu({
  trigger,
  children,
  rtl,
}: {
  trigger: (p: { onClick: () => void; open: boolean }) => ReactNode;
  children: (close: () => void) => ReactNode;
  rtl: boolean;
}) {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLSpanElement>(null);
  const [pos, setPos] = useState<CSSProperties>({});
  const mounted = usePresence(open, 190);
  const close = useCallback(() => setOpen(false), []);

  const toggle = () => {
    if (!open && wrap.current) {
      const r = wrap.current.getBoundingClientRect();
      setPos(
        rtl
          ? { top: r.bottom + 10, left: Math.max(12, r.left) }
          : { top: r.bottom + 10, right: Math.max(12, window.innerWidth - r.right) }
      );
    }
    setOpen((o) => !o);
  };

  useEffect(() => {
    if (!open) return;
    const away = (e: Event) => {
      if (wrap.current?.contains(e.target as Node)) return;
      if ((e.target as HTMLElement).closest?.("[data-glass-menu]")) return;
      close();
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("pointerdown", away);
    window.addEventListener("keydown", esc);
    window.addEventListener("scroll", close, { passive: true });
    window.addEventListener("resize", close);
    return () => {
      document.removeEventListener("pointerdown", away);
      window.removeEventListener("keydown", esc);
      window.removeEventListener("scroll", close);
      window.removeEventListener("resize", close);
    };
  }, [open, close]);

  return (
    <span ref={wrap} className="inline-flex">
      {trigger({ onClick: toggle, open })}
      {mounted &&
        createPortal(
          <div
            data-glass-menu
            role="menu"
            className={`fixed z-[80] min-w-[11rem] glass glass-strong rounded-[22px] p-1.5 ${open ? "a-menu-in" : "a-menu-out"}`}
            style={{ ...pos, transformOrigin: rtl ? "top left" : "top right" }}
          >
            {children(close)}
          </div>,
          document.body
        )}
    </span>
  );
}
