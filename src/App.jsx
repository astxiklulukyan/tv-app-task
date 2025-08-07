import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "@fontsource/tajawal";
import "@fontsource/tajawal/700.css";
import { useState, useEffect } from "react";

import data from "./data.json";
import Sidebar from "./components/sidebar/Sidebar";
import FeaturedVideo from "./components/featuredVideo/FeaturedVideo";
import TrendingCarousel from "./components/trendingCarousel/TrendingCarousel";

const MAX_COUNT = 50;

const App = () => {
  const { Featured, TendingNow } = data;
  const [hovered, setHovered] = useState(false);
  const [featured, setFeatured] = useState(Featured);
  const [trending, setTrending] = useState([]);

  useEffect(() => {
    const lastSeenId = sessionStorage.getItem("lastSeenId");
    let trendings = [...TendingNow];

    trendings.sort(
      (a, b) => new Date(b.Date).getTime() - new Date(a.Date).getTime()
    );

    if (lastSeenId) {
      const lastSeenMovie = trendings.find((m) => String(m.Id) === lastSeenId);
      const rest = trendings.filter((m) => String(m.Id) !== lastSeenId);

      if (lastSeenMovie) {
        trendings = [lastSeenMovie, ...rest];
        setFeatured(lastSeenMovie);
      }
    }

    setTrending(trendings.slice(0, MAX_COUNT));
    // console.log(trendings.slice(0, MAX_COUNT));
  }, []);

  const handleSelect = (item) => {
    setFeatured(item);
    sessionStorage.setItem("lastSeenId", item.Id);
  };

  return (
    <div className="w-full h-screen flex relative">
      <div
        className="fixed inset-0 z-60 pointer-events-none transition-opacity duration-300"
        style={{
          backgroundColor: hovered ? "rgba(0, 0, 0, 0.85)" : "unset",
          opacity: hovered ? 1 : 0,
        }}
      />

      {/* Sidebar */}
      <Sidebar hovered={hovered} setHovered={setHovered} />

      {/* Main Content */}
      <main className="flex-1 pl-[157px] w-[calc(100%-157px)]">
        {/* Featured section */}
        <FeaturedVideo data={featured} />

        {/* Trending now section */}
        <TrendingCarousel
          movies={trending.slice(0, 50)}
          onSelect={handleSelect}
        />
      </main>
    </div>
  );
};

export default App;
