import Link from "next/link";
import { RecycleMark } from "@/components/RecycleMark";

type Variant = "header" | "footer";

const STROKE_MAP: Record<Variant, { green: string; orange: string }> = {
  header: { green: "#1c6740", orange: "#f39200" },
  footer: { green: "#8fd1a7", orange: "#f39200" },
};

export function BrandLink({ variant = "header" }: { variant?: Variant }) {
  const colors = STROKE_MAP[variant];
  return (
    <Link
      href="/"
      className="brand"
      aria-label="Altspeisefettentsorgung — Startseite"
    >
      <RecycleMark
        className="brand-mark"
        greenStroke={colors.green}
        orangeStroke={colors.orange}
      />
      <span className="brand-text">
        <span className="brand-name">
          {variant === "header" ? (
            <>
              Altspeisefett
              <span style={{ color: "var(--green-600)" }}>entsorgung</span>
            </>
          ) : (
            "Altspeisefettentsorgung"
          )}
        </span>
        <span className="brand-sub">Bernd Jurenich</span>
      </span>
    </Link>
  );
}
