import Grid from "@/components/Grid";
import Hero from "@/components/Hero";
import { FloatingNav } from "@/components/ui/floating-navbar";

export default function Home() {
  return (
    // <main className="relative bg-black flex justify-center items-center flex-col overflow-hidden mx-auto sm:px-10 px-5">
    <main className="relative bg-black/96 flex items-center justify-center flex-col overflow-hidden  sm:px-10 px-5">
      <div className="max-w-7xl w-full">
        <FloatingNav navItems={[{ name: "Home", link: "/", icon: <></> }]} />
        <Hero />
        <Grid />
      </div>
    </main>
  );
}
