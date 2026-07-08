import Link from "next/link";

export const metadata = {
  title: "Cinema News & Movie Trends | Star Cineplex Bangladesh",
  description: "Stay updated with the latest cinema news, movie releases, box office records, and announcements from Star Cineplex Bangladesh.",
  alternates: {
    canonical: "/news",
  },
};

const articles = [
  {
    slug: "toofan-box-office-record",
    title: "Toofan Breaks Box Office Records in Bangladesh",
    excerpt: "The action thriller 'Toofan' has shattered all opening week box office records in Bangladesh, drawing packed halls across all Star Cineplex multiplexes.",
    content: "Raihan Rafi's blockbuster action film 'Toofan' has taken the country by storm. Featuring superstar Shakib Khan alongside Mimi Chakraborty and Chanchal Chowdhury, the movie has broken all previous box office records within its first seven days of release. Star Cineplex reported an unprecedented demand for tickets, leading them to increase the number of daily shows. Fans were seen queuing up from early morning to secure seats, making it one of the largest theatrical events in the country's history.",
    date: "July 5, 2026",
    category: "Box Office",
    author: "Arghay Deb Paul"
  },
  {
    slug: "rajshahi-branch-announcement",
    title: "Star Cineplex Announces New Branch in Rajshahi",
    excerpt: "Show Motion Limited officially announces the development of a state-of-the-art 3-screen multiplex cinema at Rajshahi City Center, opening later this year.",
    content: "Excellent news for cinema lovers in Rajshahi! Show Motion Limited, the parent company of Star Cineplex, has signed an agreement to open a new 3-screen multiplex in Rajshahi City Center. This expansion is part of the company's plan to bring modern multiplex cinema experiences to all division headquarters of Bangladesh. The upcoming branch will feature state-of-the-art Dolby Atmos audio, 4K laser projectors, and premium reclining seats. The cinema is scheduled to open to the public in December 2026.",
    date: "July 2, 2026",
    category: "Press Release",
    author: "Arghay Deb Paul"
  },
  {
    slug: "avatar-3-development-updates",
    title: "Avatar 3: Fire and Ash - What We Know So Far",
    excerpt: "Director James Cameron shares exciting development updates about the third installment of the Avatar franchise, set to release in December.",
    content: "James Cameron has officially announced that the third chapter in the Avatar series will be titled 'Avatar 3: Fire and Ash'. Speaking at a fan event, the legendary director revealed that the film will introduce a new clan of Na'vi known as the 'Ash People', representing a darker, more aggressive side of Pandora. Visual effects production is in its final stages, and the movie is on track for a global theatrical release on December 18, 2026. Star Cineplex plans to showcase this visual spectacle on its premier IMAX 3D screens.",
    date: "June 28, 2026",
    category: "Hollywood",
    author: "Staff Writer"
  }
];

export default function NewsPage() {
  return (
    <div style={{ padding: "40px 0 80px" }}>
      <div className="container">
        
        {/* Breadcrumbs & Title */}
        <div style={{ marginBottom: "40px" }}>
          <div style={{ fontSize: "0.85rem", color: "var(--text-muted)", display: "flex", gap: "8px", marginBottom: "8px" }}>
            <Link href="/" style={{ color: "var(--text-secondary)" }}>Home</Link>
            <span>/</span>
            <span>News</span>
          </div>
          
          {/* Static H1 for news list (SEO Audit item 5) */}
          <h1 style={{ fontSize: "2.6rem", color: "white" }}>Star Cineplex Entertainment News</h1>
          <p style={{ color: "var(--text-secondary)", marginTop: "6px" }}>
            Stay updated with movie announcements, celebrity interviews, and industry trends.
          </p>
        </div>

        {/* News Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "32px" }}>
          {articles.map((item) => (
            <article key={item.slug} className="glass-panel" style={{ 
              display: "flex", 
              flexDirection: "column", 
              height: "100%",
              overflow: "hidden"
            }}>
              {/* Header category */}
              <div style={{ padding: "24px 24px 0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="badge badge-accent" style={{ fontSize: "0.7rem" }}>{item.category}</span>
                <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>{item.date}</span>
              </div>

              {/* Body */}
              <div style={{ padding: "20px 24px 24px", display: "flex", flexDirection: "column", gap: "12px", flex: 1 }}>
                <h2 style={{ fontSize: "1.3rem", color: "white" }}>
                  <Link href={`/news/${item.slug}`} style={{ hover: { color: "var(--primary)" } }}>
                    {item.title}
                  </Link>
                </h2>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: "1.6", flex: 1 }}>
                  {item.excerpt}
                </p>
                <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: "14px", marginTop: "10px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>By {item.author}</span>
                  <Link href={`/news/${item.slug}`} style={{ color: "var(--primary)", fontWeight: "600", fontSize: "0.9rem" }}>
                    Read Full Article &rarr;
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </div>
  );
}
