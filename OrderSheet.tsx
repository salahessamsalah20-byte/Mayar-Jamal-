import { useEffect, useState } from "react";
import { useApp } from "./context";
import { works, wa } from "./i18n";
import type { WorkId } from "./i18n";
import { GlassButton, GlassSheet, GlassSlider, GlassSwitch } from "./ui/glass";
import { GiftIcon, WhatsAppIcon } from "./ui/icons";

export default function OrderSheet({ open, onClose, piece: initial }: { open: boolean; onClose: () => void; piece: WorkId }) {
  const { t, lang } = useApp();
  const [piece, setPiece] = useState<WorkId>(initial);
  const [couple, setCouple] = useState("");
  const [date, setDate] = useState("");
  const [qty, setQty] = useState(1);
  const [gift, setGift] = useState(false);
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (open) setPiece(initial);
  }, [open, initial]);

  const L = t.sheet.lines;
  const send = () => {
    const lines = [
      `${t.contact.hello} 🤍`,
      `${L.want}: ${t.works.items[piece].title}`,
      couple && `${L.couple}: ${couple}`,
      date && `${L.date}: ${date}`,
      `${L.qty}: ${qty}`,
      gift && `${L.gift}: ${L.yes}`,
      notes && `${L.notes}: ${notes}`,
    ].filter(Boolean);
    window.open(wa(lines.join("\n")), "_blank", "noopener");
  };

  return (
    <GlassSheet open={open} onClose={onClose} title={t.sheet.title} subtitle={t.sheet.sub} closeLabel={t.ui.close}>
      <div className="grid gap-5">
        <div>
          <p className="text-xs font-medium mb-2" style={{ color: "var(--fg-3)" }}>{t.sheet.piece}</p>
          <div className="flex flex-wrap gap-2">
            {works.map((w) => (
              <button key={w.id} className="chip" data-active={piece === w.id} onClick={() => setPiece(w.id)}>
                {t.works.items[w.id].title}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-medium mb-2 block" style={{ color: "var(--fg-3)" }}>{t.sheet.couple}</label>
            <input className="field" value={couple} onChange={(e) => setCouple(e.target.value)} placeholder={t.sheet.couplePh} />
          </div>
          <div>
            <label className="text-xs font-medium mb-2 block" style={{ color: "var(--fg-3)" }}>{t.sheet.date}</label>
            <input type="date" className="field" value={date} onChange={(e) => setDate(e.target.value)} lang={lang} />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <p className="text-xs font-medium" style={{ color: "var(--fg-3)" }}>{t.sheet.qty}</p>
            <span className="glass rounded-full px-3 py-0.5 text-sm font-semibold tabular-nums" style={{ color: "var(--fg)" }}>{qty}</span>
          </div>
          <GlassSlider value={qty} min={1} max={20} onChange={setQty} label={t.sheet.qty} />
        </div>

        <div className="glass rounded-2xl px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="glass-black w-10 h-10 rounded-xl flex items-center justify-center"><GiftIcon size={20} /></span>
            <div>
              <p className="text-sm font-medium" style={{ color: "var(--fg)" }}>{t.sheet.gift}</p>
              <p className="text-xs" style={{ color: "var(--fg-3)" }}>{t.sheet.giftHint}</p>
            </div>
          </div>
          <GlassSwitch checked={gift} onChange={setGift} label={t.sheet.gift} />
        </div>

        <div>
          <label className="text-xs font-medium mb-2 block" style={{ color: "var(--fg-3)" }}>{t.sheet.notes}</label>
          <textarea className="field resize-none" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder={t.sheet.notesPh} />
        </div>

        <GlassButton onClick={send} className="w-full py-3.5 text-base">
          <WhatsAppIcon size={20} /> {t.sheet.send}
        </GlassButton>
      </div>
    </GlassSheet>
  );
}
