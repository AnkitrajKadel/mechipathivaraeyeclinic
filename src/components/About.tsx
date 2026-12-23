import { about } from "@/lib/data";

export default function About() {
  return (
    <section className="section section-white" id="about">
      <div className="about-grid">
        {/* Replace with <Image src="/clinic.jpg" alt="Clinic" width={600} height={400} /> */}
        <div className="about-image">{about.imageText}</div>

        <div>
          <span className="about-label">{about.label}</span>
          <h2 className="about-heading">{about.title}</h2>
          {about.paragraphs.map((p) => (
            <p key={p} className="about-text">
              {p}
            </p>
          ))}

          <ul className="feature-list">
            {about.features.map((feature) => (
              <li key={feature} className="feature-item">
                <span className="feature-check">✓</span>
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
