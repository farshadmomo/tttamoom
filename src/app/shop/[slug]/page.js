import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductClient from "./ProductClient";
import { PRODUCTS, getProduct, getCategory } from "@/lib/products";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  return {
    title: `${p.name} — tttamoom`,
    description: p.blurb,
  };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const category = getCategory(product.category);

  return (
    <>
      <Navbar />
      <main className="studs min-h-dvh px-5 pb-24 pt-32 sm:px-10 lg:px-16">
        <ProductClient product={product} category={category} />
      </main>
      <Footer />
    </>
  );
}
