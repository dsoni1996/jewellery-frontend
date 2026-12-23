import Link from "next/link";

const fmt = (n) =>
  n || n === 0 ? "₹ " + Number(n).toLocaleString("en-IN") : "";

const NewArrival = ({ settings = {}, products = [] }) => {
  const title = settings.title || "New";
  const subtitle =
    settings.subtitle || "Fresh designs, just added to the collection.";
  const ctaText = settings.ctaText || "View All";
  const ctaLink = settings.ctaLink || "/listing";

  /* Products nahi hain to section hi mat dikhao (fake data se behtar) */
  if (!products.length) return null;
  const items = products.slice(0, 8);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Jost:wght@300;400;500&display=swap');
        .na{background:#FFFDF9;padding:72px 0;}
        .na-in{max-width:1320px;margin:0 auto;padding:0 40px;}
       .na-head{display:flex;flex-direction:column;align-items:center;text-align:center;margin-bottom:36px;}
.na-tag{font-family:'Jost',sans-serif;font-size:10px;letter-spacing:3px;text-transform:uppercase;color:#B8862A;margin:0 0 10px;display:flex;align-items:center;justify-content:center;gap:10px;}
.na-tag::before,.na-tag::after{content:'';width:26px;height:1px;background:#B8862A;}
.na-sub{font-family:'Jost',sans-serif;font-size:42px;font-weight:400;color:#2C1A0E;margin:10px auto 0;max-width:460px;}
.na-more{text-align:center;margin-top:40px;}
.na-all{display:inline-block;font-family:'Jost',sans-serif;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#2C1A0E;text-decoration:none;border:1px solid #2C1A0E;padding:13px 32px;transition:all .25s;}
.na-all:hover{background:#2C1A0E;color:#D4AF6A;}
        .na-title em{font-style:italic;color:#B8862A;font-size: 22px,font-family: 'Cormorant Garamond'}
        
        .na-all{font-family:'Jost',sans-serif;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#2C1A0E;text-decoration:none;border-bottom:1px solid #2C1A0E;padding-bottom:3px;white-space:nowrap;transition:color .2s,border-color .2s;}
        .na-all:hover{color:#B8862A;border-color:#B8862A;}

        /* mobile: swipe row */
        .na-track{display:grid;grid-auto-flow:column;grid-auto-columns:calc(50% - 8px);gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;padding-bottom:6px;scrollbar-width:none;}
        .na-track::-webkit-scrollbar{display:none;}
        .na-card{scroll-snap-align:start;text-decoration:none;display:block;color:inherit;}
        .na-img{position:relative;aspect-ratio:1/1;background:#F5F0E8;border-radius:6px;overflow:hidden;}
        .na-img img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .5s ease,opacity .35s ease;}
        .na-img img.na-alt{opacity:0;}
        .na-card:hover .na-img img.na-main{transform:scale(1.05);}
        .na-card:hover .na-img img.na-alt{opacity:1;}
        .na-noimg{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:34px;color:#D4AF6A;}
        .na-pill{position:absolute;top:10px;font-family:'Jost',sans-serif;font-size:10px;font-weight:500;letter-spacing:1px;text-transform:uppercase;padding:4px 9px;border-radius:20px;z-index:2;}
        .na-pill.new{left:10px;background:#2C1A0E;color:#D4AF6A;}
        .na-pill.off{right:10px;background:#E8F3EA;color:#2E7D32;}
        .na-sold{position:absolute;inset:0;background:rgba(255,253,249,.65);display:flex;align-items:center;justify-content:center;font-family:'Jost',sans-serif;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#2C1A0E;z-index:1;}
        .na-body{padding:12px 2px 0;}
        .na-cat{font-family:'Jost',sans-serif;font-size:9px;letter-spacing:1.8px;text-transform:uppercase;color:#B8862A;margin:0 0 4px;}
        .na-name{font-family:'Cormorant Garamond',serif;font-size:19px;font-weight:500;color:#2C1A0E;line-height:1.25;margin:0 0 6px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:2.5em;}
        .na-price{font-family:'Jost',sans-serif;font-size:15px;font-weight:500;color:#2C1A0E;}
        .na-mrp{font-size:12px;font-weight:300;color:#9E8875;text-decoration:line-through;margin-left:8px;}
        .na-low{font-family:'Jost',sans-serif;font-size:11px;color:#C77700;margin:4px 0 0;}

        @media(min-width:700px){.na-track{grid-auto-columns:calc(33.333% - 11px);}}
        @media(min-width:1000px){
          .na-track{grid-template-columns:repeat(4,1fr);grid-auto-flow:row;grid-auto-columns:unset;overflow:visible;gap:28px 20px;}
        }
        @media(max-width:700px){
          .na{padding:44px 0;}
          .na-in{padding:0 16px;}
          .na-title{font-size:32px;}
          .na-name{font-size:17px;}
        }
      `}</style>

      <section className="na">
        <div className="na-in">
          <div className="na-head">
            {/* <p className="na-tag">Just Landed</p> */}
            <h2 className="na-title">
             <em> {title} Arrivals</em>
            </h2>
            <p className="na-sub">{subtitle}</p>
          </div>

          <div className="na-track">
            {items.map((p) => {
              const qty = p.inventory?.quantity ?? 0;
              const soldOut = p.inventory?.inStock === false || qty <= 0;
              const low =
                !soldOut && qty <= (p.inventory?.lowStockThreshold ?? 0);
              const off = p.price?.discountPercent;
              const hasMrp =
                p.price?.original && p.price.original > p.price.current;
              const second = p.images?.find((u) => u && u !== p.thumbnail);

              return (
                <Link
                  key={p._id}
                  href={`/product/${p.slug}`}
                  className="na-card"
                >
                  <div className="na-img">
                    {p.thumbnail ? (
                      <img
                        className="na-main"
                        src={p.thumbnail}
                        alt={p.name}
                        loading="lazy"
                      />
                    ) : (
                      <span className="na-noimg">◇</span>
                    )}
                    {p.thumbnail && second && (
                      <img
                        className="na-alt"
                        src={second}
                        alt=""
                        loading="lazy"
                      />
                    )}
                    <span className="na-pill new">New</span>
         
                  </div>
                  <div className="na-body">
                    <p className="na-cat">{p.category}</p>
                    <h3 className="na-name">{p.name}</h3>
                    <div className="na-price">
                      {fmt(p.price?.current)}
                      {hasMrp && (
                        <span className="na-mrp">{fmt(p.price.original)}</span>
                      )}
                    </div>
                    {low && <p className="na-low">Only {qty} left</p>}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};

export default NewArrival;
