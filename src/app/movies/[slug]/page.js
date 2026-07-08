import Link from "next/link";
import MovieBookingClient from "../movie-details-client/MovieBookingClient";

const movieDatabase = {
  "bonolota-express": {
    id: "bonolota-express",
    title: "Bonolota Express",
    synopsis: "A nostalgic romance story set in rural Bangladesh. Revisit the old railway town memories, love, and struggles as two estranged souls cross paths at a historic station. Fusing folklore, traditional music, and modern cinema aesthetics, it is a timeless celebration of classical storytelling.",
    genre: "Drama / Romance",
    rating: "8.4",
    duration: "2h 15m",
    ageRating: "PG-13",
    language: "Bangla",
    formats: ["2D", "IMAX"],
    director: "Masud Pathik",
    releaseDate: "July 1, 2026",
    cast: ["Arghay Deb Paul", "Tasnia Farin", "Chanchal Chowdhury", "Fazlur Rahman Babu"],
    image: "/bonolota_express_backdrop.jpg",
    schedules: {
      "Bashundhara City": [
        { format: "2D", times: ["11:00 AM", "2:15 PM", "5:30 PM", "8:45 PM"] },
        { format: "IMAX", times: ["12:30 PM", "3:45 PM", "7:00 PM", "10:15 PM"] }
      ],
      "SKS Tower": [
        { format: "2D", times: ["1:15 PM", "4:15 PM", "7:15 PM", "10:15 PM"] }
      ],
      "Shimanto Shombhar": [
        { format: "2D", times: ["12:00 PM", "3:00 PM", "6:00 PM", "9:00 PM"] }
      ],
      "Sony Square": [
        { format: "2D", times: ["11:30 AM", "2:30 PM", "5:30 PM", "8:30 PM"] }
      ]
    }
  },
  "toofan": {
    id: "toofan",
    title: "Toofan",
    synopsis: "An explosive action thriller following an undercover agent who goes deep into the underworld of Dhaka. He must dismantle a massive syndicate led by an enigmatic godfather, triggering a storm of crime, betrayal, and high-octane chases.",
    genre: "Action / Thriller",
    rating: "8.9",
    duration: "2h 30m",
    ageRating: "R",
    language: "Bangla",
    formats: ["2D", "3D"],
    director: "Raihan Rafi",
    releaseDate: "June 17, 2026",
    cast: ["Shakib Khan", "Mimi Chakraborty", "Chanchal Chowdhury", "Nabila"],
    image: "/toofan_poster.jpg",
    schedules: {
      "Bashundhara City": [
        { format: "2D", times: ["10:30 AM", "1:30 PM", "4:30 PM", "7:30 PM", "10:30 PM"] },
        { format: "3D", times: ["12:00 PM", "3:00 PM", "6:00 PM", "9:00 PM"] }
      ],
      "SKS Tower": [
        { format: "2D", times: ["11:00 AM", "2:00 PM", "5:00 PM", "8:00 PM", "11:00 PM"] }
      ],
      "Sony Square": [
        { format: "2D", times: ["10:00 AM", "1:00 PM", "4:00 PM", "7:00 PM", "10:00 PM"] }
      ],
      "Bali Arcade": [
        { format: "2D", times: ["1:30 PM", "4:30 PM", "7:30 PM", "10:30 PM"] }
      ]
    }
  },
  "spider-man": {
    id: "spider-man",
    title: "Spider-Man: Beyond the Spider-Verse",
    synopsis: "Miles Morales returns for the epic conclusion of the Spider-Verse trilogy. Joined by Gwen Stacy and a team of multi-dimensional spider-heroes, they must confront the most dangerous villain yet and save all realities from collapse.",
    genre: "Animation / Sci-Fi",
    rating: "9.1",
    duration: "2h 20m",
    ageRating: "PG",
    language: "English",
    formats: ["2D", "3D", "IMAX 3D"],
    director: "Kemp Powers",
    releaseDate: "July 3, 2026",
    cast: ["Shameik Moore", "Hailee Steinfeld", "Oscar Isaac", "Jake Johnson"],
    image: "linear-gradient(135deg, #1a0b2e 0%, #051c2c 100%)",
    schedules: {
      "Bashundhara City": [
        { format: "IMAX 3D", times: ["10:00 AM", "1:15 PM", "4:30 PM", "7:45 PM", "11:00 PM"] }
      ],
      "SKS Tower": [
        { format: "3D", times: ["12:30 PM", "3:30 PM", "6:30 PM", "9:30 PM"] }
      ]
    }
  },
  "dune-two": {
    id: "dune-two",
    title: "Dune: Part Two",
    synopsis: "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family. Facing a choice between the love of his life and the fate of the universe, he endeavors to prevent a terrible future.",
    genre: "Sci-Fi / Adventure",
    rating: "8.7",
    duration: "2h 46m",
    ageRating: "PG-13",
    language: "English",
    formats: ["2D", "IMAX"],
    director: "Denis Villeneuve",
    releaseDate: "March 1, 2026",
    cast: ["Timothée Chalamet", "Zendaya", "Rebecca Ferguson", "Austin Butler"],
    image: "linear-gradient(135deg, #2e1d0b 0%, #171105 100%)",
    schedules: {
      "Bashundhara City": [
        { format: "IMAX", times: ["11:30 AM", "3:00 PM", "6:30 PM", "10:00 PM"] }
      ],
      "Sony Square": [
        { format: "2D", times: ["12:00 PM", "3:30 PM", "7:00 PM", "10:30 PM"] }
      ]
    }
  }
};

// Next.js App Router dynamic metadata generator
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const movie = movieDatabase[slug];
  
  if (!movie) {
    return {
      title: "Movie Not Found",
      description: "The requested movie could not be found."
    };
  }

  return {
    title: `${movie.title} | Book Tickets`,
    description: `${movie.title} is a ${movie.genre} film directed by ${movie.director}, starring ${movie.cast.slice(0, 2).join(", ")}. Book your tickets online at Star Cineplex.`,
    alternates: {
      canonical: `/movies/${slug}`,
    },
    openGraph: {
      title: `${movie.title} | Book Tickets | Star Cineplex`,
      description: `${movie.title} is a ${movie.genre} film. Watch trailer and check showtimes online.`,
      url: `https://www.cineplexbd.com/movies/${slug}`,
      type: "video.movie",
      images: movie.image.startsWith("/") ? [
        {
          url: `https://www.cineplexbd.com${movie.image}`,
          alt: movie.title,
        }
      ] : [],
    }
  };
}

export default async function MovieDetailsPage({ params, searchParams }) {
  const { slug } = await params;
  const movie = movieDatabase[slug];
  const resolvedSearchParams = await searchParams;

  if (!movie) {
    return (
      <div className="container" style={{ padding: "80px 0", textAlign: "center" }}>
        <h1 style={{ fontSize: "2rem" }}>Movie Not Found</h1>
        <p style={{ marginTop: "10px", color: "var(--text-secondary)" }}>We couldn't find the film you are looking for.</p>
        <Link href="/" className="btn btn-primary" style={{ marginTop: "24px" }}>
          Back to Homepage
        </Link>
      </div>
    );
  }

  // JSON-LD Movie Structured Data (Fulfills SEO Audit item 8)
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Movie",
    "name": movie.title,
    "image": movie.image.startsWith("/") ? `https://www.cineplexbd.com${movie.image}` : undefined,
    "description": movie.synopsis,
    "director": {
      "@type": "Person",
      "name": movie.director
    },
    "dateCreated": movie.releaseDate,
    "duration": movie.duration.includes("h") ? `PT${movie.duration.replace("h", "H").replace("m", "M").replace(" ", "")}` : undefined,
    "actor": movie.cast.map(name => ({
      "@type": "Person",
      "name": name
    })),
    "offers": {
      "@type": "AggregateOffer",
      "priceCurrency": "BDT",
      "lowPrice": "450",
      "highPrice": "1500",
      "offerCount": "3",
      "url": `https://www.cineplexbd.com/movies/${movie.id}`
    }
  };

  const isGradientImage = !movie.image.startsWith("/");

  return (
    <div>
      {/* Schema Injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />

      {/* Hero Banner Area */}
      <section style={{ 
        position: "relative", 
        height: "60vh", 
        minHeight: "450px",
        overflow: "hidden", 
        display: "flex", 
        alignItems: "flex-end",
        paddingBottom: "50px"
      }}>
        {/* Background Image / Gradient */}
        {isGradientImage ? (
          <div style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: movie.image,
            zIndex: 1
          }} />
        ) : (
          <div style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundImage: `url('${movie.image}')`,
            backgroundSize: "cover",
            backgroundPosition: "center 20%",
            zIndex: 1
          }} />
        )}

        {/* Gradient Overlay */}
        <div style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: "linear-gradient(to top, rgba(10, 11, 16, 1) 0%, rgba(10, 11, 16, 0.8) 50%, rgba(10, 11, 16, 0.4) 100%)",
          zIndex: 2
        }} />

        {/* Header content details */}
        <div className="container" style={{ position: "relative", zIndex: 3, display: "grid", gridTemplateColumns: "200px 1fr", gap: "30px", alignItems: "flex-end" }}>
          
          {/* Movie Poster */}
          <div className="glass-panel" style={{ 
            height: "280px", 
            width: "200px", 
            overflow: "hidden", 
            borderRadius: "12px", 
            display: "none", // Hide on mobile, show on desk
            mdDisplay: "block" // We can style inline or let CSS handle
          }}>
            {isGradientImage ? (
              <div style={{ width: "100%", height: "100%", background: movie.image, display: "flex", alignItems: "center", justifyContent: "center", padding: "10px", textAlign: "center" }}>
                <span style={{ fontWeight: "700", fontSize: "1.1rem" }}>{movie.title}</span>
              </div>
            ) : (
              <img src={movie.image} alt={movie.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            )}
          </div>

          {/* Text fields */}
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              <span className="badge badge-primary">{movie.ageRating}</span>
              <span className="badge badge-accent">★ {movie.rating}</span>
              <span className="badge">{movie.language}</span>
            </div>

            {/* Static H1 for movie details (SEO Audit item 5) */}
            <h1 style={{ fontSize: "2.8rem", color: "white", textTransform: "uppercase", lineHeight: "1.1" }}>
              {movie.title}
            </h1>

            <div style={{ display: "flex", gap: "16px", color: "var(--text-secondary)", fontSize: "0.95rem" }}>
              <span>{movie.genre}</span>
              <span>•</span>
              <span>{movie.duration}</span>
            </div>
          </div>

        </div>
      </section>

      {/* Booking client implementation */}
      <section style={{ padding: "40px 0 80px" }}>
        <div className="container">
          <MovieBookingClient movie={movie} initialBooking={resolvedSearchParams} />
        </div>
      </section>
      
      {/* Media Query Injector (to show/hide poster on mobile/desktop) */}
      <style dangerouslySetInnerHTML={{__html: `
        @media(min-width: 768px) {
          div[style*="display: none"] {
            display: block !important;
          }
        }
      `}} />
    </div>
  );
}
