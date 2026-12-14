"use client";

import { useRef } from "react";
import SmoothScroll from "@/components/SmoothScroll";
import PauseOffscreen from "@/components/PauseOffscreen";
import Cursor from "@/components/Cursor";
import Birds from "@/components/Birds";
import Atmosphere from "@/components/Atmosphere";
import DirectorMode from "@/components/DirectorMode";
import Intro from "@/components/Intro";
import ScrollRail from "@/components/ScrollRail";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Showreel from "@/components/Showreel";
import Services from "@/components/Services";
import Work from "@/components/Work";
import Ads from "@/components/Ads";
import Websites from "@/components/Websites";
import BuildAShot from "@/components/BuildAShot";
import About from "@/components/About";
import Why from "@/components/Why";
import Trust from "@/components/Trust";
import Process from "@/components/Process";
import Industries from "@/components/Industries";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { useReveal } from "@/lib/motion";

export default function Page() {
  const mainRef = useRef(null);
  useReveal(mainRef);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <SmoothScroll />
      {/* Pauses ambient CSS animation in sections that are off screen. */}
      <PauseOffscreen />
      <Intro />
      <Cursor />
      <ScrollRail />
      {/* Sky layer. Sits at z-index -1, behind every section. */}
      <Birds />
      {/* The cinematic atmosphere: dust and moving shadow behind the content,
          the travelling Paranti Light and lens effects over it. */}
      <Atmosphere />
      {/* The grain used to be a full-screen layer here, over the top of the
          page. It is part of the ground now — see "THE GROUND" in
          components.css — so it falls on the page rather than on the
          photographs and the buttons. */}
      {/* The scrolling vine: the Mughal skin's page border, down both sides.
          Renders nothing unless that skin is on — see app/mughal.css. */}
      <span className="vine vine--l" aria-hidden="true" />
      <span className="vine vine--r" aria-hidden="true" />
      {/* Four corner marks just inside the glass — the camera's finder
          bracketing the frame. See "THE VIEWFINDER" in components.css. */}
      <div className="viewfinder" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>
      {/* The molten edge: three sides of the window, drawn by the scroll
          itself. No JavaScript — see "LAVA EDGE" in globals.css. The left
          edge is left to the monopod rail. */}
      <div className="lava" aria-hidden="true">
        <span className="lava__seg lava__seg--top" />
        <span className="lava__seg lava__seg--right" />
        <span className="lava__seg lava__seg--bottom" />
        {/* The molten front. Separate from the trail so it travels as a round
            hot spot rather than being stretched along with it. */}
        <span className="lava__head lava__head--top">
          <i className="lava__drip" />
        </span>
        <span className="lava__head lava__head--right" />
        <span className="lava__head lava__head--bottom" />
      </div>
      {/* Renders nothing until the hero's viewfinder is pressed. */}
      <DirectorMode />

      <Nav />

      <main id="main" ref={mainRef}>
        <Hero />
        <Showreel />
        <Services />
        <Work />
        {/* Commercials, straight after the work they belong beside. */}
        <Ads />
        {/* The sites, after the films: WEBSITE DEVELOPMENT is one of the
            nine services and was the only one with nothing to show. */}
        <Websites />
        {/* You have seen the work; now build a frame of your own. */}
        <BuildAShot />
        <About />
        <Why />
        <Trust />
        <Process />
        <Industries />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
