"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

/* Backend settings se control hota hai, kuch na mile to ye defaults dikhte hain.
   Image apni khud ki Cloudinary photo se badal dena. */
const DEFAULT_IMAGE =
  "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1200&q=85";

const S = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300&family=Jost:wght@300;400;500&display=swap');
  .ed-root { display: grid; grid-template-columns: 1fr 1fr; background: #FAF6F0; font-family: 'Jost', sans-serif; }
  .ed-root.ed-right .ed-image { order: 2; }
  .ed-image { position: relative; min-height: 560px; overflow: hidden; background: #F5EDE3; }
  .ed-image img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; }
  .ed-copy { display: flex; flex-direction: column; justify-content: center; align-items: flex-start; padding: 72px 8%; gap: 18px; }
  .ed-eyebrow { font-size: 10px; letter-spacing: 3px; text-transform: uppercase; color: #B8862A; font-weight: 500; display: flex; align-items: center; gap: 10px; }
  .ed-eyebrow::before { content: ''; width: 28px; height: 1px; background: #B8862A; }
  .ed-title { font-family: 'Cormorant Garamond', serif; font-size: 58px; font-weight: 300; line-height: 1.08; color: #2C1A0E; margin: 0; letter-spacing: 1px; }
  .ed-title em { font-style: italic; color: #B8862A; }
  .ed-text { font-size: 15px; font-weight: 300; line-height: 1.8; color: #6B5744; max-width: 440px; margin: 0; }
  .ed-btn { display: inline-flex; align-items: center; gap: 10px; background: #2C1A0E; color: #D4AF6A; padding: 14px 30px; font-size: 11px; font-weight: 500; letter-spacing: 2.5px; text-transform: uppercase; text-decoration: none; transition: background .2s, color .2s; margin-top: 6px; }
  .ed-btn:hover { background: #B8862A; color: #fff; }
  .ed-caption { font-size: 10px; letter-spacing: 3px; text-transform: uppercase; color: #9E8875; margin-top: 10px; }
  @media (max-width: 900px) {
    .ed-root { grid-template-columns: 1fr; }
    .ed-root.ed-right .ed-image { order: 0; }
    .ed-image { min-height: 380px; }
    .ed-copy { padding: 44px 24px 56px; }
    .ed-title { font-size: 40px; }
  }
`;

type Props = { settings?: any; products?: any[] };

export default function EditorialBanner({ settings = {} }: Props) {
  const {
    image = DEFAULT_IMAGE,
    imageAlt = "Jewellery styled for celebration",
    eyebrow = "THE MANAS EDIT",
    title = "Dress like you",
    highlight = "mean it.",
    text = "From a Tuesday coffee run to the wedding invite you have been saving, the right finishing touch changes everything. Find pieces that feel like you.",
    buttonLabel = "Find your next favourite",
    buttonHref = "/listing",
    caption = "A LITTLE EXTRA, EVERY DAY.",
    imagePosition = "left",
  } = settings;

  return (
    <>
      <style>{S}</style>
      <section className={`ed-root${imagePosition === "right" ? " ed-right" : ""}`}>
        <div className="ed-image">
          <img src={image} alt={imageAlt} loading="lazy" />
        </div>
        <div className="ed-copy">
          {eyebrow && <span className="ed-eyebrow">{eyebrow}</span>}
          <h2 className="ed-title">
            {title} {highlight && <em>{highlight}</em>}
          </h2>
          {text && <p className="ed-text">{text}</p>}
          {buttonLabel && (
            <Link className="ed-btn" href={buttonHref}>
              {buttonLabel} <ArrowRight size={16} />
            </Link>
          )}
          {caption && <span className="ed-caption">{caption}</span>}
        </div>
      </section>
    </>
  );
}