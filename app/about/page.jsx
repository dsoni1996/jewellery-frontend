"use client";
import Link from "next/link";
import { ArrowRight, Award, Shield, Star, Heart } from "lucide-react";

const STORE_IMG   = "";   // apni dukaan ki photo ka path, jaise "/about/shop.jpg" (public folder mein rakho)
const FOUNDER_IMG = "";   // Manas Soni ki photo, jaise "/about/founder.jpg"

const milestones = [
  { year: "2025", title: "Manas Jewellers Founded", desc: "Manas Soni opens Manas Jewellers in Khandwa, with a plan to bring stylish, affordable fashion jewellery to every family." },
  { year: "2025", title: "Our First Collection",    desc: "We launched with nose pins, earring combos and bracelets, chosen for everyday wear and special occasions." },
  { year: "2026", title: "Shop Online",             desc: "Our online store opens, so customers across India can order their favourite designs from home." },
];

const values = [
  { icon: Shield, title: "Honest Description",   desc: "What you see is what we describe. We tell you the material, finish and size clearly, so there are no surprises when your order arrives." },
  { icon: Star,   title: "Style at Easy Prices", desc: "Fashion jewellery that looks great without a heavy price tag, so you can add something new more often." },
  { icon: Heart,  title: "Care in Every Order",  desc: "Each piece is checked and packed carefully before it leaves our shop." },
  { icon: Award,  title: "Trust from Day One",   desc: "Clear prices, simple returns and real support. We want every customer to come back because they trust us." },
];

const artisans = [
  { name: "Manas Soni", role: "Founder", exp: "Passionate about style and fair prices", img: FOUNDER_IMG, spec: "Fashion Jewellery" },
];

/* Photo na ho to gradient dikhao (picsum wali random photos hata di) */
const Photo = ({ src, alt, className, mono }) =>
  src ? (
    <img src={src} alt={alt} className={className} />
  ) : (
    <div className={className} style={{ background: "linear-gradient(135deg,#3A2412,#7A5226)", display: "flex", alignItems: "center", justifyContent: "center", color: "#D4AF6A", fontFamily: "'Cormorant Garamond',serif", fontSize: 72, fontWeight: 300 }}>
      {mono}
    </div>
  );

const S = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300&family=Jost:wght@300;400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
.ab-root{background:#FAF6F0;min-height:100vh;font-family:'Jost',sans-serif;}

/* Hero */
.ab-hero{background:#1A0D05;min-height:60vh;display:flex;align-items:center;justify-content:center;text-align:center;padding:80px 40px;position:relative;overflow:hidden;}
.ab-hero::before{content:'';position:absolute;inset:0;background:url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23D4AF6A' fill-opacity='0.04'%3E%3Cpath d='M40 0L80 40L40 80L0 40Z'/%3E%3C/g%3E%3C/svg%3E");}
.ab-hero-inner{position:relative;z-index:1;max-width:720px;}
.ab-hero-tag{font-size:10px;letter-spacing:3.5px;text-transform:uppercase;color:#D4AF6A;margin-bottom:16px;display:block;}
.ab-hero-title{font-family:'Cormorant Garamond',serif;font-size:clamp(44px,6vw,78px);font-weight:300;color:#FFFDF9;line-height:1.05;margin-bottom:20px;}
.ab-hero-title em{font-style:italic;color:#D4AF6A;}
.ab-hero-desc{font-size:15px;font-weight:300;color:#9E8875;line-height:1.8;max-width:540px;margin:0 auto;}
.ab-gold-line{height:2px;background:linear-gradient(90deg,transparent,#B8862A 20%,#E8C96A 50%,#B8862A 80%,transparent);}

/* Sections */
.ab-section{max-width:1200px;margin:0 auto;padding:72px 40px;}
@media(max-width:768px){.ab-section{padding:52px 20px;}}
.ab-section-tag{font-size:10px;letter-spacing:3px;text-transform:uppercase;color:#B8862A;display:flex;align-items:center;gap:10px;margin-bottom:10px;}
.ab-section-tag::before{content:'';display:block;width:24px;height:1px;background:#B8862A;}
.ab-section-title{font-family:'Cormorant Garamond',serif;font-size:clamp(34px,4vw,50px);font-weight:400;color:#2C1A0E;line-height:1.1;margin-bottom:16px;}
.ab-section-title em{font-style:italic;color:#B8862A;}
.ab-section-body{font-size:14px;color:#7A6656;line-height:1.85;font-weight:300;}

/* Story layout */
.ab-story-grid{display:grid;grid-template-columns:1fr 1fr;gap:60px;align-items:center;}
@media(max-width:900px){.ab-story-grid{grid-template-columns:1fr;gap:36px;}}
.ab-story-img{width:100%;aspect-ratio:4/5;object-fit:cover;border-radius:2px;display:block;}
.ab-story-img-wrap{position:relative;}
.ab-story-badge{position:absolute;bottom:24px;left:-16px;background:#2C1A0E;padding:16px 20px;border-left:3px solid #D4AF6A;}
.ab-story-badge-num{font-family:'Cormorant Garamond',serif;font-size:36px;color:#D4AF6A;font-weight:300;}
.ab-story-badge-text{font-size:10px;letter-spacing:2px;text-transform:uppercase;color:#9E8875;margin-top:2px;}

/* Stats */
.ab-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:0;background:#2C1A0E;margin:0;}
@media(max-width:700px){.ab-stats{grid-template-columns:repeat(2,1fr);}}
.ab-stat{padding:36px 28px;text-align:center;border-right:1px solid rgba(212,175,106,.15);}
.ab-stat:last-child{border-right:none;}
.ab-stat-num{font-family:'Cormorant Garamond',serif;font-size:42px;font-weight:300;color:#D4AF6A;line-height:1;}
.ab-stat-label{font-size:10px;letter-spacing:2px;text-transform:uppercase;color:#7A6352;margin-top:6px;}

/* Values */
.ab-values-bg{background:#FFFDF9;padding:72px 0;border-top:1px solid #E8DDD0;border-bottom:1px solid #E8DDD0;}
.ab-values-grid{max-width:1200px;margin:0 auto;padding:0 40px;display:grid;grid-template-columns:repeat(4,1fr);gap:24px;}
@media(max-width:900px){.ab-values-grid{grid-template-columns:repeat(2,1fr);padding:0 20px;}}
@media(max-width:560px){.ab-values-grid{grid-template-columns:1fr;}}
.ab-value-card{padding:28px 24px;}
.ab-value-icon{width:44px;height:44px;border-radius:50%;background:#FBF6EE;border:1px solid #E8D8C0;display:flex;align-items:center;justify-content:center;color:#B8862A;margin-bottom:16px;}
.ab-value-title{font-family:'Cormorant Garamond',serif;font-size:19px;font-weight:400;color:#2C1A0E;margin-bottom:10px;}
.ab-value-desc{font-size:13px;color:#7A6656;line-height:1.7;font-weight:300;}

/* Timeline */
.ab-timeline{position:relative;padding-left:28px;}
.ab-timeline::before{content:'';position:absolute;left:7px;top:8px;bottom:8px;width:1px;background:linear-gradient(to bottom,#D4AF6A,rgba(212,175,106,.2));}
.ab-tl-item{position:relative;margin-bottom:36px;}
.ab-tl-item:last-child{margin-bottom:0;}
.ab-tl-dot{position:absolute;left:-28px;top:4px;width:15px;height:15px;border-radius:50%;background:#B8862A;border:3px solid #FAF6F0;box-shadow:0 0 0 2px rgba(184,134,42,.3);}
.ab-tl-year{font-size:11px;font-weight:600;letter-spacing:2px;color:#B8862A;text-transform:uppercase;margin-bottom:5px;}
.ab-tl-title{font-family:'Cormorant Garamond',serif;font-size:20px;font-weight:400;color:#2C1A0E;margin-bottom:5px;}
.ab-tl-desc{font-size:13px;color:#7A6656;line-height:1.65;font-weight:300;}

/* Artisans */
.ab-artisans-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:40px;}
@media(max-width:768px){.ab-artisans-grid{grid-template-columns:1fr 1fr;}}
@media(max-width:480px){.ab-artisans-grid{grid-template-columns:1fr;}}
.ab-artisan-card{background:#fff;border:1px solid #E8DDD0;border-radius:3px;overflow:hidden;text-align:center;}
.ab-artisan-img{width:100%;aspect-ratio:1;object-fit:cover;display:block;filter:grayscale(20%);}
.ab-artisan-body{padding:18px 16px;}
.ab-artisan-name{font-family:'Cormorant Garamond',serif;font-size:20px;color:#2C1A0E;margin-bottom:3px;}
.ab-artisan-role{font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:#B8862A;margin-bottom:5px;}
.ab-artisan-spec{font-size:12px;color:#9E8875;}

/* CTA */
.ab-cta{background:#2C1A0E;padding:72px 40px;text-align:center;}
.ab-cta-title{font-family:'Cormorant Garamond',serif;font-size:clamp(34px,4vw,48px);font-weight:300;color:#FFFDF9;margin-bottom:12px;}
.ab-cta-title em{font-style:italic;color:#D4AF6A;}
.ab-cta-sub{font-size:13px;color:#7A6352;margin-bottom:32px;font-weight:300;}
.ab-cta-btn{display:inline-flex;align-items:center;gap:9px;background:#B8862A;color:#fff;border:none;padding:15px 36px;font-family:'Jost',sans-serif;font-size:11px;letter-spacing:2.5px;text-transform:uppercase;cursor:pointer;transition:background .2s;text-decoration:none;}
.ab-cta-btn:hover{background:#D4AF6A;color:#2C1A0E;}
`;

export default function AboutPage() {
  return (
    <>
      <style>{S}</style>
      <div className="ab-root">

        {/* Hero */}
        <div className="ab-hero">
          <div className="ab-hero-inner">
            <span className="ab-hero-tag">Est. 2025 · Khandwa, India</span>
            <h1 className="ab-hero-title">Fashion Jewellery<br />for <em>Every</em> Look</h1>
            <p className="ab-hero-desc">Manas Jewellers was started with one simple idea: beautiful jewellery should be easy to love and easy to afford. Our journey has just begun.</p>
          </div>
        </div>
        <div className="ab-gold-line" />

        {/* Story */}
        <div className="ab-section">
          <div className="ab-story-grid">
            <div className="ab-story-img-wrap">
              <Photo src={STORE_IMG} alt="Manas Jewellers store" className="ab-story-img" mono="M" />
              <div className="ab-story-badge">
                <p className="ab-story-badge-num">2025</p>
                <p className="ab-story-badge-text">Our Beginning</p>
              </div>
            </div>
            <div>
              <p className="ab-section-tag">Our Story</p>
              <h2 className="ab-section-title">A Small Shop with a <em>Big Dream</em></h2>
              <p className="ab-section-body" style={{ marginBottom: 20 }}>
                It began with a simple idea: stylish jewellery should not be saved only for special days. We wanted every woman to find something she loves, at a price that feels easy.
              </p>
              <p className="ab-section-body" style={{ marginBottom: 20 }}>
                Manas Soni founded Manas Jewellers in Khandwa in 2025. Our collection covers nose pins, earring combos, bracelets and more, for daily wear, parties, festivals and weddings.
              </p>
              <p className="ab-section-body" style={{ marginBottom: 32 }}>
                We are a new name, but we promise honest descriptions, fair prices and real photos. If something is not right, we will make it right.
              </p>
              <Link href="/listing" className="ab-cta-btn" style={{ display: "inline-flex" }}>
                Explore Our Collection <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="ab-stats">
          {[
            { num: "2025",             label: "Year Founded" },
            { num: "Khandwa",           label: "Our Home" },
            { num: "Daily to Wedding", label: "Styles for Every Occasion" },
            { num: "7 Days",           label: "Easy Returns" },
          ].map((s, i) => (
            <div key={i} className="ab-stat">
              <p className="ab-stat-num" style={s.num.length > 8 ? { fontSize: 26, lineHeight: "42px" } : undefined}>{s.num}</p>
              <p className="ab-stat-label">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Values */}
        <div className="ab-values-bg">
          <div style={{ textAlign: "center", marginBottom: 48, padding: "0 40px" }}>
            <p className="ab-section-tag" style={{ justifyContent: "center" }}>What We Stand For</p>
            <h2 className="ab-section-title">Our <em>Values</em></h2>
          </div>
          <div className="ab-values-grid">
            {values.map((v, i) => (
              <div key={i} className="ab-value-card">
                <div className="ab-value-icon"><v.icon size={18} /></div>
                <p className="ab-value-title">{v.title}</p>
                <p className="ab-value-desc">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="ab-section">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "start" }}>
            <div>
              <p className="ab-section-tag">Our Journey</p>
              <h2 className="ab-section-title">Milestones That <em>Matter</em></h2>
              <p className="ab-section-body">Every step of our first year has been about building trust, growing our collection and serving customers with honesty and care.</p>
            </div>
            <div className="ab-timeline">
              {milestones.map((m, i) => (
                <div key={i} className="ab-tl-item">
                  <div className="ab-tl-dot" />
                  <p className="ab-tl-year">{m.year}</p>
                  <p className="ab-tl-title">{m.title}</p>
                  <p className="ab-tl-desc">{m.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Team */}
        <div style={{ background: "#FFFDF9", padding: "72px 0", borderTop: "1px solid #E8DDD0" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 40px" }}>
            <div style={{ textAlign: "center", marginBottom: 8 }}>
              <p className="ab-section-tag" style={{ justifyContent: "center" }}>The People Behind Manas</p>
              <h2 className="ab-section-title">Meet Our <em>Team</em></h2>
            </div>
            <div className="ab-artisans-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(220px, 280px))", justifyContent: "center" }}>
              {artisans.map((a, i) => (
                <div key={i} className="ab-artisan-card">
                  <Photo src={a.img} alt={a.name} className="ab-artisan-img" mono={a.name[0]} />
                  <div className="ab-artisan-body">
                    <p className="ab-artisan-name">{a.name}</p>
                    <p className="ab-artisan-role">{a.role}</p>
                    <p className="ab-artisan-spec">{a.spec} · {a.exp}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="ab-cta">
          <h2 className="ab-cta-title">Be Part of Our <em>Story</em></h2>
          <p className="ab-cta-sub">Visit us in store or explore our full collection online</p>
          <Link href="/contact" className="ab-cta-btn">Find a Store <ArrowRight size={13} /></Link>
        </div>

      </div>
    </>
  );
}