import Link from "next/link";

export function CallToAction() {
  return (
    <section className="section cta">
      <h2 className="section-title">Set your size once.</h2>
      <p className="cta-text">Shop many stores with one profile.</p>
      <Link href="/profile" className="button button-secondary">Create your profile</Link>
    </section>
  );
}
