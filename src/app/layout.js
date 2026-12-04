import Navbar from "@/components/Navbar";
import "./globals.css";
import { site } from "@/lib/site";
import Footer from "@/components/Footer";

export const metadata = {
  title: site.name,
  description: site.tagline,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-base-100 text-base-content">
      <Navbar />
      <div className="flex-1">{children}</div>
      <Footer/>
      </body>
    </html>
  );
}