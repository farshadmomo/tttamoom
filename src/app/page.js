import Navbar from "@/components/Navbar";
import SmoothScroll from "@/components/SmoothScroll";
import Footer from "@/components/Footer";
import Hero from "@/components/sections/Hero";
import Marquee from "@/components/sections/Marquee";
import Anatomy from "@/components/sections/Anatomy";
import Categories from "@/components/sections/Categories";
import Featured from "@/components/sections/Featured";
import BuilderTeaser from "@/components/sections/BuilderTeaser";
import Clients from "@/components/sections/Clients";

export default function Home() {
  return (
    <>
      <Navbar />
      <SmoothScroll>
        <main>
          <Hero />
          <Marquee />
          <Anatomy />
          <Categories />
          <Marquee reverse />
          <Featured />
          <BuilderTeaser />
          <Clients />
        </main>
        <Footer />
      </SmoothScroll>
    </>
  );
}
