import Hero from "@/components/Hero";

export default function Home() {
  return (
    // <main className="relative bg-black flex justify-center items-center flex-col overflow-hidden mx-auto sm:px-10 px-5">
    <main className="relative bg-black/96 flex items-center justify-center flex-col overflow-hidden  sm:px-10 px-5">
      <div className="max-w-7xl w-full">
        <Hero />
      </div>
    </main>
  );
}
