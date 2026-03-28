import HomeSection from "@/components/sections/HomeSection";
import AboutMe from "@/components/sections/AboutMe";

export default function Home() {
  return (
    <main>
      <div id="inicio">
        <HomeSection />
      </div>
      <div id="sobre-mi">
        <AboutMe />
      </div>
    </main>
  );
}
