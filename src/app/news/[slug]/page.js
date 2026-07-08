import Link from "next/link";

const newsDatabase = {
  "toofan-box-office-record": {
    slug: "toofan-box-office-record",
    title: "Toofan Breaks Box Office Records in Bangladesh",
    excerpt: "The action thriller 'Toofan' has shattered all opening week box office records in Bangladesh, drawing packed halls across all Star Cineplex multiplexes.",
    content: "Raihan Rafi's blockbuster action film 'Toofan' has taken the country by storm. Featuring superstar Shakib Khan alongside Mimi Chakraborty and Chanchal Chowdhury, the movie has broken all previous box office records within its first seven days of release. Star Cineplex reported an unprecedented demand for tickets, leading them to increase the number of daily shows. Fans were seen queuing up from early morning to secure seats, making it one of the largest theatrical events in the country's history. According to box office analysts, the movie's organic pull is the strongest Bangladesh has seen since the pandemic, setting a benchmark for future productions.",
    date: "July 5, 2026",
    category: "Box Office",
    author: "Arghay Deb Paul"
  },
  "rajshahi-branch-announcement": {
    slug: "rajshahi-branch-announcement",
    title: "Star Cineplex Announces New Branch in Rajshahi",
    excerpt: "Show Motion Limited officially announces the development of a state-of-the-art 3-screen multiplex cinema at Rajshahi City Center, opening later this year.",
    content: "Excellent news for cinema lovers in Rajshahi! Show Motion Limited, the parent company of Star Cineplex, has signed an agreement to open a new 3-screen multiplex in Rajshahi City Center. This expansion is part of the company's plan to bring modern multiplex cinema experiences to all division headquarters of Bangladesh. The upcoming branch will feature state-of-the-art Dolby Atmos audio, 4K laser projectors, and premium reclining seats. The cinema is scheduled to open to the public in December 2026. This move satisfies a long-standing demand of Rajshahi University students and residents who previously had to travel to Dhaka or Bogra for a premium multiplex experience.",
    date: "July 2, 2026",
    category: "Press Release",
    author: "Arghay Deb Paul"
  },
  "avatar-3-development-updates": {
    slug: "avatar-3-development-updates",
    title: "Avatar 3: Fire and Ash - What We Know So Far",
    excerpt: "Director James Cameron shares exciting development updates about the third installment of the Avatar franchise, set to release in December.",
    content: "James Cameron has officially announced that the third chapter in the Avatar series will be titled 'Avatar 3: Fire and Ash'. Speaking at a fan event, the legendary director revealed that the film will introduce a new clan of Na'vi known as the 'Ash People', representing a darker, more aggressive side of Pandora. Visual effects production is in its final stages, and the movie is on track for a global theatrical release on December 18, 2026. Star Cineplex plans to showcase this visual spectacle on its premier IMAX 3D screens, ensuring audiences in Bangladesh receive the native high-framerate HDR presentation.",
    date: "June 28, 2026",
    category: "Hollywood",
    author: "Staff Writer"
  }
};

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = newsDatabase[slug];

  if (!article) {
    return {
      title: "Article Not Found",
      description: "The requested news article could not be found."
    };
  }

  return {
    title: `${article.title} | Cinema News`,
    description: article.excerpt,
    alternates: {
      canonical: `/news/${slug}`,
    },
    openGraph: {
      title: `${article.title} | Star Cineplex News`,
      description: article.excerpt,
      url: `https://www.cineplexbd.com/news/${slug}`,
      type: "article",
      publishedTime: article.date,
      authors: [article.author]
    }
  };
}

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const article = newsDatabase[slug];

  if (!article) {
    return (
      <div className="container" style={{ padding: "80px 0", textAlign: "center" }}>
        <h1 style={{ fontSize: "2rem" }}>Article Not Found</h1>
        <p style={{ marginTop: "10px", color: "var(--text-secondary)" }}>We couldn't find the article you are looking for.</p>
        <Link href="/news" className="btn btn-primary" style={{ marginTop: "24px" }}>
          Back to News
        </Link>
      </div>
    );
  }

  // JSON-LD NewsArticle Structured Data (Fulfills SEO Audit item 10)
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    "headline": article.title,
    "datePublished": article.date,
    "dateModified": article.date,
    "description": article.excerpt,
    "author": {
      "@type": "Person",
      "name": article.author
    },
    "publisher": {
      "@type": "Organization",
      "name": "Star Cineplex Bangladesh",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.cineplexbd.com/logo.png"
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://www.cineplexbd.com/news/${article.slug}`
    }
  };

  return (
    <div style={{ padding: "40px 0 80px" }}>
      <div className="container" style={{ maxWidth: "800px" }}>
        
        {/* Schema Injection */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
        />

        {/* Breadcrumbs */}
        <div style={{ fontSize: "0.85rem", color: "var(--text-muted)", display: "flex", gap: "8px", marginBottom: "20px" }}>
          <Link href="/" style={{ color: "var(--text-secondary)" }}>Home</Link>
          <span>/</span>
          <Link href="/news" style={{ color: "var(--text-secondary)" }}>News</Link>
          <span>/</span>
          <span>Article</span>
        </div>

        {/* Article Meta */}
        <div style={{ display: "flex", gap: "10px", alignItems: "center", marginBottom: "16px" }}>
          <span className="badge badge-accent">{article.category}</span>
          <span style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>{article.date}</span>
        </div>

        {/* Article Title H1 (Fulfills SEO Audit item 5 & 10) */}
        <h1 style={{ fontSize: "2.8rem", color: "white", lineHeight: "1.2", marginBottom: "24px" }}>
          {article.title}
        </h1>

        {/* Author signature */}
        <div style={{ 
          display: "flex", 
          alignItems: "center", 
          gap: "12px", 
          borderTop: "1px solid rgba(255,255,255,0.05)", 
          borderBottom: "1px solid rgba(255,255,255,0.05)",
          padding: "16px 0",
          marginBottom: "30px",
          color: "var(--text-secondary)",
          fontSize: "0.9rem"
        }}>
          <span>Author: <strong>{article.author}</strong></span>
          <span>•</span>
          <span>Publisher: <strong>Star Cineplex Press</strong></span>
        </div>

        {/* Article Content */}
        <div style={{ 
          fontSize: "1.1rem", 
          color: "var(--text-primary)", 
          lineHeight: "1.8",
          display: "flex",
          flexDirection: "column",
          gap: "20px"
        }}>
          <p style={{ fontWeight: "500", color: "#fff" }}>
            {article.excerpt}
          </p>
          <p>
            {article.content}
          </p>
        </div>

        {/* Navigation Footer */}
        <div style={{ marginTop: "50px", borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: "30px" }}>
          <Link href="/news" className="btn btn-secondary">
            &larr; Back to Cinema News
          </Link>
        </div>

      </div>
    </div>
  );
}
