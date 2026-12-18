import React from "react";
import { Link } from "@/lib/router-compat";

type SivevaMarkProps = {
  size?: number;
  to?: string | null | false;
  className?: string;
  /** onDark: white wordmark. onLight: ink wordmark. */
  variant?: "onDark" | "onLight" | "onBlackFill";
  "aria-label"?: string;
};

/** Approved siveva wordmark. Height follows `size`; width keeps the logo ratio. */
const SivevaMark: React.FC<SivevaMarkProps> = ({
  size = 28,
  to = "/",
  className = "",
  variant = "onDark",
  "aria-label": ariaLabel = "siveva",
}) => {
  const src =
    variant === "onLight"
      ? "/brand/siveva-wordmark-ink.svg"
      : "/brand/siveva-wordmark-white.svg";
  const linked = typeof to === "string" && to.length > 0;
  const mark = (
    <img
      src={src}
      alt={linked ? "" : "siveva"}
      width={999}
      height={302}
      decoding="async"
      className={`shrink-0 object-contain ${className}`}
      style={{ height: size, width: "auto" }}
    />
  );
  if (!linked) return mark;
  return (
    <Link to={to} aria-label={ariaLabel} className="shrink-0 inline-flex">
      {mark}
    </Link>
  );
};

export default SivevaMark;
