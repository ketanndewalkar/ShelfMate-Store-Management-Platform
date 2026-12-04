import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import shelfmateLogo from "../assets/shelfmate-logo.png";

/**
 * Shared ShelfMate brand mark using the custom ShelfMate logo asset.
 */
export const BrandLogo = ({ dark = false, to = "/", size = "md" }) => {
  const iconBox =
    size === "sm" ? "w-7 h-7 rounded-lg" : "w-8 h-8 rounded-[10px]";
  const textSize = size === "sm" ? "text-base" : "text-[17px]";

  const content = (
    <span className="group inline-flex items-center gap-2.5 select-none">
      <span
        className={`${iconBox} flex items-center justify-center shrink-0 overflow-hidden transition-transform duration-200 group-hover:scale-105 ${
          dark ? "bg-white p-1 shadow-xs" : ""
        }`}
      >
        <img
          src={shelfmateLogo}
          alt="ShelfMate logo"
          className="w-full h-full object-contain"
        />
      </span>
      <span
        className={`${textSize} font-bold tracking-[-0.02em] transition-colors ${
          dark ? "text-white" : "text-[#111318]"
        }`}
      >
        ShelfMate
      </span>
    </span>
  );

  if (!to) return content;

  return (
    <Link to={to} className="inline-flex items-center focus:outline-none">
      {content}
    </Link>
  );
};

/**
 * Signature dark pill CTA with circular white arrow badge and subtle arrow-glide micro-interaction.
 */
export const DarkArrowButton = ({
  children,
  onClick,
  type = "button",
  disabled = false,
  className = "",
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`group shelfmate-press inline-flex items-center justify-center gap-3 rounded-full bg-[#14161D] hover:bg-[#232632] text-white text-[13px] font-medium pl-5 pr-2 py-2 shadow-[0_8px_20px_-6px_rgba(17,19,24,0.35)] hover:shadow-[0_12px_24px_-6px_rgba(17,19,24,0.42)] cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${className}`}
    >
      <span>{children}</span>
      <span className="w-6 h-6 rounded-full bg-white text-[#14161D] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:translate-x-0.5">
        <svg
          viewBox="0 0 16 16"
          fill="none"
          className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3.5 8h9" />
          <path d="M8.5 4l4 4-4 4" />
        </svg>
      </span>
    </button>
  );
};

/**
 * Crisp 5-star display using the reference warm amber gold (#F5B700).
 */
export const StarRow = ({ rating = 5, size = "md" }) => {
  const filledCount = Math.max(0, Math.min(5, Math.round(Number(rating) || 0)));
  const sizeClass =
    size === "lg"
      ? "text-xl gap-1"
      : size === "sm"
      ? "text-xs gap-0.5"
      : "text-sm gap-0.5";

  return (
    <span className={`inline-flex items-center ${sizeClass}`} aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((index) => (
        <span
          key={index}
          className={index <= filledCount ? "text-[#F5B700]" : "text-[#E2E4EC]"}
        >
          ★
        </span>
      ))}
    </span>
  );
};

/**
 * Pastel square icon badge matching the hero KPI tiles in the reference UI.
 */
export const PastelIconBadge = ({ variant = "purple", children, size = "md" }) => {
  const palette = {
    amber: "bg-[#FFF4E5] text-[#EA8A1A]",
    purple: "bg-[#F1EFFF] text-[#6E61F6]",
    green: "bg-[#E8FAEF] text-[#17A34A]",
    blue: "bg-[#EDF7FD] text-[#2F8FD8]",
  };

  const dims = size === "lg" ? "w-12 h-12 rounded-2xl" : "w-10 h-10 rounded-xl";

  return (
    <div
      className={`${dims} ${
        palette[variant] || palette.purple
      } flex items-center justify-center shrink-0 transition-transform duration-200`}
    >
      {children}
    </div>
  );
};

/**
 * Subtle viewport scroll-reveal wrapper using IntersectionObserver.
 */
export const Reveal = ({ children, delay = 0, className = "" }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(
    () => typeof IntersectionObserver === "undefined"
  );

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      } ${className}`}
    >
      {children}
    </div>
  );
};
