"use client";
import { Sparkles, Gift, Truck, RotateCcw, Lock, BadgeCheck, Heart } from "lucide-react";

/* Backend settings.items mein icon ka naam string mein aata hai */
const ICONS: Record<string, any> = {
  sparkles: Sparkles,
  gift: Gift,
  truck: Truck,
  returns: RotateCcw,
  lock: Lock,
  badge: BadgeCheck,
  heart: Heart,
};

/* Sirf wahi promises rakho jo tum sach mein nibhate ho (shipping limit, return days etc.) */
const DEFAULT_ITEMS = [
  { icon: "sparkles", title: "Style without limits", text: "Statement looks that are easy to love and easier to wear." },
  { icon: "returns",  title: "Easy 7-day returns",   text: "Changed your mind? Return or exchange within 7 days." },
  { icon: "gift",     title: "Ready to gift",        text: "Beautiful finishing touches for all of life's celebrations." },
];

const S = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300&family=Jost:wght@300;400;500&display=swap');
  .pr-root { background: #fff; font-family: 'Jost', sans-serif; padding: 80px 40px; text-align: center; }
  .pr-inner { max-width: 1200px; margin: 0 auto; }
  .pr-eyebrow { font-size: 10px; letter-spacing: 3px; text-transform: uppercase; color: #B8862A; font-weight: 500; display: block; margin-bottom: 10px; }
  .pr-title { font-family: 'Cormorant Garamond', serif; font-size: 42px; font-weight: 300; color: #2C1A0E; margin: 0 0 44px; letter-spacing: 1px; }
  .pr-title em { font-style: italic; color: #B8862A; }
  .pr-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 24px; }
  .pr-card { background: #FAF6F0; border: 1px solid #E8DDD0; border-radius: 4px; padding: 36px 28px; transition: transform .25s, box-shadow .25s, border-color .25s; }
  .pr-card:hover { transform: translateY(-3px); box-shadow: 0 12px 32px rgba(44,26,14,.08); border-color: #D4AF6A; }
  .pr-icon { width: 52px; height: 52px; border-radius: 50%; background: #2C1A0E; color: #D4AF6A; display: inline-flex; align-items: center; justify-content: center; margin-bottom: 18px; }
  .pr-card h3 { font-family: 'Cormorant Garamond', serif; font-size: 22px; font-weight: 400; color: #2C1A0E; margin: 0 0 8px; }
  .pr-card p { font-size: 13.5px; font-weight: 300; line-height: 1.7; color: #6B5744; margin: 0; }
  @media (max-width: 768px) {
    .pr-root { padding: 56px 20px; }
    .pr-title { font-size: 32px; margin-bottom: 32px; }
  }
`;

type Props = { settings?: any; products?: any[] };

export default function PromiseSection({ settings = {} }: Props) {
  const {
    eyebrow = "THE GOOD THINGS, BUILT IN",
    title = "More than a pretty",
    highlight = "parcel.",
    items,
  } = settings;

  const list = Array.isArray(items) && items.length ? items : DEFAULT_ITEMS;

  return (
    <>
      <style>{S}</style>
      <section className="pr-root">
        <div className="pr-inner">
          {eyebrow && <span className="pr-eyebrow">{eyebrow}</span>}
          <h2 className="pr-title">
            {title} {highlight && <em>{highlight}</em>}
          </h2>
          <div className="pr-grid">
            {list.map((it: any, i: number) => {
              const Icon = ICONS[it.icon] || Sparkles;
              return (
                <article key={i} className="pr-card">
                  <span className="pr-icon"><Icon size={20} /></span>
                  <h3>{it.title}</h3>
                  <p>{it.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}