
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./BunScrollAnimation.css";

gsap.registerPlugin(ScrollTrigger);
// stops jumping when the phone's address bar hides or shows
ScrollTrigger.config({ ignoreMobileResize: true });

const bgCanvas = document.createElement("canvas");
const fgCanvas = document.createElement("canvas");

function drawMobile(ctx, image, width, height) {
  // blurred background
  bgCanvas.width = 32;
  bgCanvas.height = Math.round((32 * height) / width);
  const bg = bgCanvas.getContext("2d");
  const s = Math.max(bgCanvas.width / image.width, bgCanvas.height / image.height);
  bg.drawImage(
    image,
    (bgCanvas.width - image.width * s) / 2,
    (bgCanvas.height - image.height * s) / 2,
    image.width * s,
    image.height * s
  );
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(bgCanvas, 0, 0, width, height);

  // sharp frame with faded top and bottom edges
  const w = width * 1.35; // bigger number = more zoom
  const h = (w * image.height) / image.width;
  fgCanvas.width = Math.round(w * 1.5);
  fgCanvas.height = Math.round(h * 1.5);
  const fg = fgCanvas.getContext("2d");
  fg.drawImage(image, 0, 0, fgCanvas.width, fgCanvas.height);

  const fade = fg.createLinearGradient(0, 0, 0, fgCanvas.height);
  fade.addColorStop(0, "rgba(0,0,0,0)");
  fade.addColorStop(0.18, "#000");
  fade.addColorStop(0.82, "#000");
  fade.addColorStop(1, "rgba(0,0,0,0)");
  fg.globalCompositeOperation = "destination-in";
  fg.fillStyle = fade;
  fg.fillRect(0, 0, fgCanvas.width, fgCanvas.height);

  ctx.drawImage(fgCanvas, (width - w) / 2, (height - h) * 0.4, w, h);
}

const TOTAL_FRAMES = 121;

function loadFrame(number) {
  return new Promise((resolve) => {
    const image = new Image();

    image.onload = async () => {
      try {
        if (image.decode) await image.decode();
      } catch { }

      resolve(image);
    };

    image.onerror = () => {
      console.error("Failed to load:", image.src);
      resolve(null);
    };

    image.src = `/frames/one%20rich2_${String(number).padStart(5, "0")}.webp`;
  });
}

export default function BunScrollAnimation() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const imagesRef = useRef([]);
  const drawFrameRef = useRef(null);
  const frameRef = useRef({ value: 0 });
  const rafRef = useRef(null);

  const [loaded, setLoaded] = useState(false);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function preloadFrames() {
      const frames = await Promise.all(
        Array.from({ length: TOTAL_FRAMES }, (_, index) =>
          loadFrame(index)
        )
      );

      if (cancelled) return;

      const availableFrames = frames.filter(Boolean);

      if (!availableFrames.length) {
        setLoadError(true);
        return;
      }

      imagesRef.current = availableFrames;
      setLoaded(true);
    }

    preloadFrames();

    return () => {
      cancelled = true;
    };
  }, []);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    const ctx = canvas.getContext("2d", {
      alpha: false,
      desynchronized: true,
    });

    if (!ctx) return;

    let resizeObserver;

    function drawFrame() {
      const images = imagesRef.current;
      if (!images.length) return;

      const imageIndex = Math.max(
        0,
        Math.min(images.length - 1, Math.round(frameRef.current.value))
      );

      const image = images[imageIndex];

      if (!image) return;

      const width = canvas.clientWidth;
      const height = canvas.clientHeight;

      if (width < height) {
        drawMobile(ctx, image, width, height);
        return;
      }
      const imageRatio = image.width / image.height;
      const canvasRatio = width / height;

      let drawWidth;
      let drawHeight;

      if (imageRatio > canvasRatio) {
        drawHeight = height;
        drawWidth = height * imageRatio;
      } else {
        drawWidth = width;
        drawHeight = width / imageRatio;
      }

      const x = (width - drawWidth) / 2;
      const y = (height - drawHeight) / 2;

      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(image, x, y, drawWidth, drawHeight);
    }

    drawFrameRef.current = drawFrame;

    function resizeCanvas() {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawFrame();
    }

    function requestDraw() {
      if (rafRef.current) return;

      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null;
        drawFrame();
      });
    }

    resizeObserver = new ResizeObserver(resizeCanvas);
    resizeObserver.observe(canvas);

    resizeCanvas();

    const animationContext = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${Math.max(window.innerHeight, section.offsetHeight) * 3}`,
          scrub: 0.5,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Bun frame animation
      timeline.to(
        frameRef.current,
        {
          value: TOTAL_FRAMES - 1,
          duration: 1,
          ease: "none",
          onUpdate: requestDraw,
        },
        0
      );

      // Three text scenes only
      timeline.to({}, { duration: 0.2 }, 1);      // Where each scroll stops

      const stages = [
        {
          selector: ".bun-copy-one",
          enter: 0.03,
          exit: 0.29,
          direction: "left",
        },
        {
          selector: ".bun-copy-two",
          enter: 0.36,
          exit: 0.62,
          direction: "left",
        },
        {
          selector: ".bun-copy-three",
          enter: 0.69,
          exit: 1,
          direction: "right",
        },
      ];

      stages.forEach((stage) => {
        const copy = section.querySelector(stage.selector);
        if (!copy) return;

        const inner = copy.querySelector(".bun-copy-inner");
        const line = copy.querySelector(".bun-copy-line");
        const label = copy.querySelector(".bun-copy-label");
        const title = copy.querySelector(".bun-copy-title");
        const description = copy.querySelector(
          ".bun-copy-description"
        );
        const button = copy.querySelector(".bun-explore");

        const offset = window.matchMedia("(max-width: 768px)").matches ? 12 : 35;
        const movement = stage.direction === "right" ? offset : -offset;

        gsap.set(copy, { autoAlpha: 0 });

        if (inner) {
          gsap.set(inner, { x: movement, y: 18 });
        }

        if (line) {
          gsap.set(line, {
            scaleX: 0,
            transformOrigin:
              stage.direction === "right"
                ? "right center"
                : "left center",
          });
        }

        if (label) {
          gsap.set(label, {
            clipPath: "inset(0 100% 0 0)",
            y: 8,
          });
        }

        if (title) {
          gsap.set(title, {
            clipPath: "inset(100% 0 0 0)",
            y: 22,
          });
        }

        if (description) {
          gsap.set(description, {
            clipPath: "inset(100% 0 0 0)",
            y: 14,
          });
        }

        if (button) {
          gsap.set(button, {
            autoAlpha: 0,
            y: 12,
          });
        }

        // Entrance
        timeline.to(
          copy,
          {
            autoAlpha: 1,
            duration: 0.015,
          },
          stage.enter
        );

        if (inner) {
          timeline.to(
            inner,
            {
              x: 0,
              y: 0,
              duration: 0.1,
              ease: "power3.out",
            },
            stage.enter
          );
        }

        if (line) {
          timeline.to(
            line,
            {
              scaleX: 1,
              duration: 0.045,
              ease: "power4.out",
            },
            stage.enter + 0.015
          );
        }

        if (label) {
          timeline.to(
            label,
            {
              clipPath: "inset(0 0% 0 0)",
              y: 0,
              duration: 0.055,
              ease: "power2.out",
            },
            stage.enter + 0.04
          );
        }

        if (title) {
          timeline.to(
            title,
            {
              clipPath: "inset(0 0 0% 0)",
              y: 0,
              duration: 0.085,
              ease: "power3.out",
            },
            stage.enter + 0.075
          );
        }

        if (description) {
          timeline.to(
            description,
            {
              clipPath: "inset(0 0 0% 0)",
              y: 0,
              duration: 0.065,
              ease: "power2.out",
            },
            stage.enter + 0.14
          );
        }

        if (button) {
          timeline.to(
            button,
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.06,
              ease: "power2.out",
            },
            stage.enter + 0.21
          );
        }

        // Exit
        if (stage.exit < 1) {
          if (line) {
            timeline.to(
              line,
              {
                scaleX: 0,
                duration: 0.045,
                ease: "power3.in",
              },
              stage.exit
            );
          }

          if (inner) {
            timeline.to(
              inner,
              {
                y: -14,
                x: -movement * 0.35,
                duration: 0.055,
                ease: "power2.in",
              },
              stage.exit + 0.015
            );
          }

          timeline.to(
            copy,
            {
              autoAlpha: 0,
              duration: 0.035,
            },
            stage.exit + 0.045
          );
        }
      });
    }, section);

    return () => {
      animationContext.revert();

      if (resizeObserver) resizeObserver.disconnect();
      drawFrameRef.current = null;

      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (loaded) drawFrameRef.current?.();
  }, [loaded]);

  return (
    <section className="bun-scroll-section" ref={sectionRef}>
      <canvas ref={canvasRef} className="bun-scroll-canvas" />

      {!loadError && (
        <div
          className={`bun-loading bun-loading-logo${loaded ? " is-loaded" : ""}`}
          aria-hidden="true"
        >
          <img src="/logo.ico" alt="" />
        </div>
      )}

      {loadError && (
        <div className="bun-loading">
          <span>Unable to load the baking animation.</span>
        </div>
      )}

      <div className="bun-story-copy">

        {/* SCENE 1 - CENTER */}
        <div className="bun-copy bun-copy-one">
          <div className="bun-copy-inner">
            <span className="bun-copy-label">
              THE ART OF BAKING
            </span>

            <div className="bun-copy-line" />

            <h2 className="bun-copy-title">
              GOOD THINGS
              <br />
              TAKE TIME.
            </h2>

            <p className="bun-copy-description">
              Every great bake begins with patience, care and
              the finest ingredients.
            </p>
          </div>
        </div>

        {/* SCENE 2 - LEFT */}
        <div className="bun-copy bun-copy-two">
          <div className="bun-copy-inner">
            <span className="bun-copy-label">
              CRAFTED WITH PASSION
            </span>

            <div className="bun-copy-line" />

            <h2 className="bun-copy-title">
              MADE WITH CARE.
              <br />
              BAKED WITH FIRE.
            </h2>

            <p className="bun-copy-description">
              A little heat, a little magic, and the perfect
              golden transformation.
            </p>
          </div>
        </div>

        {/* SCENE 3 - RIGHT - FINAL TEXT */}
        <div className="bun-copy bun-copy-three">
          <div className="bun-copy-inner">
            <span className="bun-copy-label">
              FRESHLY BAKED FOR YOU
            </span>

            <div className="bun-copy-line" />

            <h2 className="bun-copy-title">
              MADE TO
              <br />
              BE SAVOURED.
            </h2>

            <p className="bun-copy-description">
              Discover the goodness of freshly baked favourites,
              made with care every day.
            </p>

            <a href="#menu" className="bun-explore">
              EXPLORE OUR MENU
              <span>↗</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
