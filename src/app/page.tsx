import About from "@/components/About";
import Contact from "@/components/Contact";
import Process from "@/components/Process";
import SelectedWork from "@/components/SelectedWork";
import MoreAbout from "@/components/MoreAbout";
import Hero from "../components/Hero";

export default function Page() {
  return (
    <>
      <Hero />
      <About />
      <MoreAbout />
      <SelectedWork />
      <Process />
      <Contact />
    </>
  );
}
