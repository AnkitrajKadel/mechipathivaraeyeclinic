import { doctors } from "@/lib/data";

export default function Doctors() {
  return (
    <section className="section" id="doctors">
      <h2 className="section-title">Our Doctors</h2>
      <span className="section-subtitle">Experienced Eye Care Specialists</span>

      <div className="doctors-grid">
        {doctors.map((doctor, index) => (
          <div key={index} className="doctor-card">
            <div className="doctor-avatar">{doctor.initials}</div>
            <h3 className="doctor-name">{doctor.name}</h3>
            <p className="doctor-role">{doctor.role}</p>
            <p className="doctor-text">{doctor.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
