import Link from "next/link";

export default function Home() {
  const nowShowing = [
    {
      id: "bonolota-express",
      title: "Bonolota Express",
      genre: "Drama / Romance",
      rating: "8.4",
      duration: "2h 15m",
      formats: ["2D", "IMAX"],
      image: "/bonolota_express_backdrop.jpg",
      ageRating: "PG-13",
    },
    {
      id: "toofan",
      title: "Toofan",
      genre: "Action / Thriller",
      rating: "8.9",
      duration: "2h 30m",
      formats: ["2D", "3D"],
      image: "/toofan_poster.jpg",
      ageRating: "R",
    },
    {
      id: "spider-man",
      title: "Spider-Man: Beyond the Spider-Verse",
      genre: "Animation / Sci-Fi",
      rating: "9.1",
      duration: "2h 20m",
      formats: ["2D", "3D", "IMAX"],
      image: "linear-gradient(135deg, #1a0b2e 0%, #051c2c 100%)",
      ageRating: "PG",
    },
    {
      id: "dune-two",
      title: "Dune: Part Two",
      genre: "Sci-Fi / Adventure",
      rating: "8.7",
      duration: "2h 46m",
      formats: ["2D", "IMAX"],
      image: "linear-gradient(135deg, #2e1d0b 0%, #171105 100%)",
      ageRating: "PG-13",
    },
  ];

  const upcoming = [
    {
      id: "surongo-2",
      title: "Surongo 2",
      genre: "Crime / Thriller",
      releaseDate: "September 15, 2026",
      image: "linear-gradient(135deg, #1c0505 0%, #050a1c 100%)",
    },
    {
      id: "avatar-3",
      title: "Avatar 3: Fire and Ash",
      genre: "Sci-Fi / Action",
      releaseDate: "December 18, 2026",
      image: "linear-gradient(135deg, #05191c 0%, #0c051c 100%)",
    },
    {
      id: "priyotoma-2",
      title: "Priyotoma 2",
      genre: "Romance / Drama",
      releaseDate: "October 2, 2026",
      image: "linear-gradient(135deg, #1c0515 0%, #1c1505 100%)",
    },
  ];

  const locations = [
    {
      name: "Bashundhara City",
      address: "Level 8, Bashundhara City Shopping Mall, Panthapath, Dhaka",
      screens: 6,
      features: ["IMAX 3D", "Dolby Atmos", "VIP Lounge", "Cafe"],
    },
    {
      name: "SKS Tower",
      address: "Level 6, SKS Tower, Mohakhali, Dhaka",
      screens: 3,
      features: ["Dolby Atmos", "Star Lounge", "Laser Projection"],
    },
    {
      name: "Shimanto Shombhar",
      address: "Level 5, Shimanto Shombhar, Dhanmondi, Dhaka",
      screens: 4,
      features: ["Dolby Atmos", "3D Enabled", "Food Court"],
    },
    {
      name: "Sony Square",
      address: "Level 4, Sony Square, Mirpur-2, Dhaka",
      screens: 5,
      features: ["Dolby Atmos", "VIP Gold", "Premium Seating"],
    },
    {
      name: "Bali Arcade",
      address: "Level 5, Bali Arcade, Chawkbazar, Chittagong",
      screens: 3,
      features: ["Dolby Atmos", "Star Cafe", "VIP Lounge"],
    },
  ];

  const news = [
    {
      slug: "toofan-box-office-record",
      title: "Toofan Breaks Box Office Records in Bangladesh",
      excerpt: "The action thriller 'Toofan' has shattered all opening week box office records in Bangladesh, drawing packed halls across all Star Cineplex multiplexes.",
      date: "July 5, 2026",
    },
    {
      slug: "rajshahi-branch-announcement",
      title: "Star Cineplex Announces New Branch in Rajshahi",
      excerpt: "Show Motion Limited officially announces the development of a state-of-the-art 3-screen multiplex cinema at Rajshahi City Center, opening later this year.",
      date: "July 2, 2026",
    },
  ];

  // LocalBusiness Schema JSON-LD for Star Cineplex Chain
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "MovieTheater",
    "name": "Star Cineplex Bangladesh",
    "url": "https://www.cineplexbd.com",
    "logo": "https://www.cineplexbd.com/logo.png",
    "description": "Star Cineplex is Bangladesh's first and largest multiplex cinema chain, offering the ultimate movie-going experience with state-of-the-art screen, sound, and comfort.",
    "telephone": "+880-2-9138260",
    "priceRange": "$$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Level 8, Bashundhara City Shopping Mall, Panthapath",
      "addressLocality": "Dhaka",
      "postalCode": "1215",
      "addressCountry": "BD"
    },
    "subOrganization": locations.map(loc => ({
      "@type": "MovieTheater",
      "name": `Star Cineplex - ${loc.name}`,
      "address": {
        "@type": "PostalAddress",
        "streetAddress": loc.address,
        "addressLocality": loc.name.includes("Chittagong") ? "Chittagong" : "Dhaka",
        "addressCountry": "BD"
      }
    }))
  };

  return (
    <div>
      {/* JSON-LD Schema Markup (Static inject for SEO Audit item 8) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />

      {/* Hero Section */}
      <section style={{ 
        position: "relative", 
        height: "80vh", 
        minHeight: "550px",
        overflow: "hidden", 
        display: "flex", 
        alignItems: "center" 
      }}>
        {/* Backdrop Image */}
        <div style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundImage: "url('/bonolota_express_backdrop.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center 20%",
          zIndex: 1
        }} />
        
        {/* Gradient Overlay */}
        <div style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: "linear-gradient(to right, rgba(10, 11, 16, 0.95) 30%, rgba(10, 11, 16, 0.7) 60%, transparent 100%), linear-gradient(to top, rgba(10, 11, 16, 1) 0%, transparent 40%)",
          zIndex: 2
        }} />

        {/* Hero Content */}
        <div className="container" style={{ position: "relative", zIndex: 3, maxWidth: "700px", margin: "0 auto 0 10%" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }} className="animate-fade-in-up">
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              <span className="badge badge-primary">Now Showing</span>
              <span className="badge badge-accent">IMDb 8.4</span>
              <span className="badge">IMAX 3D</span>
            </div>
            
            {/* SEO Static H1 for primary keyword matching (SEO Audit item 5) */}
            <h1 style={{ 
              fontSize: "3.5rem", 
              lineHeight: "1.1", 
              fontFamily: "var(--font-display)",
              fontWeight: "900",
              textTransform: "uppercase",
              background: "linear-gradient(135deg, #ffffff 50%, #d4af37 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent"
            }}>
              Bonolota Express
            </h1>
            
            <p style={{ color: "var(--text-secondary)", fontSize: "1.1rem", lineHeight: "1.6" }}>
              A cinematic masterpiece redefining love, nostalgia, and relationships along the historic railways of Bangladesh. A nostalgic romance story set in rural Bangladesh.
            </p>
            
            <div style={{ display: "flex", gap: "16px", marginTop: "10px" }}>
              <Link href="/movies/bonolota-express" className="btn btn-primary">
                Book Tickets
              </Link>
              <Link href="/movies/bonolota-express" className="btn btn-secondary">
                View Details
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Now Showing Grid */}
      <section style={{ padding: "80px 0" }}>
        <div className="container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "32px" }}>
            <div>
              <span style={{ color: "var(--primary)", fontSize: "0.9rem", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.1em" }}>On Screen</span>
              <h2 style={{ fontSize: "2.2rem", marginTop: "6px" }}>Now Showing</h2>
            </div>
            <Link href="/showtimes" style={{ color: "var(--primary)", fontWeight: "600", fontSize: "0.95rem" }}>
              View All Showtimes &rarr;
            </Link>
          </div>

          <div className="movie-grid">
            {nowShowing.map((movie) => (
              <div key={movie.id} className="movie-card glass-panel">
                <div className="movie-poster-container">
                  {movie.image.startsWith("/") ? (
                    <img src={movie.image} alt={`${movie.title} Movie Poster`} loading="lazy" />
                  ) : (
                    <div style={{
                      width: "100%",
                      height: "100%",
                      background: movie.image,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      padding: "20px",
                      textAlign: "center"
                    }}>
                      <span style={{ fontFamily: "var(--font-display)", fontWeight: "800", color: "var(--text-secondary)", fontSize: "1.2rem" }}>
                        {movie.title}
                      </span>
                    </div>
                  )}
                  
                  {/* Hover Overlay */}
                  <div className="movie-overlay">
                    <span className="badge badge-accent" style={{ alignSelf: "flex-start", marginBottom: "10px" }}>
                      IMDb {movie.rating}
                    </span>
                    <h3 style={{ fontSize: "1.3rem", color: "white", marginBottom: "4px" }}>{movie.title}</h3>
                    <p style={{ color: "var(--text-secondary)", fontSize: "0.85rem", marginBottom: "16px" }}>{movie.genre}</p>
                    <Link href={`/movies/${movie.id}`} className="btn btn-primary" style={{ width: "100%" }}>
                      Book Tickets
                    </Link>
                  </div>
                </div>

                <div className="movie-info-bottom">
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span className="badge" style={{ fontSize: "0.7rem", padding: "2px 6px" }}>{movie.ageRating}</span>
                    <span style={{ fontSize: "0.8rem", color: "var(--accent)", fontWeight: "700" }}>★ {movie.rating}</span>
                  </div>
                  <h3 className="movie-title">{movie.title}</h3>
                  <div className="movie-meta-row">
                    <span>{movie.genre}</span>
                    <span>{movie.duration}</span>
                  </div>
                  <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginTop: "4px" }}>
                    {movie.formats.map(f => (
                      <span key={f} style={{ fontSize: "0.7rem", background: "rgba(255,255,255,0.05)", padding: "2px 6px", borderRadius: "4px", color: "var(--text-secondary)" }}>{f}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Attractions */}
      <section style={{ padding: "80px 0", background: "rgba(255, 255, 255, 0.01)", borderTop: "1px solid var(--border-glass)", borderBottom: "1px solid var(--border-glass)" }}>
        <div className="container">
          <div style={{ marginBottom: "32px" }}>
            <span style={{ color: "var(--accent)", fontSize: "0.9rem", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.1em" }}>Coming Soon</span>
            <h2 style={{ fontSize: "2.2rem", marginTop: "6px" }}>Upcoming Attractions</h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "32px" }}>
            {upcoming.map((movie) => (
              <div key={movie.id} className="glass-panel" style={{ 
                display: "flex", 
                flexDirection: "column",
                overflow: "hidden", 
                height: "220px", 
                position: "relative" 
              }}>
                {/* Backdrop styling */}
                <div style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  background: movie.image,
                  opacity: 0.15,
                  zIndex: 1
                }} />
                
                <div style={{ position: "relative", zIndex: 2, padding: "24px", display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
                  <div>
                    <span className="badge badge-accent" style={{ marginBottom: "12px" }}>Releasing {movie.releaseDate.split(',')[1]}</span>
                    <h3 style={{ fontSize: "1.4rem", color: "white", marginBottom: "4px" }}>{movie.title}</h3>
                    <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>{movie.genre}</p>
                  </div>
                  
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>Release Date: {movie.releaseDate}</span>
                    <span style={{ color: "var(--accent)", fontSize: "0.9rem", fontWeight: "600" }}>Alert Me</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Theater Locations */}
      <section style={{ padding: "80px 0" }}>
        <div className="container">
          <div style={{ marginBottom: "40px", textAlign: "center" }}>
            <span style={{ color: "var(--primary)", fontSize: "0.9rem", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.1em" }}>Locations</span>
            <h2 style={{ fontSize: "2.2rem", marginTop: "6px" }}>Our Theater Locations</h2>
            <p style={{ color: "var(--text-secondary)", marginTop: "8px", maxWidth: "600px", margin: "8px auto 0" }}>
              Experience high-end cinematic display technology across Bangladesh's premier cities.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px" }}>
            {locations.map((loc) => (
              <div key={loc.name} className="glass-panel" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "16px" }}>
                <div>
                  <h3 style={{ fontSize: "1.2rem", color: "white", display: "flex", alignItems: "center", gap: "8px" }}>
                    <span>🎬</span> {loc.name}
                  </h3>
                  <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", marginTop: "8px", lineHeight: "1.4" }}>
                    {loc.address}
                  </p>
                </div>
                
                <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                  {loc.features.map(f => (
                    <span key={f} className="badge" style={{ fontSize: "0.65rem", padding: "2px 8px" }}>{f}</span>
                  ))}
                </div>
                
                <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: "12px", display: "flex", justifyContent: "space-between", fontSize: "0.8rem", color: "var(--text-secondary)" }}>
                  <span>Screens: <strong>{loc.screens}</strong></span>
                  <Link href="/showtimes" style={{ color: "var(--primary)", fontWeight: "600" }}>Check Showtimes &rarr;</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cinema News Section (Fulfilling indexable news requirement) */}
      <section style={{ padding: "80px 0", background: "rgba(255,255,255,0.01)", borderTop: "1px solid var(--border-glass)" }}>
        <div className="container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "32px" }}>
            <div>
              <span style={{ color: "var(--accent)", fontSize: "0.9rem", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.1em" }}>Entertainment Articles</span>
              <h2 style={{ fontSize: "2.2rem", marginTop: "6px" }}>Cinema News & Trends</h2>
            </div>
            <Link href="/news" style={{ color: "var(--accent)", fontWeight: "600", fontSize: "0.95rem" }}>
              Read All News &rarr;
            </Link>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))", gap: "32px" }}>
            {news.map((item) => (
              <article key={item.slug} className="glass-panel" style={{ padding: "30px", display: "flex", flexDirection: "column", gap: "16px" }}>
                <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>{item.date}</span>
                <h3 style={{ fontSize: "1.35rem", color: "white" }}>
                  <Link href={`/news/${item.slug}`} style={{ hover: { color: "var(--primary)" } }}>
                    {item.title}
                  </Link>
                </h3>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: "1.6" }}>
                  {item.excerpt}
                </p>
                <Link href={`/news/${item.slug}`} style={{ color: "var(--primary)", fontWeight: "600", fontSize: "0.9rem" }}>
                  Read Article &rarr;
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
