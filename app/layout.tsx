import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RoboViewer — FlyRank AI Robot 3D Product Experience",
  description: "Interactive 3D robot product viewer built with React Three Fiber",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
