import { useEffect, useRef, useState } from "react";
import "./reviews.css";

// Add photos with  image: "/reviews/jj.jpg"  (square works best).
// Without an image, a glowing initial is shown instead.
// 6 reviews = 6 cards (positions a–f are set in the CSS).
const reviews = [
  {
    name: "JJ",
    role: "Verified customer",
    image: "",
    rating: 5,
    pos: "a",
    text: "Loved the experience, the ambience, decor and music topped with an excellent menu with a wide spread. Best of all, I loved the service, wonderful staff with genuine warmth and radiant smiles made the experience wholesome.",
  },
  {
    name: "Anita R.",
    role: "Family orders",
    image: "",
    rating: 5,
    pos: "b",
    text: "The bread is always fresh and the cakes taste homemade. We order for every family function now and nobody has ever been disappointed.",
  },
  {
    name: "Rahul M.",
    role: "Weekly regular",
    image: "",
    rating: 5,
    pos: "c",
    text: "Great quality and great packaging. The puffs and cookies reach us warm and crisp, and the team is always quick to help with special orders.",
  },
  {
    name: "Sneha K.",
    role: "Weekend breakfast",
    image: "",
    rating: 4,
    pos: "d",
    text: "My go-to place for weekend breakfast. The variety is wide, the prices are fair and the taste keeps me coming back.",
  },
  {
    name: "Fathima S.",
    role: "Tea-time snacks",
    image: "",
    rating: 5,
    pos: "e",
    text: "The rusk is crunchy and not too sweet, exactly like we grew up with. The buns are soft even the next morning.",
  },
  {
    name: "Adish",
    role: "Verified customer",
    image: "",
    rating: 5,
    pos: "f", // centre card
    text: "Absolutely loved the rusk! It's perfectly crunchy, fresh, and has just the right amount of sweetness. Makes every tea-time special. Definitely a favourite in our home!",
  },
];

function Stars({ rating }) {
  return (
    <div className="or-stars" role="img" aria-label={`${rating} out of 5 stars`}>
      {[0, 1, 2, 3, 4].map((n) => (
        <svg key={n} viewBox="0 0 24 24" className={n < rating ? "or-star is-on" : "or-star"} aria-hidden="true">
          <path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.3l-5.9 3.2 1.2-6.5L2.5 9.4l6.6-.9L12 2.5z" />
        </svg>
      ))}
    </div>
  );
}

function Avatar({ r }) {
  return (
    <div className="or-avatar">
      {r.image ? <img src={r.image} alt={r.name} loading="lazy" /> : <b>{r.name.charAt(0)}</b>}
    </div>
  );
}

function Mitten({ flip = false }) {
  // Wheat ear icon (class names kept so the CSS still applies)
  const grain = { fill: "#f2b84b", stroke: "#1c1c1c", strokeWidth: 2.2 };
  return (
    <svg className={flip ? "sn-mitten sn-mitten-b" : "sn-mitten"} viewBox="0 0 64 72" aria-hidden="true">
      <path d="M32 68V24" fill="none" stroke="#1c1c1c" strokeWidth="2.6" strokeLinecap="round" />
      <ellipse cx="32" cy="12" rx="5" ry="9" {...grain} />
      <ellipse cx="22" cy="26" rx="5" ry="9" transform="rotate(-28 22 26)" {...grain} />
      <ellipse cx="42" cy="26" rx="5" ry="9" transform="rotate(28 42 26)" {...grain} />
      <ellipse cx="22" cy="42" rx="5" ry="9" transform="rotate(-28 22 42)" {...grain} />
      <ellipse cx="42" cy="42" rx="5" ry="9" transform="rotate(28 42 42)" {...grain} />
    </svg>
  );
}

export default function Reviews({
  // heroImage = "/hero-bread.png",
  noteImage = "/special-note.jpg",
  noteImageAlt = "Our head baker smiling in the kitchen",
}) {
  // reviews panel reveal
  const panelRef = useRef(null);
  const [panelShown, setPanelShown] = useState(false);
  const [heroOk, setHeroOk] = useState(true);

  // special note reveal
  const noteRef = useRef(null);
  const [noteShown, setNoteShown] = useState(false);
  const [noteImgOk, setNoteImgOk] = useState(true);

  useEffect(() => {
    const watch = (el, onShow, threshold) => {
      if (!el || typeof IntersectionObserver === "undefined") {
        onShow();
        return () => {};
      }
      const io = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            onShow();
            io.disconnect();
          }
        },
        { threshold }
      );
      io.observe(el);
      return () => io.disconnect();
    };
    const offA = watch(panelRef.current, () => setPanelShown(true), 0.2);
    const offB = watch(noteRef.current, () => setNoteShown(true), 0.25);
    return () => {
      offA();
      offB();
    };
  }, []);

  return (
    <div className="onerich-flow">
      <section className="onerich-reviews" id="reviews">
        <div className="or-container">
          <div className={`or-panel${panelShown ? " is-in" : ""}`} ref={panelRef}>
            {/* soft warm glows (replace the purple jellyfish blobs) */}
            <span className="or-glow or-glow-l" aria-hidden="true" />
            <span className="or-glow or-glow-r" aria-hidden="true" />
            <span className="or-glow or-glow-c" aria-hidden="true" />

            <p className="or-tag">Customer reviews</p>

            <h2 className="or-title">
              <em>Loved</em> since the
              <br />
              <em>first warm bite</em>
            </h2>

            <div className="or-score">
              <strong>4.9</strong>
              <div>
                <Stars rating={5} />
                <span>from 1,200+ happy customers</span>
              </div>
            </div>

          
            {/* review cards */}
            <div className="or-cards">
              {reviews.map((r, i) => (
                <article className={`or-card or-pos-${r.pos}`} key={r.name} style={{ "--i": i }}>
                  <div className="or-card-float">
                    <header className="or-card-head">
                      <Avatar r={r} />
                      <div>
                        <h3 className="or-name">{r.name}</h3>
                        <p className="or-role">{r.role}</p>
                      </div>
                    </header>
                    <Stars rating={r.rating} />
                    <p className="or-text">“{r.text}”</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== Promo banner: photo band with wavy edges ===== */}
      <section className="onerich-promo" id="promo">
        <div className="op-band">
          <svg className="op-wave op-wave-top" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
            <path className="op-fill" d="M0 0 L1440 0 L1440 40 C1200 80 1000 20 760 44 C520 68 300 90 0 50 Z" />
            <path className="op-line" d="M0 50 C300 90 520 68 760 44 C1000 20 1200 80 1440 40" />
            <path className="op-line op-line-2" d="M0 58 C300 96 520 76 760 52 C1000 28 1200 88 1440 48" />
          </svg>

          <div className="op-container">
            <div className="op-content">
              <h2 className="op-title">
                Crunch in <em>every cup</em> of tea.
              </h2>
              <p className="op-text">
                Our rusk is baked slow and golden, with simple ingredients and
                no added fuss. Dip it, share it, or enjoy it on its own. Fresh
                from our kitchen to your breakfast table.
              </p>
              <a href="#packages" className="op-btn">
                Explore our rusk
              </a>
            </div>
          </div>

          <svg className="op-wave op-wave-bottom" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
            <path className="op-fill" d="M0 90 L1440 90 L1440 50 C1200 10 1000 70 760 46 C520 22 300 0 0 40 Z" />
            <path className="op-line" d="M0 40 C300 0 520 22 760 46 C1000 70 1200 10 1440 50" />
            <path className="op-line op-line-2" d="M0 32 C300 -8 520 14 760 38 C1000 62 1200 2 1440 42" />
          </svg>
        </div>
      </section>

      
    </div>
  );
}