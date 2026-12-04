import "./globals.css";
import { site } from "@/lib/site";

export const metadata = {
  title: site.name,
  description: site.tagline,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-base-100 text-base-content">
        {children}
      </body>
    </html>
  );
}