import Link from "next/link";

type Props = {
  breadcrumb: string;
  eyebrow: string;
  title: React.ReactNode;
  lead: React.ReactNode;
};

export function PageHero({ breadcrumb, eyebrow, title, lead }: Props) {
  return (
    <section className="page-hero">
      <div className="container">
        <div className="breadcrumb">
          <Link href="/">Home</Link> &nbsp;/&nbsp; {breadcrumb}
        </div>
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
      </div>
    </section>
  );
}
