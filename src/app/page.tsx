import Header from "@/components/layout/Header";
import Hero from "@/components/sections/Hero";
import FeaturedStory from "@/components/sections/FeaturedStory";
import Gallery from "@/components/sections/Gallery";
import Videos from "@/components/sections/Videos";
import About from "@/components/sections/About";
import UpcomingSlots from "@/components/sections/UpcomingSlots";
import Footer from "@/components/layout/Footer";
import FullBleedRule from "@/components/ui/FullBleedRule";
import ScrollProgressBar from "@/components/ui/ScrollProgressBar";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-bg-primary text-text-light">
      <ScrollProgressBar />
      <Header />
      <main className="flex-1">
        <Hero />
        <FullBleedRule />
        <FeaturedStory />
        <FullBleedRule />
        <Gallery />
        <FullBleedRule />
        <Videos />
        <FullBleedRule />
        <About />
        <FullBleedRule />
        <UpcomingSlots />
      </main>
      <FullBleedRule />
      <Footer />
    </div>
  );
}
