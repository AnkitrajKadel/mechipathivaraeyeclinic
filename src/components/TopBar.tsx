import { clinic } from "@/lib/data";

export default function TopBar() {
  return (
    <div className="top-bar">
      <div>
        <span className="top-bar-item-address">📍 {clinic.address}</span>
      </div>
      <div>
        <span className="top-bar-item">📞 {clinic.phones[0]}</span>
        <span className="top-bar-item">✉️ {clinic.email}</span>
      </div>
    </div>
  );
}
