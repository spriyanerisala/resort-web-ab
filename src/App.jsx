
import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Introduction from "./components/Introduction";
import Architecture from "./components/Architecture";
import Villas from "./components/Villas";
import Experience from "./components/Experience";
import Destination from "./components/Destination";
import Footer from "./components/Footer";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {

      const mm = gsap.matchMedia();

      // HERO: Cinematic entrance
      const hero = gsap.timeline({
        defaults: { ease: "power4.out" },
      });

      hero
        .from(".hero-overline", {
          opacity: 0,
          y: 25,
          duration: 1,
        })
        .from(".hero-heading", {
          opacity: 0,
          y: 100,
          duration: 1.5,
        }, "-=0.5")
        .from(".hero-description", {
          opacity: 0,
          y: 30,
          duration: 1,
        }, "-=0.8")
        .from(".hero-link", {
          opacity: 0,
          y: 20,
          duration: 0.9,
        }, "-=0.6");

      // HERO: Background zoom
      gsap.to(".hero-bg", {
        scale: 1,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      // INTRODUCTION: Image and text
      gsap.from(".intro-heading > *", {
        y: 70,
        opacity: 0,
        duration: 1.1,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".intro-heading",
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.from(".intro-image", {
        y: 100,
        opacity: 0,
        duration: 1.4,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".intro-image",
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.from("#introduction .absolute", {
        scale: 0.8,
        opacity: 0,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: "#introduction",
          start: "top 60%",
          toggleActions: "play none none reverse",
        },
      });

      // ARCHITECTURE: Heading
      gsap.from(".architecture-heading", {
        y: 70,
        opacity: 0,
        duration: 1.2,
        scrollTrigger: {
          trigger: "#architecture",
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });

      // ARCHITECTURE: Horizontal gallery
      mm.add("(min-width: 769px)", () => {
        const gallery = document.querySelector(
          ".architecture-gallery"
        );

        if (!gallery) return;

        const distance = () =>
          Math.max(
            0,
            gallery.scrollWidth - window.innerWidth + 100
          );

        gsap.to(gallery, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: "#architecture",
            start: "top top",
            end: () => "+=" + distance(),
            scrub: 1,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
      });

      // VILLAS: Editorial reveals
      gsap.from(".villa-heading > *", {
        y: 65,
        opacity: 0,
        duration: 1.1,
        stagger: 0.2,
        scrollTrigger: {
          trigger: "#villas",
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.from(".villa-feature", {
        y: 90,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".villa-feature",
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.from(".villa-secondary", {
        y: 80,
        opacity: 0,
        duration: 1.1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".villa-secondary",
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      // EXPERIENCE: Image parallax
      gsap.to(".experience-background img", {
        yPercent: 18,
        ease: "none",
        scrollTrigger: {
          trigger: ".experience-section",
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.from(".experience-copy > *", {
        y: 65,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".experience-section",
          start: "top 65%",
          toggleActions: "play none none reverse",
        },
      });

      // DESTINATION
      gsap.from(".destination-copy > *", {
        x: -65,
        opacity: 0,
        duration: 1.1,
        stagger: 0.15,
        scrollTrigger: {
          trigger: "#destination",
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.from(".destination-image", {
        x: 70,
        opacity: 0,
        duration: 1.2,
        scrollTrigger: {
          trigger: ".destination-image",
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      // FOOTER
      gsap.from(".footer-heading > *", {
        y: 80,
        opacity: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#contact",
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });

      requestAnimationFrame(() => ScrollTrigger.refresh());

      return () => mm.revert();
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Introduction />
        <Architecture />
        <Villas />
        <Experience />
        <Destination />
      </main>

      <Footer />
    </>
  );
}
