import Banner from "@/components/Banner";
import Features from "@/components/Features";
import Gallery from "@/components/Gallery";
import Newsletter from "@/components/Newsletter";
import RecentEvents from "@/components/RecentEvents";

export default function HomePage() {
  return (
    <main>
      <Banner />
      <Features />
      <RecentEvents />
      <Gallery />
      <Newsletter />
    </main>
  );
}