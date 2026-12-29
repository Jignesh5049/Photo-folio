import Header from "@/components/layout/Header";
import Hero from "@/components/sections/Hero";
import Gallery from "@/components/sections/Gallery";
import Videos from "@/components/sections/Videos";
import UpcomingSlots from "@/components/sections/UpcomingSlots";
import Footer from "@/components/layout/Footer";
import FullBleedRule from "@/components/ui/FullBleedRule";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-bg-primary text-text-light">
      <Header />
      <main className="flex-1">
        <Hero />
        <FullBleedRule />
        <Gallery />
        <FullBleedRule />
        <Videos />
        <FullBleedRule />
        <UpcomingSlots />
      </main>
      <FullBleedRule />
      <Footer />
    </div>
  );
}
