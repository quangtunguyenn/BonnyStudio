import { Motion } from "@/components/providers/Motion";
import { About } from "@/components/sections/About";
import { Booking } from "@/components/sections/Booking";
import { Branches } from "@/components/sections/Branches";
import { Concepts } from "@/components/sections/Concepts";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { Pricing } from "@/components/sections/Pricing";
import { Process } from "@/components/sections/Process";
import { Reasons } from "@/components/sections/Reasons";
import { Season } from "@/components/sections/Season";
import { Steps } from "@/components/sections/Steps";
import { Wall } from "@/components/sections/Wall";
import { season } from "@/data/site";

export default function Home() {
  return (
    <>
      <Hero />
      {season.active && <Season />}
      <About />
      <Steps />
      <Concepts />
      <Reasons />
      <Wall />
      <Process />
      <Pricing />
      <Faq />
      <Booking />
      <Branches />
      <Motion />
    </>
  );
}
