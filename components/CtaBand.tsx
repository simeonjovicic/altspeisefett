import { RecycleMark } from "@/components/RecycleMark";
import { PhoneIcon, MailIcon } from "@/components/icons";

type Action =
  | {
      kind: "phone";
      label?: string;
    }
  | {
      kind: "email";
      label?: string;
    }
  | {
      kind: "link";
      href: string;
      label: string;
    };

type Props = {
  eyebrow: string;
  title: string;
  text: string;
  phone?: string;
  secondary?: Action;
};

export function CtaBand({
  eyebrow,
  title,
  text,
  phone = "+43 664 1011812",
  secondary = { kind: "email" },
}: Props) {
  return (
    <section className="cta-band">
      <RecycleMark
        className="cta-ring"
        greenStroke="rgba(255,255,255,.06)"
        orangeStroke="rgba(255,255,255,.06)"
        strokeWidth={1.4}
      />
      <div className="container">
        <div className="cta-inner">
          <div data-reveal="1">
            <span className="eyebrow on-dark">{eyebrow}</span>
            <h2>{title}</h2>
            <p>{text}</p>
          </div>
          <div className="cta-actions" data-reveal="2">
            <span className="cta-phone">{phone}</span>
            <a
              className="btn btn-accent"
              href={`tel:${phone.replace(/\s+/g, "")}`}
            >
              <PhoneIcon />
              Jetzt anrufen
            </a>
            {secondary.kind === "email" ? (
              <a
                className="btn btn-outline-light"
                href="mailto:office@altspeisefett.at"
              >
                <MailIcon />
                {secondary.label ?? "E-Mail schreiben"}
              </a>
            ) : secondary.kind === "phone" ? (
              <a
                className="btn btn-outline-light"
                href={`tel:${phone.replace(/\s+/g, "")}`}
              >
                <PhoneIcon />
                {secondary.label ?? phone}
              </a>
            ) : (
              <a className="btn btn-outline-light" href={secondary.href}>
                {secondary.label}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
