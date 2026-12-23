import { notFound } from "next/navigation";
import ProductImages from "../../../components/product/ProductImages";
import ProductInfo from "../../../components/product/ProductInfo";
import ProductDetails from "../../../components/product/ProductDetails";
import RelatedProducts from "../../../components/product/RelatedProducts";
import api from "@/lib/api";

const pageStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Jost:wght@300;400;500&display=swap');
  .pp-root { background: #FAF6F0; min-height: 100vh; }
  .pp-breadcrumb {
    max-width: 1400px; margin: 0 auto;
    padding: 18px 40px 0;
    font-family: 'Jost', sans-serif;
    font-size: 11px; letter-spacing: 1px; color: #9E8875;
  }
  .pp-breadcrumb span { color: #B8862A; }
 .pp-top {
  max-width: 1200px;
  margin: 12px auto 0;
  padding: 24px 30px 40px;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 420px;
  gap: 35px;
  align-items: start;
  background: #fff;
}
  @media (max-width: 1100px) {
    .pp-top { grid-template-columns: 1fr 420px; gap: 32px; padding: 20px 24px 32px; }
  }
  @media (max-width: 900px) {
    .pp-top { grid-template-columns: 1fr; padding: 16px; gap: 24px; }
    .pp-breadcrumb { padding: 16px 16px 0; }
  }
`;

const ProductPage = async ({ params }) => {
  const { slug } = await params;

  let product;
  try {
    ({ product } = await api.product.getOne(slug));
  } catch {
    notFound();
  }
  if (!product) notFound();

  return (
    <>
      <style>{pageStyles}</style>
      <div className="pp-root">
        <p className="pp-breadcrumb">
          Home / Jewellery / {product.category} / <span>{product.name}</span>
        </p>

        <div className="pp-top">
          <ProductImages images={product.images} />
          <ProductInfo product={product} />
        </div>

        <ProductDetails product={product} />
        <RelatedProducts key={product._id} category={product.category} currentId={product._id} />
      </div>
    </>
  );
};

export default ProductPage;