import Link from "next/link";
import { clinic, quickLinks } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-grid">
        <div>
          <h4 className="footer-heading">
            {clinic.name} {clinic.subName}
          </h4>
          <p className="footer-text">{clinic.established}</p>
          <p className="footer-text">{clinic.description}</p>
        </div>

        <div>
          <h4 className="footer-heading">Quick Links</h4>
          <ul className="footer-list">
            {quickLinks.map((link) => (
              <li key={link.label} className="footer-item">
                <Link href={link.href} className="footer-link">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="footer-heading">Contact Us</h4>
          <p className="footer-text">📍 {clinic.address}</p>
          {clinic.phones.map((phone) => (
            <p key={phone} className="footer-text">
              📞 {phone}
            </p>
          ))}
          <p className="footer-text">✉️ {clinic.email}</p>
        </div>

        <div>
          <h4 className="footer-heading">Opening Hours</h4>
          {clinic.hours.map((line) => (
            <p key={line} className="footer-text">
              {line}
            </p>
          ))}
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          &copy; 2026 {clinic.name} {clinic.subName}. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
