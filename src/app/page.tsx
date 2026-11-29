import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { HomeIndex } from "@/components/HomeIndex";
import { Nav } from "@/components/Nav";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <HomeIndex />
      </main>
      <Footer />
    </>
  );
}
