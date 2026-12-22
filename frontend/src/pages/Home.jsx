import Hero from "../Components/Hero";
import VideoSection from "../Components/VideoSection";
import PopularDishes from "../Components/PopularDishes";
import Reveal from "../Components/Reveal";

function Home() {
  return (
    <>
      <Reveal>
        <Hero />
      </Reveal>

      <Reveal>
        <VideoSection />
      </Reveal>

      <Reveal>
        <PopularDishes />
      </Reveal>
    </>
  );
}

export default Home;