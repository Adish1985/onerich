import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./footer.css";

gsap.registerPlugin(ScrollTrigger);

// ===== Your details =====
const contact = {
    phone: "+91 7593 860550",
    email: "info@onerich.co.in",
    address: "P.O Box 676553, Marakkara, Kadampuzha, Malappuram Dt, Kerala",
    instagram: "https://www.instagram.com/onerichpremiumfoods",
};

const explore = [
    { label: "About", href: "#about" },
    { label: "Products", href: "#products" },
    { label: "Reviews", href: "#reviews" },
    { label: "Contact", href: "#contact" },
];

const products = ["Bun", "Rusk", "Bread"];

// ===== Small inline icons =====
const icons = {
    pin: (
        <>
            <path d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11z" />
            <circle cx="12" cy="10" r="2.5" />
        </>
    ),
    phone: (
        <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
    ),
    mail: (
        <>
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <path d="m22 7-10 6L2 7" />
        </>
    ),
    insta: (
        <>
            <rect x="2" y="2" width="20" height="20" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
        </>
    ),
    up: <path d="M12 19V5M5 12l7-7 7 7" />,
};

function Icon({ name }) {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            {icons[name]}
        </svg>
    );
}

export default function Footer() {
    const footerRef = useRef(null);

    useLayoutEffect(() => {
        const footer = footerRef.current;
        const behind = footer?.previousElementSibling; // the Reviews section
        if (!footer || !behind) return;

        const ctx = gsap.context(() => {
            ScrollTrigger.create({
                trigger: behind,
                start: "bottom bottom",
                end: () =>
                    `+=${Math.max(
                        0,
                        footer.offsetHeight + parseFloat(getComputedStyle(footer).marginTop || 0)
                    ) + 200}`, // +200: stay pinned at the very bottom
                pin: behind,
                pinSpacing: false,
                anticipatePin: 1,
                invalidateOnRefresh: true,
                refreshPriority: -1,
            });
        });

        ScrollTrigger.sort();
        const refresh = () => ScrollTrigger.refresh();
        const t = setTimeout(refresh, 400);
        window.addEventListener("load", refresh);

        return () => {
            clearTimeout(t);
            window.removeEventListener("load", refresh);
            ctx.revert();
        };
    }, []);

    return (
        <footer className="onerich-footer" id="contact" ref={footerRef}>
            {/* solid sheet with the wave / drip / droplet top edge */}
            <div className="of-bg" aria-hidden="true" />

            <div className="of-inner">
                <div className="of-grid">
                    <div className="of-brand">
                        <div className="footer-logo">
                            <img src="/logo.ico" alt="Onerich" />
                        </div>                  <p>
                            Freshly baked, freshly made. Buns, rusk and bread for your
                            everyday moments.
                        </p>
                        <div className="of-actions">
                            <a
                                className="of-btn of-btn--gold"
                                href={`tel:${contact.phone.replace(/\s/g, "")}`}
                            >
                                <Icon name="phone" /> Call us
                            </a>
                            <a
                                className="of-btn of-btn--ghost"
                                href={contact.instagram}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <Icon name="insta" /> Instagram
                            </a>
                        </div>
                    </div>

                    <nav aria-label="Footer">
                        <h3>Explore</h3>
                        <ul className="of-links">
                            {explore.map((item) => (
                                <li key={item.label}>
                                    <a href={item.href}>{item.label}</a>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div>
                        <h3>Our Products</h3>
                        <ul className="of-links">
                            {products.map((name) => (
                                <li key={name}>
                                    <a href="#products">{name}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <address>
                        <h3>Contact Us</h3>
                        <ul className="of-contact">
                            <li>
                                <span className="of-icon"><Icon name="pin" /></span>
                                <span className="of-text">{contact.address}</span>
                            </li>
                            <li>
                                <span className="of-icon"><Icon name="phone" /></span>
                                <span className="of-text">
                                    Tel:{" "}
                                    <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>
                                        {contact.phone}
                                    </a>
                                </span>
                            </li>
                            <li>
                                <span className="of-icon"><Icon name="mail" /></span>
                                <span className="of-text">
                                    Email:{" "}
                                    <a href={`mailto:${contact.email}`}>{contact.email}</a>
                                </span>
                            </li>
                            <li>
                                <span className="of-icon"><Icon name="insta" /></span>
                                <span className="of-text">
                                    <a
                                        href={contact.instagram}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        @onerichpremiumfoods
                                    </a>
                                </span>
                            </li>
                        </ul>
                    </address>
                </div>

                <div className="of-bottom">
                    <p>
                        © 2024 Onerich. All Rights Reserved<span>|</span>Powered By Iconify
                    </p>
                    <a
                        className="of-top"
                        href="#top"
                        aria-label="Back to top"
                        onClick={(e) => {
                            e.preventDefault();
                            window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                    >
                        <Icon name="up" />
                    </a>
                </div>
            </div>

            {/* big text under everything */}
            <p className="of-watermark" aria-hidden="true">One Rich</p>
        </footer>
    );
}