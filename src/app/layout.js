import { Inter, Outfit } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://www.cineplexbd.com"),
  title: {
    default: "Star Cineplex Bangladesh | Buy Movie Tickets Online | Now Showing",
    template: "%s | Star Cineplex Bangladesh",
  },
  description: "Book movie tickets online for Star Cineplex Bangladesh. Check showtimes, buy tickets, watch trailers, and read cinema news for Bashundhara City, SKS Tower, and other locations.",
  keywords: ["Star Cineplex", "Bangladesh", "Movie Tickets", "Showtimes", "Dhaka Cineplex", "Buy Tickets Online"],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Star Cineplex Bangladesh | Buy Movie Tickets Online",
    description: "Book movie tickets online for Star Cineplex Bangladesh. Check showtimes, buy tickets, and watch trailers.",
    url: "https://www.cineplexbd.com",
    siteName: "Star Cineplex Bangladesh",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        {/* Navigation Header */}
        <header className="glass-nav" style={{ position: "sticky", top: 0, zIndex: 100, transition: "all 0.3s" }}>
          <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "80px" }}>
            {/* Logo */}
            <Link href="/" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ 
                background: "linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%)",
                width: "40px",
                height: "40px",
                borderRadius: "10px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: "900",
                fontSize: "1.5rem",
                color: "white",
                boxShadow: "0 0 15px var(--primary-glow)"
              }}>★</span>
              <span style={{ 
                fontFamily: "var(--font-display)", 
                fontWeight: "800", 
                fontSize: "1.4rem", 
                letterSpacing: "-0.03em",
                background: "linear-gradient(to right, #fff 40%, var(--text-secondary) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent"
              }}>
                STAR <span style={{ color: "var(--primary)", WebkitTextFillColor: "initial" }}>CINEPLEX</span>
              </span>
            </Link>

            {/* Navigation links */}
            <nav style={{ display: "flex", alignItems: "center", gap: "32px" }}>
              <Link href="/" className="nav-link" style={{ fontWeight: "500", fontSize: "0.95rem" }}>Home</Link>
              <Link href="/showtimes" className="nav-link" style={{ fontWeight: "500", fontSize: "0.95rem" }}>Showtimes</Link>
              <Link href="/news" className="nav-link" style={{ fontWeight: "500", fontSize: "0.95rem" }}>News</Link>
            </nav>

            {/* CTA Button */}
            <div>
              <Link href="/showtimes" className="btn btn-primary" style={{ padding: "10px 20px", fontSize: "0.85rem" }}>
                Book Tickets
              </Link>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main style={{ flex: 1 }}>
          {children}
        </main>

        {/* Footer */}
        <footer style={{ 
          background: "#06070a", 
          borderTop: "1px solid var(--border-glass)", 
          padding: "60px 0 30px",
          marginTop: "auto"
        }}>
          <div className="container">
            <div style={{ 
              display: "grid", 
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", 
              gap: "40px",
              marginBottom: "40px"
            }}>
              {/* Brand info */}
              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span style={{ fontSize: "1.5rem", color: "var(--accent)" }}>★</span>
                  <span style={{ fontFamily: "var(--font-display)", fontWeight: "800", fontSize: "1.3rem" }}>
                    STAR <span style={{ color: "var(--primary)" }}>CINEPLEX</span>
                  </span>
                </div>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: "1.6" }}>
                  Star Cineplex is Bangladesh's first and largest multiplex cinema chain, operated by Show Motion Limited. Offering the ultimate movie-going experience with state-of-the-art screens, sound, and comfort.
                </p>
              </div>

              {/* Quick Links */}
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <h4 style={{ fontSize: "1.1rem", color: "white" }}>Quick Links</h4>
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "12px", fontSize: "0.9rem", color: "var(--text-secondary)" }}>
                  <li><Link href="/" style={{ hover: { color: "white" } }}>Now Showing</Link></li>
                  <li><Link href="/showtimes">Showtimes Search</Link></li>
                  <li><Link href="/news">Cinema News</Link></li>
                  <li><Link href="#">About Us</Link></li>
                  <li><Link href="#">Privacy Policy</Link></li>
                </ul>
              </div>

              {/* Contact Info */}
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <h4 style={{ fontSize: "1.1rem", color: "white" }}>Contact Us</h4>
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "12px", fontSize: "0.9rem", color: "var(--text-secondary)" }}>
                  <li style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <span>📍</span>
                    Level 8, Bashundhara City Shopping Mall, Panthapath, Dhaka
                  </li>
                  <li style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <span>📞</span>
                    +880-2-9138260, +880-2-9140354
                  </li>
                  <li style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <span>✉️</span>
                    info@cineplexbd.com
                  </li>
                </ul>
              </div>
            </div>

            {/* Bottom Copyright */}
            <div style={{ 
              borderTop: "1px solid rgba(255, 255, 255, 0.05)", 
              paddingTop: "30px", 
              display: "flex", 
              justifyContent: "space-between", 
              alignItems: "center",
              flexWrap: "wrap",
              gap: "20px",
              fontSize: "0.85rem",
              color: "var(--text-muted)"
            }}>
              <p>&copy; {new Date().getFullYear()} Show Motion Limited. All rights reserved.</p>
              <p>Designed with premium aesthetics & optimized for SEO.</p>
            </div>
          </div>
        </footer>

        {/* Global Nav CSS Hover Rules */}
        <style dangerouslySetInnerHTML={{__html: `
          .nav-link {
            color: var(--text-secondary);
            position: relative;
            padding: 8px 0;
          }
          .nav-link:hover {
            color: white;
          }
          .nav-link::after {
            content: '';
            position: absolute;
            bottom: 0;
            left: 0;
            width: 0;
            height: 2px;
            background: var(--primary);
            transition: width 0.3s ease;
          }
          .nav-link:hover::after {
            width: 100%;
          }
        `}} />
      </body>
    </html>
  );
}
