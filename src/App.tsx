import { AnimatePresence } from "framer-motion";
import { useState } from "react";
import Culture from "./components/Culture";
import Festivals from "./components/Festivals";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Iconic from "./components/Iconic";
import Legacy from "./components/Legacy";
import Marquee from "./components/Marquee";
import Navbar from "./components/Navbar";
import Preloader from "./components/Preloader";
import Regions from "./components/Regions";
import SeasonExplorer from "./components/SeasonExplorer";

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <main className="bg-ink font-body">
      <div className="grain" />

      <AnimatePresence>
        {loading && <Preloader onDone={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <>
          <Navbar />
          <Hero />
          <Marquee />
          <Legacy />
          <Iconic />
          <Regions />
          <SeasonExplorer />
          <Culture />
          <Festivals />
          <Footer />
        </>
      )}
    </main>
  );
}
