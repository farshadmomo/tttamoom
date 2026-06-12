import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CustomBuilder from "./CustomBuilder";

export const metadata = {
  title: "Build Yours — tttamoom",
  description:
    "Design your own framed minifig: pick the hat, colors, and tile palette. We build it by hand and ship in 7 working days.",
};

export default function CustomPage() {
  return (
    <>
      <Navbar />
      <main className="studs min-h-dvh px-5 pb-24 pt-32 sm:px-10 lg:px-16">
        <CustomBuilder />
      </main>
      <Footer />
    </>
  );
}
