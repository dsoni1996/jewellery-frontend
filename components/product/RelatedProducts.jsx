"use client";
import { useState, useEffect, useRef } from "react";
import { Loader2 } from "lucide-react";
import ProductCard from "../common/ProductCard";
import { Toast } from "../common/Toast";
import { useToast } from "../../hooks";
import { productApi } from "@/lib/api";

const styles = `
  .rp-wrap { max-width: 1200px; margin: 0 auto; padding: 32px 30px 60px; }
  .rp-title { font-family: 'Cormorant Garamond', serif; font-size: 30px; color: #2C1A0E; text-align: center; margin-bottom: 24px; }
  .rp-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; }
  .rp-status { display: flex; justify-content: center; padding: 24px; color: #9E8875; }
  @keyframes rp-spin { to { transform: rotate(360deg) } }
  @media (max-width: 1100px) { .rp-grid { grid-template-columns: repeat(3, 1fr); } }
  @media (max-width: 768px) {
    .rp-wrap { padding: 24px 12px 40px; }
    .rp-grid { grid-template-columns: repeat(2, 1fr); gap: 12px; }
  }
`;

export default function RelatedProducts({ category, currentId }) {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const sentinelRef = useRef(null);
  const { toasts, showToast } = useToast();

  const loadMore = async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await productApi.getAll({ category, page, limit: 12 });
      const fresh = (res.products || []).filter((p) => p._id !== currentId);
      setItems((prev) => {
        const seen = new Set(prev.map((p) => p._id));
        return [...prev, ...fresh.filter((p) => !seen.has(p._id))];
      });
      setHasMore(page < (res.pages || 1));
      setPage(page + 1);
    } catch (e) {
      console.error("RelatedProducts:", e.message);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  // neeche pahunchne par agla page mangao
  useEffect(() => {
    const el = sentinelRef.current;
    if (!el || loading || error || !hasMore) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        observer.disconnect();
        loadMore();
      }
    }, { rootMargin: "300px" });
    observer.observe(el);
    return () => observer.disconnect();
  }, [page, loading, error, hasMore]); // eslint-disable-line

  // koi related product hi nahi
  if (!hasMore && items.length === 0) return null;

  return (
    <section className="rp-wrap">
      <style>{styles}</style>
      <Toast toasts={toasts} />

      {items.length > 0 && <h2 className="rp-title">You may also like</h2>}

      <div className="rp-grid">
        {items.map((item) => (
          <ProductCard
            key={item._id}
            showToast={showToast}
            product={{
              id: item._id,
              slug: item.slug,
              imgUrl: item.thumbnail,
              title: item.name,
              price: item.price?.current,
              mrp: item.price?.original,
              discount: item.price?.discountPercent,
              tag: [item.plating !== "None" ? item.plating : null, item.category].filter(Boolean).join(" · "),
              occasion: item.occasion,
              badge: item.badge,
              inStock: item.inventory?.inStock,
            }}
          />
        ))}
      </div>

      <div ref={sentinelRef} style={{ height: 1 }} />

      {loading && (
        <div className="rp-status">
          <Loader2 size={24} style={{ animation: "rp-spin 1s linear infinite" }} />
        </div>
      )}
      {error && (
        <div className="rp-status">
          <button onClick={loadMore}>Dobara try karein</button>
        </div>
      )}
    </section>
  );
}