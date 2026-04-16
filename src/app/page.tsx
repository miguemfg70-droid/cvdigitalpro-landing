import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import Gallery from "@/components/Gallery";
import HowItWorks from "@/components/HowItWorks";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import ContactForm from "@/components/ContactForm";

export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-950">
      <Hero />
      <Problem />
      <Gallery />
      <HowItWorks />
      <Pricing />
      <FAQ />
      <ContactForm />
      
      <footer className="py-8 bg-neutral-950 border-t border-white/5 text-center text-sm text-gray-500">
        <p>&copy; {new Date().getFullYear()} CV Digital Pro. Todos los derechos reservados.</p>
        <p className="mt-2 text-xs">Hecho en México.</p>
      </footer>
    </main>
  );
}
