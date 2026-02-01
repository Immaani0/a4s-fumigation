import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import About from "@/components/About";

export default function Home() {
  return (
    <main className="bg-black">
      <Header />
      <Hero />
      <Services />
      <About />
    </main>
  );
}
