"use client";

import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";

import { Navbar } from "@/components/Navbar";
import { ParticleCanvas } from "@/components/ParticleCanvas";
import { ScrollProgress } from "@/components/ScrollProgress";
import { TechnicalBackdrop } from "@/components/TechnicalBackdrop";
import { Hero } from "@/components/Hero";
import { About } from "@/components/sections/About";
import { Stats } from "@/components/sections/Stats";
import { Team } from "@/components/sections/Team";
import { Gallery } from "@/components/sections/Gallery";
import { Values } from "@/components/sections/Values";
import { Sponsors } from "@/components/sections/Sponsors";
import { Contact } from "@/components/sections/Contact";
import { CarShowcase } from "@/components/sections/CarShowcase";
import { Footer } from "@/components/Footer";
import { CallButton } from "@/components/CallButton";

const CONTACT_PHONE = "+91 88008 92673";
const CONTACT_EMAIL = "apex.accelerator7@gmail.com";

export function Experience() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
  }, []);

  return (
    <div className="relative min-h-screen bg-carbon text-highlight">
      <ScrollProgress />
      <Navbar />
      <ParticleCanvas />
      <TechnicalBackdrop />

      <main className="relative z-[2]">
        <Hero />
        <CarShowcase />
        <About />
        <Stats />
        <Gallery />
        <Team />
        <Values />
        <Sponsors />
        <Contact />
      </main>

      <Footer phone={CONTACT_PHONE} email={CONTACT_EMAIL} />
      <CallButton phone={CONTACT_PHONE} />
    </div>
  );
}
