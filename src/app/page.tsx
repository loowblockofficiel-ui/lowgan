import Hero from "@/components/Hero";
import AudioPlayer from "@/components/AudioPlayer";
import Vault from "@/components/Vault";
import Journey from "@/components/Journey";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";

export default function Page() {
  return (
    <>
      <div className="fil" data-fil aria-hidden="true" />
      <main>
        <Hero />
        <AudioPlayer />
        <Vault />
        <Journey />
        <Contact />
      </main>
      <Footer />
      <Navigation />
    </>
  );
}
