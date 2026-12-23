import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mechi Pathivara Eye Clinic | Your Vision Our Priority",
  description:
    "Mechi Pathivara Eye Clinic in Birtamode-3 offers comprehensive eye exams, cataract surgery, glaucoma management, pediatric eye care, optical services and diabetic retinopathy treatment.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
