"use client";
import { useState, useEffect, useRef, Suspense } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { Loader2, SlidersHorizontal, X } from "lucide-react";
import ProductCard from "../../components/common/ProductCard";
import { useProducts, useToast } from "../../hooks";
import { Toast } from "@/components/common/Toast";

/* ── Filter values: backend models/Product.js ke saath same ── */
const CATEGORIES = ["Necklace Set", "Earring", "Jhumka", "Bangle", "Bracelet", "Ring", "Maang Tikka", "Anklet", "Bridal Set", "Combo"];
const PLATINGS   = ["Gold Plated", "Rose Gold Plated", "Silver Plated", "Rhodium Plated", "Oxidised", "Antique Finish", "Matte Gold", "Black Metal"];
const MATERIALS  = ["Brass", "Copper", "Alloy", "German Silver", "Stainless Steel", "Thread / Fabric", "Beads / Pearls", "Resin / Acrylic"];
const STYLES     = ["Kundan", "Temple", "Oxidised", "Polki Style", "AD / CZ", "Pearl", "Meenakari", "Jadau Style", "Beaded", "Minimal", "Traditional", "Western"];

const FILTER_KEYS = ["category", "plating", "material", "style", "sort", "minPrice", "maxPrice", "occasion", "minDiscount"];

const SORT_OPTIONS = [
  { value: "",           label: "Recommended" },
  { value: "price_asc",  label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "discount",   label: "Biggest Discount" },
  { value: "rating",     label: "Top Rated" },
  { value: "newest",     label: "Newest First" },
];

const listingStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300&family=Jost:wght@300;400;500&display=swap');

  .pl-root { background: #FAF6F0; min-height: 100vh; padding: 0 0 80px; }

  .pl-hero { background: #2C1A0E; color: #FFFDF9; text-align: center; padding: 70px 20px 50px; position: relative; overflow: hidden; }
  .pl-hero::before { content: ''; position: absolute; inset: 0; background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23D4AF6A' fill-opacity='0.06'%3E%3Cpath d='M30 0 L60 30 L30 60 L0 30Z'/%3E%3C/g%3E%3C/svg%3E"); }
  .pl-hero-content { position: relative; z-index: 1; }
  .pl-breadcrumb { font-size: 11px; letter-spacing: 2px; color: #C4A46A; text-transform: uppercase; margin-bottom: 16px; font-family: 'Jost', sans-serif; }
  .pl-hero-title { font-family: 'Cormorant Garamond', serif; font-size: 52px; font-weight: 300; letter-spacing: 4px; margin-bottom: 8px; }
  .pl-hero-title em { font-style: italic; color: #D4AF6A; }
  .pl-hero-sub { font-size: 12px; letter-spacing: 2px; color: #9E8B70; text-transform: uppercase; font-family: 'Jost', sans-serif; }
  .pl-gold-line { height: 1px; background: linear-gradient(90deg, transparent, #B8862A 20%, #E8C96A 50%, #B8862A 80%, transparent); }

  .ls-filters { background: #fff; border-bottom: 1px solid #E8DDD0; position: sticky; top: 99px; z-index: 20; }

  .ls-cat-pill { flex-shrink: 0; border: 1px solid #E8DDD0; background: none; padding: 6px 14px; font-family: 'Jost', sans-serif; font-size: 12px; font-weight: 400; color: #5A4535; cursor: pointer; border-radius: 20px; transition: all .18s; white-space: nowrap; }
  .ls-cat-pill:hover { border-color: #B8862A; color: #B8862A; }
  .ls-cat-pill.active { background: #2C1A0E; border-color: #2C1A0E; color: #D4AF6A; font-weight: 500; }

  .ls-select { flex-shrink: 0; border: 1px solid #E8DDD0; background: #FAF6F0; padding: 6px 28px 6px 10px; font-family: 'Jost', sans-serif; font-size: 12px; color: #3D2B1A; cursor: pointer; border-radius: 20px; appearance: none; -webkit-appearance: none; outline: none; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'%3E%3Cpath d='M1 1l4 4 4-4' stroke='%23B8862A' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: right 10px center; transition: border-color .2s; }
  .ls-select:focus { border-color: #B8862A; }
  .ls-select.on { border-color: #2C1A0E; background-color: #F3EBDD; }

  .ls-price-wrap { display: flex; align-items: center; gap: 4px; flex-shrink: 0; border: 1px solid #E8DDD0; border-radius: 20px; padding: 4px 10px; background: #FAF6F0; }
  .ls-price-input { width: 68px; border: none; outline: none; background: transparent; font-family: 'Jost', sans-serif; font-size: 12px; color: #3D2B1A; text-align: center; min-width: 0; }
  .ls-price-input::placeholder { color: #B0A090; }
  .ls-price-sep { font-size: 11px; color: #B0A090; flex-shrink: 0; }

  .ls-clear-btn { flex-shrink: 0; display: flex; align-items: center; gap: 4px; border: 1px solid #E8DDD0; background: #FAECE7; color: #993C1D; padding: 6px 12px; font-family: 'Jost', sans-serif; font-size: 11px; cursor: pointer; border-radius: 20px; white-space: nowrap; transition: all .2s; }
  .ls-clear-btn:hover { background: #993C1D; color: #fff; border-color: #993C1D; }

  .ls-result-tag { flex-shrink: 0; font-size: 11px; color: #9E8875; white-space: nowrap; margin-left: auto; }

  .ls-filter-icon-btn { flex-shrink: 0; display: flex; align-items: center; gap: 6px; border: 1px solid #E8DDD0; background: #FAF6F0; padding: 6px 12px; font-family: 'Jost', sans-serif; font-size: 12px; color: #3D2B1A; cursor: pointer; border-radius: 20px; transition: all .2s; white-space: nowrap; }
  .ls-filter-icon-btn:hover { border-color: #B8862A; color: #B8862A; }
  .ls-filter-icon-btn.has-filters { background: #2C1A0E; border-color: #2C1A0E; color: #D4AF6A; }
  .ls-filter-badge { background: #B8862A; color: #fff; font-size: 9px; width: 16px; height: 16px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 700; }

  .ls-desktop-bar { display: flex; align-items: center; gap: 8px; padding: 10px 24px; overflow-x: auto; scrollbar-width: none; }
  .ls-desktop-bar::-webkit-scrollbar { display: none; }
  .ls-desktop-divider { width: 1px; height: 20px; background: #E8DDD0; flex-shrink: 0; margin: 0 4px; }

  .ls-cat-row { display: none; }
  .ls-options-row { display: none; }

  .ls-overlay { position: fixed; inset: 0; background: rgba(20,10,5,.52); z-index: 100; backdrop-filter: blur(2px); animation: ls-fade .2s; }
  @keyframes ls-fade { from{opacity:0} to{opacity:1} }
  .ls-drawer { position: fixed; bottom: 0; left: 0; right: 0; background: #FFFDF9; border-radius: 16px 16px 0 0; z-index: 101; padding: 0 0 32px; max-height: 85vh; overflow-y: auto; animation: ls-slide .3s cubic-bezier(.4,0,.2,1); }
  @keyframes ls-slide { from{transform:translateY(100%)} to{transform:translateY(0)} }
  .ls-drawer-handle { width: 40px; height: 4px; border-radius: 2px; background: #E8DDD0; margin: 10px auto 0; }
  .ls-drawer-head { display: flex; align-items: center; justify-content: space-between; padding: 16px 20px; border-bottom: 1px solid #E8DDD0; }
  .ls-drawer-title { font-family: 'Cormorant Garamond', serif; font-size: 20px; color: #2C1A0E; }
  .ls-drawer-title em { font-style: italic; color: #B8862A; }
  .ls-drawer-close { background: none; border: none; cursor: pointer; color: #9E8875; display: flex; }
  .ls-drawer-body { padding: 16px 20px; display: flex; flex-direction: column; gap: 20px; }
  .ls-drawer-section-label { font-size: 10px; font-weight: 600; letter-spacing: 2px; text-transform: uppercase; color: #9E8875; margin-bottom: 10px; }
  .ls-drawer-pills { display: flex; flex-wrap: wrap; gap: 8px; }
  .ls-drawer-pill { border: 1px solid #E8DDD0; background: none; padding: 7px 16px; font-family: 'Jost', sans-serif; font-size: 12.5px; color: #5A4535; cursor: pointer; border-radius: 20px; transition: all .18s; }
  .ls-drawer-pill.active { background: #2C1A0E; border-color: #2C1A0E; color: #D4AF6A; }
  .ls-drawer-pill:hover:not(.active) { border-color: #B8862A; color: #B8862A; }
  .ls-drawer-price-row { display: flex; align-items: center; gap: 10px; }
  .ls-drawer-price-input { flex: 1; border: 1px solid #E8DDD0; padding: 10px 14px; font-family: 'Jost', sans-serif; font-size: 13px; color: #2C1A0E; border-radius: 8px; outline: none; background: #FFFDF9; }
  .ls-drawer-price-input:focus { border-color: #B8862A; }
  .ls-drawer-apply { width: 100%; margin-top: 8px; background: #2C1A0E; color: #D4AF6A; border: none; padding: 14px; font-family: 'Jost', sans-serif; font-size: 11px; font-weight: 500; letter-spacing: 2.5px; text-transform: uppercase; cursor: pointer; border-radius: 8px; transition: background .2s; }
  .ls-drawer-apply:hover { background: #B8862A; color: #fff; }

  .pl-container { max-width: 1400px; margin: 0 auto; padding: 32px 40px 0; }
  .pl-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; }
  .pl-loader { display: flex; justify-content: center; align-items: center; min-height: 300px; color: #9E8875; }
  .pl-empty { text-align: center; padding: 80px 20px; background: #fff; border-radius: 4px; }
  .pl-empty-title { font-family: 'Cormorant Garamond', serif; font-size: 28px; color: #2C1A0E; margin-bottom: 6px; }
  .pl-empty-sub { font-size: 13px; color: #9E8875; }
  .pl-pagination { display: flex; justify-content: center; align-items: center; gap: 8px; margin-top: 48px; }
  .pl-page-btn { width: 36px; height: 36px; display: flex; align-items: center; justify-content: center; border: 1px solid #E8DDD0; background: #fff; cursor: pointer; font-size: 13px; color: #4A3728; border-radius: 2px; transition: all .2s; font-family: 'Jost', sans-serif; }
  .pl-page-btn:hover:not(:disabled) { border-color: #B8862A; color: #B8862A; }
  .pl-page-btn.active { background: #2C1A0E; border-color: #2C1A0E; color: #D4AF6A; }
  .pl-page-btn:disabled { opacity: .4; cursor: not-allowed; }

  @media (max-width: 1100px) { .pl-grid { grid-template-columns: repeat(3,1fr); } }

  @media (max-width: 768px) {
    .pl-hero { padding: 44px 16px 32px; }
    .pl-hero-title { font-size: 34px; }
    .ls-filters { top: 90px; }
    .ls-desktop-bar { display: none; }
    .ls-cat-row { display: flex; align-items: center; gap: 8px; padding: 10px 14px; overflow-x: auto; scrollbar-width: none; border-bottom: 1px solid #F0E8DC; }
    .ls-cat-row::-webkit-scrollbar { display: none; }
    .ls-options-row { display: flex; align-items: center; gap: 8px; padding: 8px 14px; overflow-x: auto; scrollbar-width: none; }
    .ls-options-row::-webkit-scrollbar { display: none; }
    .pl-container { padding: 16px 12px 0; }
    .pl-grid { grid-template-columns: repeat(2,1fr); gap: 12px; }
  }
`;

function searchParamsToFilters(sp) {
  const f = {};
  FILTER_KEYS.forEach((k) => {
    const v = sp.get(k);
    if (v) f[k] = v;
  });
  return f;
}

function buildSearchParams(f, pg) {
  const p = new URLSearchParams();
  Object.entries(f).forEach(([k, v]) => {
    if (v !== "" && v != null) p.set(k, v);
  });
  if (pg > 1) p.set("page", String(pg));
  return p;
}

/* ── Desktop price filter (debounced) ── */
function PriceFilter({ initialMin = "", initialMax = "", onApply }) {
  const [min, setMin] = useState(initialMin);
  const [max, setMax] = useState(initialMax);
  const debounceRef = useRef(null);
  const isDirty = min !== "" || max !== "";

  useEffect(() => { setMin(initialMin); }, [initialMin]);
  useEffect(() => { setMax(initialMax); }, [initialMax]);

  const handleChange = (setter, isMin) => (e) => {
    const val = e.target.value.replace(/\D/g, "");
    setter(val);
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      onApply(isMin ? val : min, isMin ? max : val);
    }, 600);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      clearTimeout(debounceRef.current);
      onApply(min, max);
    }
  };

  const handleClear = () => {
    setMin("");
    setMax("");
    clearTimeout(debounceRef.current);
    onApply("", "");
  };

  return (
    <div className="ls-price-wrap">
      <input className="ls-price-input" placeholder="Min ₹" value={min} onChange={handleChange(setMin, true)} onKeyDown={handleKeyDown} inputMode="numeric" />
      <span className="ls-price-sep">—</span>
      <input className="ls-price-input" placeholder="Max ₹" value={max} onChange={handleChange(setMax, false)} onKeyDown={handleKeyDown} inputMode="numeric" />
      {isDirty && (
        <button onClick={handleClear} style={{ background: "none", border: "none", cursor: "pointer", color: "#B8862A", padding: "0 2px", lineHeight: 1 }}>
          <X size={12} />
        </button>
      )}
    </div>
  );
}

/* ── Drawer price (local state, apply on button) ── */
function DrawerPriceFilter({ initialMin = "", initialMax = "", onChange }) {
  const [min, setMin] = useState(initialMin);
  const [max, setMax] = useState(initialMax);

  useEffect(() => { setMin(initialMin); }, [initialMin]);
  useEffect(() => { setMax(initialMax); }, [initialMax]);

  return (
    <div className="ls-drawer-price-row">
      <input className="ls-drawer-price-input" placeholder="Min ₹" value={min} inputMode="numeric"
        onChange={(e) => { const v = e.target.value.replace(/\D/g, ""); setMin(v); onChange(v, max); }} />
      <span style={{ color: "#9E8875", flexShrink: 0 }}>—</span>
      <input className="ls-drawer-price-input" placeholder="Max ₹" value={max} inputMode="numeric"
        onChange={(e) => { const v = e.target.value.replace(/\D/g, ""); setMax(v); onChange(min, v); }} />
    </div>
  );
}

/* ── Drawer pill group ── */
function DrawerPills({ label, options, value, onChange, allLabel = "All" }) {
  return (
    <div>
      <p className="ls-drawer-section-label">{label}</p>
      <div className="ls-drawer-pills">
        <button className={`ls-drawer-pill${value === "" ? " active" : ""}`} onClick={() => onChange("")}>
          {allLabel}
        </button>
        {options.map((o) => (
          <button key={o} className={`ls-drawer-pill${value === o ? " active" : ""}`} onClick={() => onChange(o)}>
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ── Inner component ── */
function ProductListingInner() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [showDrawer, setShowDrawer] = useState(false);

  /* Drawer local state */
  const [dCat, setDCat] = useState("");
  const [dPlating, setDPlating] = useState("");
  const [dMaterial, setDMaterial] = useState("");
  const [dStyle, setDStyle] = useState("");
  const [dSort, setDSort] = useState("");
  const [dMin, setDMin] = useState("");
  const [dMax, setDMax] = useState("");

  const initialFilters = searchParamsToFilters(searchParams);
  // const initialPage = Number(searchParams.get("page")) || 1;
  

const { products, total, pages, page, loading, error, reload, filters, setPage, setFilters, updateFilter } =
  useProducts({ ...initialFilters, page: 1 });
  const { toasts, showToast } = useToast();

  const isFirstRender = useRef(true);
  const isUpdatingUrl = useRef(false);

  useEffect(() => {
    if (isFirstRender.current) { isFirstRender.current = false; return; }
    const params = buildSearchParams(filters, 1);
    const query = params.toString();
    isUpdatingUrl.current = true;
    router.replace(`${pathname}${query ? `?${query}` : ""}`, { scroll: false });
  }, [filters]); // eslint-disable-line

  useEffect(() => {
    if (isUpdatingUrl.current) { isUpdatingUrl.current = false; return; }
    setFilters(searchParamsToFilters(searchParams));
    setPage(1);
  }, [searchParams]); // eslint-disable-line



  const [items, setItems] = useState([]);
const loadingMoreRef = useRef(false);
const sentinelRef = useRef(null);

// naye products purane ke neeche jodo
useEffect(() => {
  setItems((prev) => {
    if (page <= 1) return products;
    const seen = new Set(prev.map((p) => p._id));
    return [...prev, ...products.filter((p) => !seen.has(p._id))];
  });
  loadingMoreRef.current = false;
}, [products]); // eslint-disable-line

// neeche pahunchne par agla page mangao
useEffect(() => {
  const el = sentinelRef.current;
  if (!el || loading || error || page >= pages) return;
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && !loadingMoreRef.current) {
      loadingMoreRef.current = true;
      setPage(page + 1);
    }
  }, { rootMargin: "400px" });
  observer.observe(el);
  return () => observer.disconnect();
}, [loading, error, page, pages, items.length]); // eslint-disable-line

  const activeCategory = filters.category || "";
  const activePlating  = filters.plating  || "";
  const activeMaterial = filters.material || "";
  const activeStyle    = filters.style    || "";
  const activeSort     = filters.sort     || "";

  const safeUpdateFilter = (key, value) => { setPage(1); updateFilter(key, value); };
  const handleSort = (e) => safeUpdateFilter("sort", e.target.value);
  const handlePriceApply = (min, max) => { setPage(1); setFilters((prev) => ({ ...prev, minPrice: min, maxPrice: max })); };

  const activeFilterCount = [activeCategory, activePlating, activeMaterial, activeStyle, activeSort, filters.minPrice, filters.maxPrice].filter(Boolean).length;
  const hasActiveFilters = activeFilterCount > 0;

  const clearAllFilters = () => { setPage(1); setFilters({}); };

  const openDrawer = () => {
    setDCat(activeCategory);
    setDPlating(activePlating);
    setDMaterial(activeMaterial);
    setDStyle(activeStyle);
    setDSort(activeSort);
    setDMin(filters.minPrice || "");
    setDMax(filters.maxPrice || "");
    setShowDrawer(true);
  };

  const applyDrawer = () => {
    setPage(1);
    setFilters({
      ...(filters.occasion ? { occasion: filters.occasion } : {}),
      ...(dCat      ? { category: dCat }     : {}),
      ...(dPlating  ? { plating: dPlating }  : {}),
      ...(dMaterial ? { material: dMaterial }: {}),
      ...(dStyle    ? { style: dStyle }      : {}),
      ...(dSort     ? { sort: dSort }        : {}),
      ...(dMin      ? { minPrice: dMin }     : {}),
      ...(dMax      ? { maxPrice: dMax }     : {}),
    });
    setShowDrawer(false);
  };

  return (
    <>
      <style>{listingStyles}</style>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
      <Toast toasts={toasts} />

      <div className="pl-root">
        {/* Hero */}
        <div className="pl-hero">
          <div className="pl-hero-content">
            <p className="pl-breadcrumb">
              Home &nbsp;/&nbsp; Jewellery
              {activeCategory && ` / ${activeCategory}`}
            </p>
            <h1 className="pl-hero-title">
              {activeCategory ? <em>{activeCategory}</em> : <>Our <em>Collection</em></>}
            </h1>
            <p className="pl-hero-sub">{total} Beautiful Designs</p>
          </div>
        </div>
        <div className="pl-gold-line" />

        {/* ══ FILTER BAR ══ */}
        <div className="ls-filters">
          {/* DESKTOP */}
          <div className="ls-desktop-bar">
            <button className={`ls-cat-pill${!activeCategory ? " active" : ""}`} onClick={() => safeUpdateFilter("category", "")}>
              All
            </button>
            {CATEGORIES.map((c) => (
              <button key={c} className={`ls-cat-pill${activeCategory === c ? " active" : ""}`} onClick={() => safeUpdateFilter("category", c)}>
                {c}
              </button>
            ))}

            <span className="ls-desktop-divider" />

            <select className={`ls-select${activePlating ? " on" : ""}`} value={activePlating} onChange={(e) => safeUpdateFilter("plating", e.target.value)}>
              <option value="">All Plating</option>
              {PLATINGS.map((p) => <option key={p} value={p}>{p}</option>)}
            </select>

            <select className={`ls-select${activeMaterial ? " on" : ""}`} value={activeMaterial} onChange={(e) => safeUpdateFilter("material", e.target.value)}>
              <option value="">All Materials</option>
              {MATERIALS.map((m) => <option key={m} value={m}>{m}</option>)}
            </select>

            <select className={`ls-select${activeStyle ? " on" : ""}`} value={activeStyle} onChange={(e) => safeUpdateFilter("style", e.target.value)}>
              <option value="">All Styles</option>
              {STYLES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>

            <PriceFilter initialMin={filters.minPrice || ""} initialMax={filters.maxPrice || ""} onApply={handlePriceApply} />

            <select className="ls-select" value={activeSort} onChange={handleSort}>
              {SORT_OPTIONS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
            </select>

            <span className="ls-result-tag">{total} products</span>

            {hasActiveFilters && (
              <button className="ls-clear-btn" onClick={clearAllFilters}>
                <X size={11} /> Clear
              </button>
            )}
          </div>

          {/* MOBILE row 1: categories */}
          <div className="ls-cat-row">
            <button className={`ls-cat-pill${!activeCategory ? " active" : ""}`} onClick={() => safeUpdateFilter("category", "")}>
              All
            </button>
            {CATEGORIES.map((c) => (
              <button key={c} className={`ls-cat-pill${activeCategory === c ? " active" : ""}`} onClick={() => safeUpdateFilter("category", c)}>
                {c}
              </button>
            ))}
          </div>

          {/* MOBILE row 2: sort + count + filters */}
          <div className="ls-options-row">
            <select className="ls-select" value={activeSort} onChange={handleSort}>
              {SORT_OPTIONS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
            </select>

            <span className="ls-result-tag">{total} products</span>

            {hasActiveFilters && (
              <button className="ls-clear-btn" onClick={clearAllFilters}>
                <X size={11} /> Clear
              </button>
            )}

            <button className={`ls-filter-icon-btn${hasActiveFilters ? " has-filters" : ""}`} onClick={openDrawer}>
              <SlidersHorizontal size={13} />
              Filters
              {activeFilterCount > 0 && <span className="ls-filter-badge">{activeFilterCount}</span>}
            </button>
          </div>
        </div>

        {/* ══ PRODUCTS ══ */}
        <div className="pl-container">
          {loading && page <= 1   ? (
            <div className="pl-loader">
              <Loader2 size={28} style={{ animation: "spin 1s linear infinite" }} />
            </div>
          ) : items.length === 0 && products.length  === 0 ? (
            <div className="pl-empty">
              <p className="pl-empty-title">No products found</p>
              <p className="pl-empty-sub">Try adjusting your filters.</p>
            </div>
          ) : (
            <div className="pl-grid">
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
          )}

       <div ref={sentinelRef} style={{ height: 1 }} />
{loading && page > 1 && <p style={{ textAlign: "center", padding: 24 }}>Loading...</p>}
{error && !loading && (
  <p style={{ textAlign: "center", padding: 24 }}>
    <button className="ls-cat-pill" onClick={reload}>Dobara try karein</button>
  </p>
)}
        </div>
      </div>

      {/* ══ MOBILE DRAWER ══ */}
      {showDrawer && (
        <>
          <div className="ls-overlay" onClick={() => setShowDrawer(false)} />
          <div className="ls-drawer">
            <div className="ls-drawer-handle" />
            <div className="ls-drawer-head">
              <p className="ls-drawer-title">Filter <em>Products</em></p>
              <button className="ls-drawer-close" onClick={() => setShowDrawer(false)}>
                <X size={18} />
              </button>
            </div>
            <div className="ls-drawer-body">
              <DrawerPills label="Category" options={CATEGORIES} value={dCat} onChange={setDCat} />
              <DrawerPills label="Plating" options={PLATINGS} value={dPlating} onChange={setDPlating} />
              <DrawerPills label="Material" options={MATERIALS} value={dMaterial} onChange={setDMaterial} />
              <DrawerPills label="Style" options={STYLES} value={dStyle} onChange={setDStyle} />

              <div>
                <p className="ls-drawer-section-label">Price Range</p>
                <DrawerPriceFilter initialMin={dMin} initialMax={dMax} onChange={(mn, mx) => { setDMin(mn); setDMax(mx); }} />
              </div>

              <div>
                <p className="ls-drawer-section-label">Sort By</p>
                <div className="ls-drawer-pills">
                  {SORT_OPTIONS.filter((s) => s.value !== "").map((s) => (
                    <button key={s.value} className={`ls-drawer-pill${dSort === s.value ? " active" : ""}`} onClick={() => setDSort(s.value)}>
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              <button className="ls-drawer-apply" onClick={applyDrawer}>Apply Filters</button>
            </div>
          </div>
        </>
      )}
    </>
  );
}

export default function ProductListing() {
  return (
    <Suspense
      fallback={
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "60vh", color: "#9E8875" }}>
          <Loader2 size={28} style={{ animation: "spin 1s linear infinite" }} />
          <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
        </div>
      }>
      <ProductListingInner />
    </Suspense>
  );
}