import MainElements from "./HomeChildren/MainElements/MainElements";
import ChurchVision from "./HomeChildren/ChurchVision/ChurchVision";
import AboutPaster from "./HomeChildren/AboutPastor/AboutPastor";
import AboutChurch from "./HomeChildren/AboutChurch/AboutChurch";
import ChurchIntro from "./HomeChildren/ChurchIntro/ChurchIntro";
import NewBeliever from "./HomeChildren/NewBeliever/NewBeliver";

const HomeScreen = () => {
  return (
    <main id="home" className="overflow-hidden bg-[#f4f3f0] text-[#141414] dark:bg-[#1b1b1b] dark:text-[#f4f3f0]">
      <MainElements />
      <ChurchIntro />
      <NewBeliever />
      <ChurchVision />
      <AboutPaster />
      <AboutChurch /> 
    </main>
  )
}

export default HomeScreen;