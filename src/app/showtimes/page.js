import Link from "next/link";

export const metadata = {
  title: "Movie Showtimes & Schedules | Buy Tickets Online",
  description: "Check the latest movie showtimes and schedules across all Star Cineplex theaters in Dhaka and Chittagong. Book your tickets online today.",
  alternates: {
    canonical: "/showtimes",
  },
};

export default function ShowtimesPage() {
  const dates = [
    { label: "Today, Jul 7", value: "2026-07-07" },
    { label: "Tomorrow, Jul 8", value: "2026-07-08" },
    { label: "Thu, Jul 9", value: "2026-07-09" },
    { label: "Fri, Jul 10", value: "2026-07-10" },
  ];

  const locations = [
    "All Locations",
    "Bashundhara City",
    "SKS Tower",
    "Shimanto Shombhar",
    "Sony Square",
    "Bali Arcade",
  ];

  const scheduleData = [
    {
      movieId: "bonolota-express",
      title: "Bonolota Express",
      genre: "Drama / Romance",
      duration: "2h 15m",
      rating: "8.4",
      formats: [
        {
          type: "2D",
          times: ["11:00 AM", "2:15 PM", "5:30 PM", "8:45 PM"],
        },
        {
          type: "IMAX",
          times: ["12:30 PM", "3:45 PM", "7:00 PM", "10:15 PM"],
        }
      ],
      theaters: ["Bashundhara City", "SKS Tower", "Shimanto Shombhar"],
    },
    {
      movieId: "toofan",
      title: "Toofan",
      genre: "Action / Thriller",
      duration: "2h 30m",
      rating: "8.9",
      formats: [
        {
          type: "2D",
          times: ["10:30 AM", "1:30 PM", "4:30 PM", "7:30 PM", "10:30 PM"],
        },
        {
          type: "3D",
          times: ["12:00 PM", "3:00 PM", "6:00 PM", "9:00 PM"],
        }
      ],
      theaters: ["Bashundhara City", "SKS Tower", "Sony Square", "Bali Arcade"],
    },
    {
      movieId: "spider-man",
      title: "Spider-Man: Beyond the Spider-Verse",
      genre: "Animation / Sci-Fi",
      duration: "2h 20m",
      rating: "9.1",
      formats: [
        {
          type: "IMAX 3D",
          times: ["10:00 AM", "1:15 PM", "4:30 PM", "7:45 PM", "11:00 PM"],
        }
      ],
      theaters: ["Bashundhara City", "SKS Tower"],
    },
  ];

  return (
    <div style={{ padding: "40px 0 80px" }}>
      <div className="container">
        {/* Page Title & Breadcrumb */}
        <div style={{ marginBottom: "30px" }}>
          <div style={{ fontSize: "0.85rem", color: "var(--text-muted)", display: "flex", gap: "8px", marginBottom: "8px" }}>
            <Link href="/" style={{ color: "var(--text-secondary)" }}>Home</Link>
            <span>/</span>
            <span>Showtimes</span>
          </div>
          <h1 style={{ fontSize: "2.5rem", color: "white" }}>Star Cineplex Showtimes</h1>
          <p style={{ color: "var(--text-secondary)", marginTop: "4px" }}>
            Select your preferred theater, date, and movie to book tickets.
          </p>
        </div>

        {/* Filters Panel */}
        <div className="glass-panel" style={{ padding: "20px", display: "flex", flexWrap: "wrap", gap: "20px", marginBottom: "40px" }}>
          {/* Location Selector */}
          <div style={{ display: "flex", flexDirection: "column", gap: "8px", flex: "1 1 200px" }}>
            <label style={{ fontSize: "0.8rem", color: "var(--text-secondary)", fontWeight: "600" }}>Select Theater</label>
            <select className="form-input" style={{ width: "100%", borderRadius: "8px", background: "#161824" }}>
              {locations.map(loc => (
                <option key={loc} value={loc}>{loc}</option>
              ))}
            </select>
          </div>

          {/* Date Selector */}
          <div style={{ display: "flex", flexDirection: "column", gap: "8px", flex: "2 1 400px" }}>
            <label style={{ fontSize: "0.8rem", color: "var(--text-secondary)", fontWeight: "600" }}>Select Date</label>
            <div style={{ display: "flex", gap: "10px", overflowX: "auto" }}>
              {dates.map((date, idx) => (
                <button key={date.value} className={`btn ${idx === 0 ? 'btn-primary' : 'btn-secondary'}`} style={{ 
                  borderRadius: "8px", 
                  padding: "10px 16px",
                  fontSize: "0.85rem",
                  whiteSpace: "nowrap"
                }}>
                  {date.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Schedule Listing */}
        <div style={{ display: "flex", flexDirection: "column", gap: "30px" }}>
          {scheduleData.map((movie) => (
            <div key={movie.movieId} className="glass-panel" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "20px" }}>
              
              {/* Movie info top */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "16px", borderBottom: "1px solid rgba(255,255,255,0.05)", paddingBottom: "16px" }}>
                <div>
                  <h2 style={{ fontSize: "1.6rem", color: "white" }}>
                    <Link href={`/movies/${movie.movieId}`} style={{ hover: { color: "var(--primary)" } }}>
                      {movie.title}
                    </Link>
                  </h2>
                  <div style={{ display: "flex", gap: "12px", alignItems: "center", marginTop: "6px", fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                    <span>{movie.genre}</span>
                    <span>•</span>
                    <span>{movie.duration}</span>
                    <span>•</span>
                    <span style={{ color: "var(--accent)", fontWeight: "700" }}>★ {movie.rating}</span>
                  </div>
                </div>
                <div style={{ display: "flex", gap: "8px" }}>
                  <Link href={`/movies/${movie.movieId}`} className="btn btn-secondary" style={{ padding: "8px 16px", fontSize: "0.8rem" }}>
                    Movie Info
                  </Link>
                </div>
              </div>

              {/* Formats and times grid */}
              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                {movie.formats.map((format) => (
                  <div key={format.type} style={{ display: "grid", gridTemplateColumns: "100px 1fr", gap: "20px", alignItems: "center" }}>
                    {/* Format tag */}
                    <div>
                      <span className="badge badge-accent" style={{ fontSize: "0.8rem", width: "80px", justifyContent: "center" }}>
                        {format.type}
                      </span>
                    </div>

                    {/* Showtimes row */}
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                      {format.times.map((time) => (
                        <Link
                          key={time}
                          href={`/movies/${movie.movieId}?booking=true&theater=Bashundhara+City&time=${encodeURIComponent(time)}&format=${format.type}&date=Today`}
                          className="btn btn-secondary"
                          style={{
                            padding: "10px 20px",
                            fontSize: "0.85rem",
                            borderRadius: "8px",
                            background: "rgba(229, 9, 20, 0.05)",
                            borderColor: "rgba(229, 9, 20, 0.2)",
                            fontWeight: "500",
                          }}
                          // Add pseudo hover classes in layout.js or styles
                        >
                          {time}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Theater locations disclaimer */}
              <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                Showing at: {movie.theaters.join(", ")}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
