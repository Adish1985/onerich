import { useEffect, useRef, useState } from "react";
import "./about.css";

const features = [
  {
    title: "Quality ingredients",
    description:
      "We choose ingredients carefully so every bite tastes as good as it should.",
    icon: (
      <path d="M12 3l2.6 5.3 5.9.9-4.2 4.1 1 5.8L12 16.4 6.7 19.1l1-5.8L3.5 9.2l5.9-.9L12 3z" />
    ),
  },
  {
    title: "Made with care",
    description:
      "Every product is prepared with attention to detail, from the first step to the last.",
    icon: (
      <path d="M12 20s-7-4.4-9-9.2C1.8 7.6 3.7 5 6.5 5c1.9 0 3.3 1 4.1 2.3h.8C12.2 6 13.6 5 15.5 5c2.8 0 4.7 2.6 3.5 5.8C19 15.6 12 20 12 20z" />
    ),
  },
  {
    title: "Fresh every day",
    description:
      "Bakery favourites that bring a little more flavour to your everyday moments.",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
  },
];

const stats = [
  { value: "25+", label: "Years of baking" },
  { value: "60+", label: "Fresh recipes" },
  { value: "10k+", label: "Happy customers" },
];

// ───────────────────────────────────────────────────────────
// Edit your packages here.
// front = photo of the front of the pack, back = photo of the back.
// Put the images in  public/packages/  (transparent PNG works best).
// To add a package, copy one { ... } block and change the name and photos.
// ───────────────────────────────────────────────────────────
const packages = [
  {
    name: "Milk Rusk",
    description: "Light, crisp and gently sweet, baked slowly for a golden crunch. A classic partner for your morning chai.",
    color: "#1473a6",
    bg: "#dcedf7",
    badge: "BESTSELLER",
    front: "/packages/milk-rusk-front.webp",
    back: "/packages/milk-rusk-back.webp",
  },
  {
    name: "Coffee Rusk",
    description: "Baked with rich coffee flavour for a bold, aromatic crunch. Made for dunking in a hot cup of tea or coffee.",
    color: "#5a2f1b",
    bg: "#f0e2d8",
    badge: "",
    front: "/packages/coffee-rusk-front.webp",
    back: "/packages/coffee-rusk-back.webp",
  },
  {
    name: "Garlic Rusk",
    description: "Savoury garlic and herbs baked into a golden, crunchy rusk. A flavourful tea-time snack with a little spice.",
    color: "#80780f",
    bg: "#f6f3cf",
    badge: "",
    front: "/packages/garlic-rusk-front.webp",
    back: "/packages/garlic-rusk-back.webp",
  },
  {
    name: "Elachi Rusk",
    description: "Fragrant cardamom baked into every crisp, golden slice. Pure comfort with your evening tea.",
    color: "#1f5c32",
    bg: "#deeee0",
    badge: "",
    front: "/packages/elachi-rusk-front.webp",
    back: "/packages/elachi-rusk-back.webp",
  },
  {
    name: "Milk Bun",
    description: "Soft, fluffy and lightly sweet, made with fresh milk. Baked every day and perfect for any time of day.",
    color: "#d4622a",
    bg: "#fbe3d3",
    badge: "",
    front: "/packages/milk-bun-front.webp",
    back: "/packages/milk-bun-back.webp",
  },
  {
    name: "Coffee Bun",
    description: "A soft, pillowy bun with a smooth coffee flavour. A little treat that goes well with tea or coffee.",
    color: "#2f6fb5",
    bg: "#e3ebf7",
    badge: "NEW",
    front: "/packages/coffee-bun-front.webp",
    back: "/packages/coffee-bun-back.webp",
  },
  {
    name: "coconut Bun",
    description: "Soft bun filled with sweet, juicy coconut. Freshly baked, full of flavour and loved by kids and adults.",
    color: "#d4622a",
    bg: "#fbe3d3",
    badge: "",
    front: "/packages/coconut-bun-front.webp",
    back: "/packages/coconut-bun-back.webp",
  }
];

// Click or tap a card: back image. Click again: front image.
function PackCard({ color, children }) {
  const [showBack, setShowBack] = useState(false);
  return (
    <article
      className={`ob-pk-card ${showBack ? "is-back" : ""}`}
      style={{ "--c": color }}
      role="button"
      tabIndex={0}
      aria-pressed={showBack}
      onClick={() => setShowBack(!showBack)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setShowBack(!showBack);
        }
      }}
    >
      {children}
    </article>
  );
}

// Shows the photo; if the file is missing, shows a dashed hint instead.
function Pic({ src, alt, className, eager }) {
  const [ok, setOk] = useState(true);
  if (!ok) {
    return <div className={`ob-pk-img ob-pk-empty ${className}`}>Add {src}</div>;
  }
  return (
    <img
      className={`ob-pk-img ${className}`}
      src={src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      draggable="false"
      onError={() => setOk(false)}
    />
  );
}

export default function About({
  imageSrc = "/shef.webp",
  imageAlt = "Freshly baked Onerich products served on a plate",
  // ownerName = "Adam Smith",
  // ownerRole = "Head chef & founder, Onerich",
}) {
  const rowRef = useRef(null);
  const thumbRef = useRef(null);

  // Custom slim scroll indicator (moves with transform only, so it stays smooth)
  useEffect(() => {
    const row = rowRef.current;
    const thumb = thumbRef.current;
    if (!row || !thumb) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = row.scrollWidth - row.clientWidth;
      const ratio = row.clientWidth / row.scrollWidth;
      const progress = max > 0 ? row.scrollLeft / max : 0;
      thumb.style.width = `${Math.max(ratio, 0.12) * 100}%`;
      thumb.style.transform = `translateX(${progress * (1 / Math.max(ratio, 0.12) - 1) * 100}%)`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    row.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      row.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);


  // Drag with the mouse to scroll (touch and trackpad already scroll natively)
  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    let down = false;
    let moved = false;
    let startX = 0;
    let startLeft = 0;

    const onDown = (e) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      down = true;
      moved = false;
      startX = e.clientX;
      startLeft = row.scrollLeft;
    };
    const onMove = (e) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 5) {
        moved = true;
        row.classList.add("is-dragging");
      }
      if (moved) row.scrollLeft = startLeft - dx;
    };
    const onUp = () => {
      down = false;
      row.classList.remove("is-dragging");
    };
    // a drag should not flip the card
    const onClick = (e) => {
      if (moved) {
        e.stopPropagation();
        e.preventDefault();
        moved = false;
      }
    };

    row.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    row.addEventListener("click", onClick, true);
    return () => {
      row.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      row.removeEventListener("click", onClick, true);
    };
  }, []);


// Smooth automatic package scrolling
useEffect(() => {
  const row = rowRef.current;
  if (!row) return;

  let animationFrame;
  let isPaused = false;
  let lastTime = 0;

  const speed = 25; // pixels per second (increase for faster scrolling)

  const animate = (time) => {
    if (!lastTime) lastTime = time;

    const delta = Math.min((time - lastTime) / 1000, 0.05);
    lastTime = time;

    if (!isPaused && row.scrollWidth > row.clientWidth) {
      row.scrollLeft += speed * delta;

      // Restart smoothly when reaching the end
      if (row.scrollLeft + row.clientWidth >= row.scrollWidth - 1) {
        row.scrollLeft = 0;
      }
    }

    animationFrame = requestAnimationFrame(animate);
  };

  animationFrame = requestAnimationFrame(animate);

  const pause = () => {
    isPaused = true;
  };

  const resume = () => {
    isPaused = false;
    lastTime = 0;
  };

  row.addEventListener("mouseenter", pause);
  row.addEventListener("mouseleave", resume);
  row.addEventListener("touchstart", pause, { passive: true });
  row.addEventListener("touchend", resume, { passive: true });

  return () => {
    cancelAnimationFrame(animationFrame);
    row.removeEventListener("mouseenter", pause);
    row.removeEventListener("mouseleave", resume);
    row.removeEventListener("touchstart", pause);
    row.removeEventListener("touchend", resume);
  };
}, []);

  return (
    <section className="onerich-about" id="about">
      <div className="ob-container">
        <header className="ob-hero">
          <h1 className="ob-hero-title">About Us</h1>
        </header>

        <div className="ob-main">
          {/* Bakery image */}
          <div className="ob-visual">
            <img
              src={imageSrc}
              alt={imageAlt}
              className="ob-bakery-image"
              loading="lazy"
            />
          </div>

          {/* Story side */}
          <div className="ob-copy">
            <p className="ob-tag">About Onerich</p>
            <h2 className="ob-title">Our story</h2>
            <p className="ob-subtitle">Good food is better when it’s shared</p>
            <p className="ob-text">
              At Onerich, we believe the simplest moments are often the most
              memorable. A morning breakfast, a family gathering or a quick
              snack in between — our bakery favourites are made to be part of
              it all.
            </p>
            <p className="ob-text">
              With a passion for quality, flavour and freshness, we bring you
              products that make everyday moments a little more special.
            </p>

         
            <div className="ob-actions">
              <a href="#products" className="ob-btn ob-btn-primary">
                Explore our products
              </a>
              <a href="#contact" className="ob-btn ob-btn-ghost">
                Get in touch
              </a>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="ob-stats">
          {stats.map((s) => (
            <div className="ob-stat" key={s.label}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>

        {/* Features */}
        <div className="ob-features">
          {features.map((item) => (
            <article className="ob-card" key={item.title}>
              <div className="ob-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  {item.icon}
                </svg>
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
        {/* Packages: hover a pack to see its back */}
        <div className="ob-packages" id="packages">
          <header className="ob-pk-head">
            <h2 className="ob-pk-title">Our Bestsellers</h2>
            <p className="ob-pk-lead">Freshly baked favourites, loved at every breakfast table.</p>
          </header>

          <div className="ob-pk-grid" ref={rowRef}>
            {packages.map((p, i) => {
              return (
                <PackCard key={p.name} color={p.color}>
                  <div className="ob-pk-media" style={{ background: p.bg }}>
                    {p.badge && <span className="ob-pk-badge">{p.badge}</span>}

                    <Pic src={p.front} alt={`${p.name} – front of pack`} className="ob-pk-front" eager={i < 5} />
                    <Pic src={p.back} alt={`${p.name} – back of pack`} className="ob-pk-back" />

                  </div>

                  <div className="ob-pk-info">
                    <h3 className="ob-pk-name">{p.name}</h3>
                    <p className="ob-pk-desc">{p.description}</p>
                  </div>
                </PackCard>
              );
            })}
          </div>

         
        </div>
      </div>
    </section>
  );
}