"use client";
import React, { useState } from "react";
import { ChevronDown, ShoppingBag } from "lucide-react";
import { useCart } from "../../hooks";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300&family=Jost:wght@300;400;500&display=swap');

  .pd-root { background: #FAF6F0; padding: 0 0 120px; font-family: 'Jost', sans-serif; }

  .pd-gold-line { height: 2px; background: linear-gradient(90deg, transparent, #B8862A 20%, #E8C96A 50%, #B8862A 80%, transparent); margin: 0; }

  .pd-section-head { text-align: center; padding: 48px 20px 32px; }
  .pd-section-tag { font-size: 10px; letter-spacing: 3px; text-transform: uppercase; color: #B8862A; margin-bottom: 8px; display: block; }
  .pd-section-title { font-family: 'Cormorant Garamond', serif; font-size: 36px; font-weight: 400; color: #2C1A0E; }
  .pd-section-title em { font-style: italic; color: #B8862A; }

  .pd-tabs { display: flex; justify-content: center; gap: 0; margin-bottom: 40px; border-bottom: 1px solid #E8DDD0; max-width: 600px; margin-left: auto; margin-right: auto; }
  .pd-tab { flex: 1; padding: 14px 32px; background: none; border: none; font-family: 'Jost', sans-serif; font-size: 11px; font-weight: 500; letter-spacing: 2px; text-transform: uppercase; color: #9E8875; cursor: pointer; position: relative; transition: color 0.2s; }
  .pd-tab::after { content: ''; position: absolute; bottom: -1px; left: 0; right: 0; height: 2px; background: #B8862A; transform: scaleX(0); transition: transform 0.25s ease; }
  .pd-tab.active { color: #2C1A0E; }
  .pd-tab.active::after { transform: scaleX(1); }
  .pd-tab:hover { color: #B8862A; }

  .pd-content { max-width: 1000px; margin: 0 auto; padding: 0 40px; }

  .pd-accordion { border: 1px solid #E8DDD0; border-radius: 3px; background: #fff; overflow: hidden; margin-bottom: 10px; }
  .pd-accordion-head { display: flex; align-items: center; justify-content: space-between; padding: 16px 22px; cursor: pointer; transition: background 0.15s; user-select: none; }
  .pd-accordion-head:hover { background: #FBF6EE; }
  .pd-accordion-title { font-size: 11px; font-weight: 600; letter-spacing: 2px; text-transform: uppercase; color: #3D2B1A; }
  .pd-accordion-chevron { color: #B8862A; transition: transform 0.3s ease; flex-shrink: 0; }
  .pd-accordion-chevron.open { transform: rotate(180deg); }
  .pd-accordion-body { overflow: hidden; max-height: 0; transition: max-height 0.35s ease, padding 0.35s ease; padding: 0 22px; }
  .pd-accordion-body.open { max-height: 700px; padding: 4px 22px 22px; }

  .pd-detail-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: 20px; text-align: center; }
  .pd-detail-value { font-family: 'Cormorant Garamond', serif; font-size: 22px; font-weight: 400; color: #2C1A0E; display: block; margin-bottom: 3px; line-height: 1.2; }
  .pd-detail-label { font-size: 11px; color: #9E8875; letter-spacing: 0.5px; }
  .pd-desc-text { font-size: 14px; color: #6B5744; line-height: 1.75; font-weight: 300; white-space: pre-line; }
  .pd-desc-text + .pd-detail-grid, .pd-detail-grid + .pd-desc-text { margin-top: 18px; }

  .pd-price-table { width: 100%; border-collapse: collapse; }
  .pd-price-table thead tr { background: #FBF6EE; border-bottom: 2px solid #E8DDD0; }
  .pd-price-table th { padding: 12px 16px; text-align: left; font-size: 10px; font-weight: 600; letter-spacing: 2px; text-transform: uppercase; color: #9E8875; }
  .pd-price-table th:last-child { text-align: right; }
  .pd-price-table tbody tr { border-bottom: 1px solid #F0E8DC; transition: background 0.15s; }
  .pd-price-table tbody tr:hover { background: #FBF9F5; }
  .pd-price-table td { padding: 14px 16px; font-size: 13px; color: #4A3728; }
  .pd-price-table td:last-child { text-align: right; font-weight: 500; }
  .pd-price-table td.green { color: #2e7d32; }
  .pd-price-sub { font-size: 11px; color: #B0A090; display: block; margin-top: 2px; }
  .pd-price-total { display: flex; justify-content: space-between; align-items: center; padding: 16px 16px; background: #2C1A0E; border-radius: 0 0 3px 3px; margin-top: 0; }
  .pd-price-total-label { font-size: 11px; font-weight: 600; letter-spacing: 2px; text-transform: uppercase; color: #D4AF6A; }
  .pd-price-total-value { font-family: 'Cormorant Garamond', serif; font-size: 26px; font-weight: 400; color: #E8C96A; }

  .pd-sticky { position: fixed; bottom: 0; left: 0; right: 0; background: #2C1A0E; border-top: 2px solid #B8862A; padding: 14px 40px; display: flex; align-items: center; justify-content: space-between; z-index: 40; gap: 20px; }
  .pd-sticky-info { display: flex; align-items: center; gap: 28px; }
  .pd-sticky-price { font-family: 'Cormorant Garamond', serif; font-size: 28px; font-weight: 400; color: #FFFDF9; }
  .pd-sticky-meta { font-size: 12px; color: #9E8875; display: flex; flex-direction: column; gap: 2px; }
  .pd-sticky-meta strong { color: #C8B89A; font-weight: 500; }
  .pd-sticky-btn { display: flex; align-items: center; gap: 9px; background: #B8862A; color: #FFFDF9; border: none; padding: 13px 32px; font-family: 'Jost', sans-serif; font-size: 11px; font-weight: 500; letter-spacing: 2.5px; text-transform: uppercase; cursor: pointer; transition: background 0.2s; flex-shrink: 0; }
  .pd-sticky-btn:hover { background: #D4AF6A; color: #2C1A0E; }
  .pd-sticky-btn:disabled { background: #6B5744; color: #C8B89A; cursor: not-allowed; }
  @media (max-width: 600px) {
    .pd-sticky { padding: 12px 16px; }
    .pd-sticky-meta { display: none; }
    .pd-content { padding: 0 16px; }
  }
`;

const Accordion = ({ title, children, defaultOpen = false }) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="pd-accordion">
      <div className="pd-accordion-head" onClick={() => setOpen(!open)}>
        <span className="pd-accordion-title">{title}</span>
        <ChevronDown
          size={18}
          className={`pd-accordion-chevron${open ? " open" : ""}`}
        />
      </div>
      <div className={`pd-accordion-body${open ? " open" : ""}`}>
        {children}
      </div>
    </div>
  );
};

const inr = (n) => `₹ ${Math.round(Number(n) || 0).toLocaleString("en-IN")}`;
const has = (v) => v !== undefined && v !== null && v !== "" && v !== "None";

const ProductDetails = ({ product }) => {
  const [tab, setTab] = useState("details");

  const p = product || {};
  console.log("ProductDetails:", p);
  const current = p.price?.current || 0;
  const original = p.price?.original || 0;
  const savings = original > current ? original - current : 0;
  const gstPct = p.tax?.gstPercent;
  const gst = has(gstPct) ? Math.round((current * gstPct) / 100) : 0;
  const grandTotal = current + gst;

  const inStock =
    p.inventory?.inStock !== false && (p.inventory?.quantity ?? 1) > 0;
  const { addItem } = useCart();
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);

  const needsSize = (p.variants?.sizes?.length || 0) > 1;
  const needsColor = (p.variants?.colors?.length || 0) > 1;

  const btnLabel = !inStock
    ? "Out of Stock"
    : needsSize && needsColor
      ? "Select Size & Colour"
      : needsSize
        ? "Select Size"
        : needsColor
          ? "Select Colour"
          : adding
            ? "Adding..."
            : added
              ? "Added ✓"
              : "Add to Bag";

  const handleStickyClick = async () => {
    if (needsSize || needsColor) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (!localStorage.getItem("manas_token")) {
      alert("Login required");
      return;
    }
    try {
      setAdding(true);
      await addItem(p._id, 1);
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    } catch (err) {
      console.error(err);
      alert("Failed to add to cart");
    } finally {
      setAdding(false);
    }
  };

  /* ── Product details sections (khaali fields apne aap hat jaate hain) ── */
  const returnsText =
    p.returnPolicy?.returnable === false
      ? "Non-returnable"
      : p.returnPolicy?.returnWindowDays
        ? `${p.returnPolicy.returnWindowDays} days`
        : "Easy returns";

  const sections = [
    {
      title: "MATERIAL DETAILS",
      data: [
        { value: p.material, label: "Base Material" },
        { value: p.plating, label: "Plating / Finish" },
        { value: p.stoneType, label: "Stone / Bead" },
        p.antiTarnish && { value: "Yes", label: "Anti-Tarnish" },
        p.nickelFree && { value: "Yes", label: "Nickel Free" },
      ],
    },
    p.pieces > 1 && {
      title: "SET DETAILS",
      data: [{ value: p.pieces, label: "Pieces in Set" }],
      text: p.piecesList ? `Includes: ${p.piecesList}` : "",
    },
    {
      title: "GENERAL DETAILS",
      data: [
        { value: p.category, label: "Product Type" },
        { value: (p.style || []).join(", "), label: "Style" },
        { value: (p.variants?.colors || []).join(", "), label: "Colours" },
        { value: (p.variants?.sizes || []).join(", "), label: "Sizes" },
        { value: returnsText, label: "Returns" },
        { value: p.sku, label: "SKU" },
      ],
    },
    has(p.careInstructions) && {
      title: "CARE INSTRUCTIONS",
      data: [],
      text: p.careInstructions,
    },
    has(p.description) && {
      title: "DESCRIPTION",
      data: [],
      text: p.description,
    },
  ]
    .filter(Boolean)
    .map((s) => ({ ...s, data: s.data.filter((d) => d && has(d.value)) }))
    .filter((s) => s.data.length > 0 || s.text);

  /* ── Price breakup ── */
  const priceRows = [
    original > current && { name: "MRP", value: inr(original) },
    savings > 0 && {
      name: "Discount",
      sub: p.price?.discountPercent ? `${p.price.discountPercent}% off` : "",
      value: `− ${inr(savings)}`,
      green: true,
    },
    { name: "Selling Price", value: inr(current) },
    {
      name: has(gstPct) ? `GST @ ${gstPct}%` : "GST",
      sub: p.tax?.hsn ? `HSN ${p.tax.hsn}` : "",
      value: has(gstPct) ? inr(gst) : "At checkout",
    },
  ].filter(Boolean);

  return (
    <>
      <style>{styles}</style>
      <div className="pd-root">
        <div className="pd-gold-line" />

        <div className="pd-section-head">
          <span className="pd-section-tag">Complete Information</span>
          <h2 className="pd-section-title">
            Product <em>Details</em>
          </h2>
        </div>

        <div className="pd-tabs">
          <button
            className={`pd-tab${tab === "details" ? " active" : ""}`}
            onClick={() => setTab("details")}
          >
            Product Details
          </button>
          <button
            className={`pd-tab${tab === "price" ? " active" : ""}`}
            onClick={() => setTab("price")}
          >
            Price Breakup
          </button>
        </div>

        <div className="pd-content">
          {tab === "details" && (
            <div>
              {sections.map((section, i) => (
                <Accordion
                  key={section.title}
                  title={section.title}
                  defaultOpen={i === 0}
                >
                  {section.data.length > 0 && (
                    <div className="pd-detail-grid">
                      {section.data.map((item, j) => (
                        <div key={j}>
                          <span className="pd-detail-value">{item.value}</span>
                          <span className="pd-detail-label">{item.label}</span>
                        </div>
                      ))}
                    </div>
                  )}
                  {section.text && (
                    <p className="pd-desc-text">{section.text}</p>
                  )}
                </Accordion>
              ))}
            </div>
          )}

          {tab === "price" && (
            <div className="pd-accordion" style={{ overflow: "hidden" }}>
              <table className="pd-price-table">
                <thead>
                  <tr>
                    <th>Component</th>
                    <th>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {priceRows.map((row, i) => (
                    <tr key={i}>
                      <td>
                        <strong
                          style={{
                            display: "block",
                            color: "#2C1A0E",
                            fontWeight: 500,
                          }}
                        >
                          {row.name}
                        </strong>
                        {row.sub && (
                          <span className="pd-price-sub">{row.sub}</span>
                        )}
                      </td>
                      <td className={row.green ? "green" : ""}>{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="pd-price-total">
                <span className="pd-price-total-label">
                  {has(gstPct)
                    ? "Grand Total (incl. GST)"
                    : "Price (GST extra)"}
                </span>
                <span className="pd-price-total-value">{inr(grandTotal)}</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── Sticky bottom bar ── */}
      <div className="pd-sticky">
        <div className="pd-sticky-info">
          <span className="pd-sticky-price">{inr(current)}</span>
          <div className="pd-sticky-meta">
            {has(p.material) && (
              <span>
                Material: <strong>{p.material}</strong>
              </span>
            )}
            {has(p.plating) && (
              <span>
                Plating: <strong>{p.plating}</strong>
              </span>
            )}
          </div>
          <div className="pd-sticky-meta">
            {has(p.stoneType) && (
              <span>
                Stone: <strong>{p.stoneType}</strong>
              </span>
            )}
            {p.pieces > 1 && (
              <span>
                Set of: <strong>{p.pieces}</strong>
              </span>
            )}
          </div>
        </div>
        {/* Size/colour upar ProductInfo mein chunne hain, isliye ye button wahan le jaata hai */}
        {/* <button
          className="pd-sticky-btn"
          disabled={!inStock}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <ShoppingBag size={14} /> {inStock ? "Choose Options" : "Out of Stock"}
        </button> */}
        <button
          className="pd-sticky-btn"
          disabled={!inStock || adding}
          onClick={handleStickyClick}
        >
          <ShoppingBag size={14} /> {btnLabel}
        </button>
      </div>
    </>
  );
};

export default ProductDetails;
