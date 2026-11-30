import Hero from "@/components/Hero";
import AudioPlayer from "@/components/AudioPlayer";
import Vault from "@/components/Vault";
import Journey from "@/components/Journey";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <>
      <main>
        <Hero />
        <AudioPlayer />
        <Vault />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
