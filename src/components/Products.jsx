import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./products.css";

gsap.registerPlugin(ScrollTrigger);

const products = [
  {
    id: "bun",
    name: "BUN",
    subtitle: "Soft, fresh and delicious",
    description:
      "Golden on the outside, soft on the inside. A little goodness in every bite.",
    image: "/products/bun.webp",
    arrowTarget: [0.3997, 0.8789],
  },
  {
    id: "rusk",
    name: "RUSK",
    subtitle: "Crispy and perfectly baked",
    description:
      "Golden, crunchy and delicious. Made for your everyday tea-time moments.",
    image: "/products/rusk.webp",
    arrowTarget: [0.5286, 0.8789],
  },
  {
    id: "bread",
    name: "BREAD",
    subtitle: "Freshness in every slice",
    description:
      "Soft, fluffy and freshly baked to bring goodness to every meal.",
    image: "/products/bread.webp",
    arrowTarget: [0.3945, 0.8789],
  },
  {
    id: "samoon",
    name: "SAMOON",
    subtitle: "Delicious and aromatic",
    description:
      "Aromatic and delicious, perfect for your morning cup of coffee.",
    image: "/products/samoon.webp",
    arrowTarget: [0.4115, 0.8789],
  },
  {
    id: "chapati",
    name: "CHAPATI",
    subtitle: "Traditional and flavorful",
    description: "Authentic and delicious, perfect for your traditional meals.",
    image: "/products/chapati.webp",
    arrowTarget: [0.5195, 0.8789],
  },
  {
    id: "wheat-bread",
    name: "WHEAT BREAD",
    subtitle: "Wholesome in every slice",
    description:
      "Soft, hearty wheat bread, freshly baked for your everyday meals.",
    image: "/products/wheat-bread.webp",
    arrowTarget: [0.4232, 0.9102],
  },
];

const defaultArrowLine = "M90 52 C80 12 42 4 8 30";
const defaultArrowHead = "M13 18 L8 30 L21 29";

function ProductArrow({ target }) {
  return (
    <svg
      className="product-arrow"
      viewBox="0 0 100 65"
      fill="none"
      aria-hidden="true"
      data-target-x={target[0]}
      data-target-y={target[1]}
    >
      <path
        className="arrow-line"
        d={defaultArrowLine}
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      <path
        className="arrow-head"
        d={defaultArrowHead}
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Product() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let arrowsInitialized = false;
    const updateArrowGeometry = () => {
      const mobile = window.matchMedia("(max-width: 650px)").matches;
      const slides = Array.from(section.querySelectorAll(".product-slide"));

      slides.forEach((slide) => {
        const svg = slide.querySelector(".product-arrow");
        const line = slide.querySelector(".arrow-line");
        const head = slide.querySelector(".arrow-head");

        if (!mobile) {
          svg.style.removeProperty("left");
          svg.style.removeProperty("top");
          svg.style.removeProperty("width");
          svg.style.removeProperty("height");
          svg.setAttribute("viewBox", "0 0 100 65");
          svg.removeAttribute("preserveAspectRatio");
          line.setAttribute("d", defaultArrowLine);
          head.setAttribute("d", defaultArrowHead);
          return;
        }

        const image = slide.querySelector(".product-image img");
        const title = slide.querySelector(".product-info h2");
        const text = title?.firstChild;
        if (!image?.naturalWidth || !image.naturalHeight || !title || !text) {
          return;
        }

        const targetXRatio = Number(svg.dataset.targetX);
        const targetYRatio = Number(svg.dataset.targetY);
        const imageRect = image.getBoundingClientRect();
        const titleRect = title.getBoundingClientRect();
        if (
          !Number.isFinite(targetXRatio) ||
          !Number.isFinite(targetYRatio) ||
          !imageRect.width ||
          !imageRect.height
        ) {
          return;
        }

        const scale = Math.min(
          imageRect.width / image.naturalWidth,
          imageRect.height / image.naturalHeight
        );
        const renderedWidth = image.naturalWidth * scale;
        const renderedHeight = image.naturalHeight * scale;
        const contentLeft = imageRect.left + (imageRect.width - renderedWidth) / 2;
        const contentTop = imageRect.top + (imageRect.height - renderedHeight) / 2;
        const targetX = contentLeft + renderedWidth * targetXRatio;
        const targetY = contentTop + renderedHeight * targetYRatio;

        const textRange = document.createRange();
        textRange.selectNodeContents(text);
        const textRect = textRange.getBoundingClientRect();
        const info = slide.querySelector(".product-info");
        const infoOffsetX = Number(gsap.getProperty(info, "x")) || 0;
        const titleLeft = titleRect.left - infoOffsetX;
        const tailX = textRect.right - infoOffsetX;
        const left = targetX - titleLeft;
        const width = tailX - targetX;
        const top = targetY - titleRect.top;
        const height = textRect.bottom - targetY;
        if (width <= 0 || height <= 0) return;

        svg.style.left = `${left}px`;
        svg.style.top = `${top}px`;
        svg.style.width = `${width}px`;
        svg.style.height = `${height}px`;
        svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
        svg.setAttribute("preserveAspectRatio", "none");
        line.setAttribute(
          "d",
          `M ${width} ${height} C ${width} ${height * 0.55}, ${width * 0.7} 0, 0 0`
        );
        head.setAttribute("d", "M 13 0 L 0 0 L 0 13");
      });

      if (arrowsInitialized) {
        slides.forEach((slide, index) => {
          slide
            .querySelectorAll(".arrow-line, .arrow-head")
            .forEach((path) => {
              const previousLength = Number.parseFloat(
                path.style.strokeDasharray
              );
              const previousOffset = Number.parseFloat(
                path.style.strokeDashoffset
              );
              const length = path.getTotalLength();
              const progress =
                Number.isFinite(previousLength) &&
                previousLength > 0 &&
                Number.isFinite(previousOffset)
                  ? 1 - previousOffset / previousLength
                  : index === 0
                    ? 1
                    : 0;

              gsap.set(path, {
                strokeDasharray: length,
                strokeDashoffset: length * (1 - progress),
              });
            });
        });
      }
    };

    const ctx = gsap.context(() => {
      const slides = gsap.utils.toArray(".product-slide");
      const infos = gsap.utils.toArray(".product-info");
      const images = slides.map((slide) =>
        slide.querySelector(".product-image")
      );

      // Number of scroll transitions (6 products = 5 transitions)
      const steps = slides.length - 1;

      const distance = () => {
        const stage = section.querySelector(".product-stage");
        return (stage?.offsetHeight || window.innerHeight) * 0.85;
      };

      // Initial state: first product visible, the rest waiting below
      gsap.set(slides, { y: (i) => (i === 0 ? 0 : distance()) });

      gsap.set(images, { autoAlpha: 0 });
      gsap.set(images[0], { autoAlpha: 1 });

      gsap.set(infos, { autoAlpha: 0, x: 25 });
      gsap.set(infos[0], { autoAlpha: 1, x: 0 });

      updateArrowGeometry();

      // Prepare arrow animations
      slides.forEach((slide, index) => {
        const paths = slide.querySelectorAll(".arrow-line, .arrow-head");

        paths.forEach((path) => {
          const length = path.getTotalLength();

          gsap.set(path, {
            strokeDasharray: length,
            strokeDashoffset: index === 0 ? 0 : length,
          });
        });
      });
      arrowsInitialized = true;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${window.innerHeight * steps}`,
          pin: true,
          scrub: 0.7,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          snap: {
            snapTo: 1 / steps,
            duration: { min: 0.2, max: 0.45 },
            ease: "power2.inOut",
          },
        },
      });

      // One transition for each pair of neighbouring products
      for (let i = 1; i < slides.length; i++) {
        const at = i - 1;

        // Current product moves up and out
        tl.fromTo(
          slides[i - 1],
          { y: 0 },
          {
            y: () => -distance(),
            duration: 1,
            ease: "none",
            immediateRender: false,
          },
          at
        );

        // Next product moves in from below
        tl.fromTo(
          slides[i],
          { y: () => distance() },
          { y: 0, duration: 1, ease: "none", immediateRender: false },
          at
        );

        tl.to(images[i - 1], { autoAlpha: 0, duration: 0.08 }, at + 0.2);
        tl.to(images[i], { autoAlpha: 1, duration: 0.08 }, at + 0.28);

        tl.to(infos[i - 1], { autoAlpha: 0, x: 25, duration: 0.08 }, at + 0.2);
        tl.to(
          infos[i],
          { autoAlpha: 1, x: 0, duration: 0.12, ease: "power2.out" },
          at + 0.28
        );

        tl.to(
          slides[i].querySelectorAll(".arrow-line, .arrow-head"),
          {
            strokeDashoffset: 0,
            duration: 0.4,
            stagger: 0.06,
            ease: "power2.out",
          },
          at + 0.28
        );
      }

      // Badges pop in one by one
      gsap.from(".product-features li", {
        opacity: 0,
        y: 24,
        duration: 0.6,
        stagger: 0.15,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: section,
          start: "top 60%",
          once: true,
        },
      });

      // Heading entrance
      gsap.from(".product-heading", {
        opacity: 0,
        x: -25,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          once: true,
        },
      });
    }, section);

    const images = Array.from(section.querySelectorAll(".product-image img"));
    images.forEach((image) =>
      image.addEventListener("load", updateArrowGeometry)
    );
    window.addEventListener("resize", updateArrowGeometry);

    const resizeObserver =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(updateArrowGeometry);
    section
      .querySelectorAll(".product-info h2, .product-image img")
      .forEach((element) => resizeObserver?.observe(element));

    return () => {
      images.forEach((image) =>
        image.removeEventListener("load", updateArrowGeometry)
      );
      window.removeEventListener("resize", updateArrowGeometry);
      resizeObserver?.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    <section className="product-section" id="products" ref={sectionRef}>
      <div className="product-stage">
        {/* LEFT HEADING */}
        <div className="product-heading">
          <h1>
            TASTE THE
            <br />
            DIFFERENCE.
          </h1>

          <p>Freshly Baked, Freshly Made.</p>

          <ul className="product-features">
            <li>
              <svg viewBox="0 0 48 48" aria-hidden="true">
                <path d="M40 8C22 8 10 17 10 29c0 6 4 10 10 10 14 0 20-14 20-31Z" />
                <path d="M7 43 30 20" />
              </svg>
              <strong>100%</strong>
              <span>Natural</span>
            </li>
            <li>
              <svg viewBox="0 0 48 48" aria-hidden="true">
                <circle cx="24" cy="19" r="14" />
                <circle cx="24" cy="19" r="9" />
                <path d="m20 19 3 3 6-6" />
                <path d="m15 30-4 13 7-2 4 5 2-13m9-3 4 13-7-2-4 5-2-13" />
              </svg>
              <strong>Premium</strong>
              <span>Quality</span>
            </li>
            <li>
              <svg viewBox="0 0 48 48" aria-hidden="true">
                <path d="M24 41S6 30 6 18c0-6 4-10 9.500-10 4 0 7 2.500 8.500 6 1.500-3.500 4.500-6 8.500-6C38 8 42 12 42 18c0 12-18 23-18 23Z" />
              </svg>
              <strong>Healthy</strong>
              <span>&amp; Nutritious</span>
            </li>
          </ul>
        </div>

        {/* PRODUCT SHOWCASE */}
        <div className="product-track">
          {products.map((product) => (
            <div className="product-slide" key={product.id}>
              <div className={`product-image ${product.id}-image`}>
                <img
                  src={product.image}
                  alt={product.name}
                  draggable="false"
                />
              </div>

              <div className="product-info">
                <h2>
                  {product.name}
                  <ProductArrow target={product.arrowTarget} />
                </h2>
                <h3>{product.subtitle}</h3>
                <p>{product.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}