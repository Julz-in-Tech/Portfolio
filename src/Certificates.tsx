import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
} from "react";
import type { Certificate } from "./data";
import { reducedMotion } from "./hooks";

// How the endless loop works: `pos` is the position in cards (1.5 = halfway from the second card
// to the third). The row is the real cards followed by a few clones. Whenever `pos` leaves
// 0..count it is wrapped by exactly one full lap, where the clones make the picture identical,
// so there is no edge to hit and nothing to rewind.

const CLONES = 5; // must cover the most cards ever visible at once, plus one
const DRAG_START = 6; // px of movement before a press counts as a drag

const mod = (a: number, n: number) => ((a % n) + n) % n;

const altFor = (c: Certificate) => `${c.title}, certificate from ${c.issuer}`;

type Drag = { id: number; x: number; from: number; step: number; moved: boolean; lastX: number; lastT: number; v: number };

export default function Certificates({ items }: { items: Certificate[] }) {
  const count = items.length;
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const pos = useRef(0);
  const target = useRef(0);
  const frame = useRef(0);
  const drag = useRef<Drag | null>(null);
  const justDragged = useRef(false);
  const [index, setIndex] = useState(0);
  const [near, setNear] = useState(false);
  const [open, setOpen] = useState<Certificate | null>(null);

  /** Writes the position to the page, wrapping it (and the target with it) into 0..count. */
  const paint = useCallback(() => {
    const lap = Math.floor(pos.current / count) * count;
    pos.current -= lap;
    target.current -= lap;
    track.current?.style.setProperty("--pos", String(pos.current));
  }, [count]);

  const glideTo = useCallback(
    (to: number) => {
      target.current = to;
      setIndex(mod(Math.round(to), count));
      cancelAnimationFrame(frame.current);
      if (reducedMotion()) {
        pos.current = to;
        paint();
        return;
      }
      let last = performance.now();
      const tick = (now: number) => {
        // A frame can be stamped slightly before it was requested; never step backwards.
        const dt = Math.max(0, Math.min(now - last, 50));
        last = now;
        const left = target.current - pos.current;
        if (Math.abs(left) < 0.001) {
          pos.current = target.current;
          paint();
          return;
        }
        pos.current += left * (1 - Math.exp(-dt / 95));
        paint();
        frame.current = requestAnimationFrame(tick);
      };
      frame.current = requestAnimationFrame(tick);
    },
    [count, paint],
  );

  const move = (by: number) => glideTo(Math.round(target.current) + by);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  // Images stay lazy until the section is close, then all load together. Otherwise a card could
  // still be blank the first time it slides in.
  useEffect(() => {
    const el = viewport.current;
    if (!el || !("IntersectionObserver" in window)) {
      setNear(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "600px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /* ---- Drag and swipe ---- */
  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    justDragged.current = false;
    if (count < 2 || !e.isPrimary || e.button !== 0 || !track.current) return;
    const cards = track.current.children;
    const step = cards[1].getBoundingClientRect().left - cards[0].getBoundingClientRect().left;
    drag.current = {
      id: e.pointerId,
      x: e.clientX,
      from: pos.current,
      step,
      moved: false,
      lastX: e.clientX,
      lastT: e.timeStamp,
      v: 0,
    };
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    if (!d.moved) {
      if (Math.abs(e.clientX - d.x) < DRAG_START) return;
      d.moved = true;
      d.x = e.clientX;
      d.from = pos.current;
      cancelAnimationFrame(frame.current);
      e.currentTarget.setPointerCapture(e.pointerId);
      e.currentTarget.classList.add("dragging");
    }
    const dt = e.timeStamp - d.lastT;
    if (dt > 0) d.v = 0.6 * ((d.lastX - e.clientX) / dt) + 0.4 * d.v; // px per ms
    d.lastX = e.clientX;
    d.lastT = e.timeStamp;
    pos.current = d.from + (d.x - e.clientX) / d.step;
    paint();
  };

  const onPointerEnd = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    e.currentTarget.classList.remove("dragging");
    if (!d.moved) return;
    justDragged.current = true;
    const flick = e.timeStamp - d.lastT < 80 ? d.v : 0;
    const travelled = (d.x - d.lastX) / d.step;
    const projected = pos.current + Math.max(-1.5, Math.min(1.5, (flick * 180) / d.step));
    let to = Math.round(projected);
    // A short but deliberate swipe should still turn one card.
    if (Math.abs(travelled) > 0.12 && Math.abs(travelled) < 0.5 && to === Math.round(pos.current)) {
      to = travelled > 0 ? Math.ceil(pos.current) : Math.floor(pos.current);
    }
    // One swipe turns one card, unless it was dragged further than that.
    const limit = Math.max(1, Math.ceil(Math.abs(travelled)));
    const start = Math.round(pos.current - travelled);
    glideTo(Math.max(start - limit, Math.min(start + limit, to)));
  };

  // The click that ends a drag must not open a certificate or follow a link.
  const onClickCapture = (e: MouseEvent) => {
    if (!justDragged.current) return;
    justDragged.current = false;
    e.preventDefault();
    e.stopPropagation();
  };

  /* ---- Keyboard ---- */
  const focusCard = (i: number) =>
    (track.current?.children[i] as HTMLElement | undefined)
      ?.querySelector<HTMLElement>("button, a")
      ?.focus({ preventScroll: true });

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    if (e.altKey || e.ctrlKey || e.metaKey || count < 2) return;
    e.preventDefault();
    const to = Math.round(target.current) + (e.key === "ArrowRight" ? 1 : -1);
    glideTo(to);
    // If focus was on a card, take it along so it is never left on one that slid away.
    if (e.target !== e.currentTarget) focusCard(mod(to, count));
  };

  // Tabbing to a card that is out of view brings it in, by the shorter way round.
  const onFocus = (e: FocusEvent<HTMLDivElement>) => {
    const card = (e.target as HTMLElement).closest<HTMLElement>("[data-index]");
    if (!card || !track.current || !(e.target as HTMLElement).matches(":focus-visible")) return;
    const i = Number(card.dataset.index);
    const perView = Math.floor(parseFloat(getComputedStyle(track.current).getPropertyValue("--per")) || 1);
    const ahead = mod(i - Math.round(target.current), count);
    if (Math.round(target.current) % count <= i && ahead < perView) return;
    glideTo(Math.round(target.current) + (ahead > count / 2 ? ahead - count : ahead));
  };

  if (count === 0) return null;

  const slides = count > 1 ? [...items, ...Array.from({ length: CLONES }, (_, i) => items[i % count])] : items;

  return (
    <div className="certs">
      <div
        ref={viewport}
        className="certs-view"
        role="group"
        aria-roledescription="carousel"
        aria-label="Certificates. Use the left and right arrow keys to browse."
        tabIndex={0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onClickCapture={onClickCapture}
        onKeyDown={onKeyDown}
        onFocus={onFocus}
        onScroll={(e) => (e.currentTarget.scrollLeft = 0)}
        onDragStart={(e) => e.preventDefault()}
      >
        <ul ref={track} className="certs-track">
          {slides.map((c, i) => (
            <Card
              key={i < count ? c.id : `clone-${i}`}
              cert={c}
              index={i}
              clone={i >= count}
              eager={near}
              onOpen={() => setOpen(c)}
            />
          ))}
        </ul>
      </div>

      {count > 1 && (
        <div className="certs-controls">
          <button type="button" className="certs-arrow" onClick={() => move(-1)} aria-label="Previous certificate">
            ←
          </button>
          <p className="certs-count" aria-live="polite">
            <span className="sr-only">Certificate </span>
            <b>{index + 1}</b> / {count}
          </p>
          <button type="button" className="certs-arrow" onClick={() => move(1)} aria-label="Next certificate">
            →
          </button>
        </div>
      )}

      {open && <Lightbox cert={open} onClose={() => setOpen(null)} />}
    </div>
  );
}

type CardProps = { cert: Certificate; index: number; clone: boolean; eager: boolean; onOpen: () => void };

/** One certificate. Clones look the same and can be clicked, but only the real one is announced or focusable. */
function Card({ cert, index, clone, eager, onOpen }: CardProps) {
  const image = cert.image && (
    <img
      src={cert.image}
      alt={clone ? "" : altFor(cert)}
      width={1414}
      height={1000}
      loading={eager ? "eager" : "lazy"}
      draggable={false}
      onLoad={(e) => {
        const img = e.currentTarget;
        img.classList.toggle("tall", img.naturalHeight > img.naturalWidth);
      }}
    />
  );

  return (
    <li className="card cert" aria-hidden={clone || undefined} data-index={clone ? undefined : index}>
      {!image ? (
        <div className="cert-frame cert-blank" aria-hidden>
          <span>{cert.issuer}</span>
        </div>
      ) : clone ? (
        <div className="cert-frame" onClick={onOpen}>
          {image}
        </div>
      ) : (
        <button type="button" className="cert-frame" onClick={onOpen} aria-haspopup="dialog">
          {image}
        </button>
      )}
      <div className="cert-text">
        <span className="when">{cert.date}</span>
        <h3>{cert.title}</h3>
        <p>{cert.issuer}</p>
        {cert.credentialUrl && (
          <a href={cert.credentialUrl} target="_blank" rel="noreferrer" tabIndex={clone ? -1 : undefined} draggable={false}>
            {cert.linkLabel ?? "Credential"} <span aria-hidden>↗</span>
          </a>
        )}
      </div>
    </li>
  );
}

/** Full-size view. A native modal dialog, so Esc, focus trapping and returning focus come built in. */
function Lightbox({ cert, onClose }: { cert: Certificate; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label={altFor(cert)}
      onCancel={(e) => {
        e.preventDefault();
        ref.current?.close(); // returns focus to the card before we unmount
        onClose();
      }}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest(".lightbox-keep")) return;
        ref.current?.close();
        onClose();
      }}
    >
      <button type="button" className="lightbox-close" aria-label="Close">
        ✕
      </button>
      <img className="lightbox-keep" src={cert.image} alt={altFor(cert)} />
      <p className="lightbox-keep">
        <b>{cert.title}</b> · {cert.issuer} · {cert.date}
      </p>
    </dialog>
  );
}
