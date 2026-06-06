import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Contributions from "@/components/Contributions";
import Story from "@/components/Story";
import Toolkit from "@/components/Toolkit";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Contributions />
        <Story />
        <Toolkit />
      </main>
      <Footer />
    </>
  );
}
