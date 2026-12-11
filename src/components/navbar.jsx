import { useEffect, useRef } from "react";
import "./navbar.css";

function Navbar() {
  const headerRef = useRef(null);

  useEffect(() => {
    const aboutSection = document.getElementById("about");
    const header = headerRef.current;
    if (!aboutSection || !header) return;

    let lastScrollY = window.scrollY;
    let wasPastAboutStart = false;

    const updateVisibility = () => {
      const currentScrollY = window.scrollY;
      const aboutStart =
        aboutSection.getBoundingClientRect().top + currentScrollY;
      const isPastAboutStart = currentScrollY >= aboutStart - 2;
      let isVisible = header.classList.contains("is-visible");

      if (!isPastAboutStart) {
        isVisible = false;
      } else if (!wasPastAboutStart || currentScrollY < lastScrollY) {
        isVisible = true;
      } else if (currentScrollY > lastScrollY) {
        isVisible = false;
      }

      header.classList.toggle("is-visible", isVisible);
      header.setAttribute("aria-hidden", String(!isVisible));
      lastScrollY = currentScrollY;
      wasPastAboutStart = isPastAboutStart;
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  return (
    <header
      ref={headerRef}
      className="hero-header"
      aria-hidden="true"
    >
      <a className="hero-brand" href="/" aria-label="Onerich home">
        <img className="brand-logo" src="/logo.ico" alt="" />
      </a>
      <nav className="hero-nav" aria-label="Main navigation">
        <a href="#about">Our philosophy</a>
        <a href="#packages">The bakery</a>
        <a href="#products">Our menu</a>
      </nav>
      <a className="hero-header-cta" href="#products">
        Explore menu
      </a>
    </header>
  )
}

export default Navbar
