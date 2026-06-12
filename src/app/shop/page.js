import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ShopClient from "./ShopClient";

export const metadata = {
  title: "Shop — tttamoom",
  description: "Every framed minifig in the tttamoom collection. Filter by universe.",
};

export default function ShopPage() {
  return (
    <>
      <Navbar />
      <main className="studs min-h-dvh px-5 pb-24 pt-32 sm:px-10 lg:px-16">
        <Suspense>
          <ShopClient />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
