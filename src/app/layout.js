// import Navbar from "@/components/Navbar";
// import "./globals.css";
// import { site } from "@/lib/site";
// import Footer from "@/components/Footer";

// export const metadata = {
//   title: site.name,
//   description: site.tagline,
// };

// export default function RootLayout({ children }) {
//   return (
//     <html lang="en">
//       <body className="flex min-h-screen flex-col bg-base-100 text-base-content">
//       <Navbar />
//       <div className="flex-1">{children}</div>
//       <Footer/>
//       </body>
//     </html>
//   );
// }

import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { site } from "@/lib/site";
import { Toaster } from "react-hot-toast";

export const metadata = {
  title: site.name,
  description: site.tagline,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("theme");if(t)document.documentElement.dataset.theme=t}catch(e){}`,
          }}
        />
      </head>
      <body className="flex min-h-screen flex-col bg-base-100 text-base-content">
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
        <Toaster position="top-center" />
      </body>
    </html>
  );
}