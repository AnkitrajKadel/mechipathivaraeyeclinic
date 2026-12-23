import { services } from "@/lib/data";

export default function Services() {
  return (
    <section className="section" id="services">
      <h2 className="section-title">Our Services</h2>
      <span className="section-subtitle">Comprehensive Eye Care for All</span>

      <div className="services-grid">
        {services.map((service) => (
          <div key={service.title} className="service-card">
            <h3 className="service-title">
              {service.icon} {service.title}
            </h3>
            <p className="service-text">{service.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
