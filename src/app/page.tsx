import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Portfolio } from "@/components/Portfolio";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { Clients } from "@/components/Clients";
import { Contact } from "@/components/Contact";
import { PageLoader } from "@/components/PageLoader";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background text-white">
      <PageLoader />
      <Navbar />
      <Hero />
      <Portfolio />
      <About />
      <Services />
      <Clients />
      <Contact />
    </main>
  );
}

