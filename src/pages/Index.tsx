import FloatingHero from "@/components/sections/FloatingHero";
import OpenLetter from "@/components/sections/OpenLetter";
import RedThread from "@/components/sections/RedThread";
import HorizontalJourney from "@/components/sections/HorizontalJourney";
import DraggableCanvas from "@/components/sections/DraggableCanvas";
import WordsGallery from "@/components/sections/WordsGallery";
import SecretEnvelopes from "@/components/sections/SecretEnvelopes";
import Soundtrack from "@/components/sections/Soundtrack";
import FutureAwaits from "@/components/sections/FutureAwaits";
import GrandFinale from "@/components/sections/GrandFinale";

const Index = () => {
  return (
    <main className="overflow-x-hidden">
      <FloatingHero />
      <OpenLetter />
      <RedThread />
      <HorizontalJourney />
      <DraggableCanvas />
      <WordsGallery />
      <SecretEnvelopes />
      <Soundtrack />
      <FutureAwaits />
      <GrandFinale />
    </main>
  );
};

export default Index;
