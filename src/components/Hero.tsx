import Link from "next/link";

export default function Hero() {
  return (
    <section className="hero">
      <h1 className="hero-title">Clear Vision, Brighter Tomorrow</h1>
      <p className="hero-text">Welcome to Mechi Pathivara Eye Clinic</p>
      <Link href="#services" className="btn btn-lg">
        Explore Our Services
      </Link>
    </section>
  );
}
