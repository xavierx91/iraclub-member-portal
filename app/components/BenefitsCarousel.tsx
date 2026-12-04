"use client";

import { useRef } from "react";

import { benefits } from "./benefits-data";

export default function BenefitsCarousel() {
  const carouselRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    const carousel = carouselRef.current;

    if (!carousel) {
      return;
    }

    const card =
      carousel.querySelector<HTMLElement>(".pro-benefit-card");

    const scrollAmount = card
      ? card.offsetWidth + 24
      : carousel.clientWidth * 0.8;

    carousel.scrollBy({
      left:
        direction === "left"
          ? -scrollAmount
          : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <div className="pro-benefit-carousel-wrap">
      {/* LEFT ARROW */}
      <button
        type="button"
        className="pro-carousel-arrow pro-carousel-arrow-left"
        onClick={() => scroll("left")}
        aria-label="Previous member benefits"
      >
        &lsaquo;
      </button>

      {/* BENEFIT CARDS */}
      <div
        ref={carouselRef}
        className="pro-benefit-carousel"
      >
        {benefits.map((benefit) => (
          <article
            className="pro-benefit-card"
            key={benefit.name}
          >
            <div className="pro-benefit-logo">
              <img
                src={benefit.logo}
                alt={benefit.name}
              />
            </div>

            <h3>{benefit.offer}</h3>

            <p>{benefit.description}</p>

            <a
              className="pro-access-link"
              href={benefit.href}
            >
              Access &rarr;
            </a>
          </article>
        ))}
      </div>

      {/* RIGHT ARROW */}
      <button
        type="button"
        className="pro-carousel-arrow pro-carousel-arrow-right"
        onClick={() => scroll("right")}
        aria-label="Next member benefits"
      >
        &rsaquo;
      </button>
    </div>
  );
}
