"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function MovieBookingClient({ movie, initialBooking }) {
  const [selectedTheater, setSelectedTheater] = useState("Bashundhara City");
  const [selectedDate, setSelectedDate] = useState("Today, Jul 7");
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedFormat, setSelectedFormat] = useState("2D");
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingStep, setBookingStep] = useState(1); // 1: Seats, 2: Payment, 3: Success
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [seatTier, setSeatTier] = useState("Premium"); // Premium, VIP, Regular
  
  const ticketPrices = {
    Regular: 450,
    Premium: 700,
    VIP: 1500
  };

  const dates = ["Today, Jul 7", "Tomorrow, Jul 8", "Thu, Jul 9", "Fri, Jul 10"];
  const theaters = ["Bashundhara City", "SKS Tower", "Shimanto Shombhar", "Sony Square"];
  
  // Seat layout: 6 rows, 10 seats per row
  const rows = ["A", "B", "C", "D", "E", "F"];
  const seatsPerRow = 10;
  
  // Mock occupied seats
  const occupiedSeats = ["A3", "A4", "B7", "C2", "C3", "D5", "D6", "F1", "F10"];

  useEffect(() => {
    if (initialBooking && initialBooking.booking === "true") {
      if (initialBooking.theater) setSelectedTheater(initialBooking.theater);
      if (initialBooking.time) setSelectedTime(initialBooking.time);
      if (initialBooking.format) setSelectedFormat(initialBooking.format);
      if (initialBooking.date) setSelectedDate(initialBooking.date === "Today" ? "Today, Jul 7" : initialBooking.date);
      setIsBookingOpen(true);
    }
  }, [initialBooking]);

  const handleSeatClick = (seatId) => {
    if (occupiedSeats.includes(seatId)) return;
    
    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(selectedSeats.filter(seat => seat !== seatId));
    } else {
      setSelectedSeats([...selectedSeats, seatId]);
    }
  };

  const resetBooking = () => {
    setIsBookingOpen(false);
    setBookingStep(1);
    setSelectedSeats([]);
  };

  const handleTimeSelect = (time, format) => {
    setSelectedTime(time);
    setSelectedFormat(format);
    setBookingStep(1);
    setIsBookingOpen(true);
  };

  const getSubtotal = () => {
    return selectedSeats.length * ticketPrices[seatTier];
  };

  const getConvenienceFee = () => {
    return selectedSeats.length > 0 ? 50 * selectedSeats.length : 0;
  };

  const getTotalPrice = () => {
    return getSubtotal() + getConvenienceFee();
  };

  const bookingId = "ST-" + Math.floor(100000 + Math.random() * 900000);

  return (
    <div>
      {/* Dynamic details section */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "50px", marginTop: "40px" }}>
        
        {/* Left column: Movie Details */}
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div>
            <h2 style={{ fontSize: "1.8rem", color: "white", borderBottom: "1px solid rgba(255,255,255,0.05)", paddingBottom: "12px", marginBottom: "16px" }}>Synopsis</h2>
            <p style={{ color: "var(--text-secondary)", lineHeight: "1.8", fontSize: "1.05rem" }}>
              {movie.synopsis}
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
            <div>
              <h4 style={{ color: "var(--text-muted)", fontSize: "0.85rem", textTransform: "uppercase" }}>Director</h4>
              <p style={{ color: "white", fontWeight: "600", marginTop: "4px" }}>{movie.director}</p>
            </div>
            <div>
              <h4 style={{ color: "var(--text-muted)", fontSize: "0.85rem", textTransform: "uppercase" }}>Release Date</h4>
              <p style={{ color: "white", fontWeight: "600", marginTop: "4px" }}>{movie.releaseDate}</p>
            </div>
            <div style={{ gridColumn: "span 2" }}>
              <h4 style={{ color: "var(--text-muted)", fontSize: "0.85rem", textTransform: "uppercase" }}>Cast</h4>
              <p style={{ color: "white", fontWeight: "500", marginTop: "4px", lineHeight: "1.4" }}>
                {movie.cast.join(", ")}
              </p>
            </div>
          </div>
        </div>

        {/* Right column: Showtime selector panel */}
        <div className="glass-panel" style={{ padding: "30px" }}>
          <h2 style={{ fontSize: "1.5rem", color: "white", marginBottom: "20px" }}>Showtimes & Tickets</h2>
          
          {/* Theater selection */}
          <div style={{ marginBottom: "20px" }}>
            <label style={{ fontSize: "0.85rem", color: "var(--text-secondary)", display: "block", marginBottom: "8px", fontWeight: "600" }}>Select Location</label>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              {theaters.map(t => (
                <button 
                  key={t} 
                  className={`btn ${selectedTheater === t ? "btn-primary" : "btn-secondary"}`}
                  onClick={() => setSelectedTheater(t)}
                  style={{ padding: "8px 16px", fontSize: "0.8rem", borderRadius: "8px" }}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Date selection */}
          <div style={{ marginBottom: "24px" }}>
            <label style={{ fontSize: "0.85rem", color: "var(--text-secondary)", display: "block", marginBottom: "8px", fontWeight: "600" }}>Select Date</label>
            <div style={{ display: "flex", gap: "8px", overflowX: "auto" }}>
              {dates.map(d => (
                <button 
                  key={d} 
                  className={`btn ${selectedDate === d ? "btn-primary" : "btn-secondary"}`}
                  onClick={() => setSelectedDate(d)}
                  style={{ padding: "8px 16px", fontSize: "0.8rem", borderRadius: "8px", whiteSpace: "nowrap" }}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          {/* Showtime filters */}
          <div style={{ display: "flex", flexDirection: "column", gap: "20px", borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: "20px" }}>
            {movie.schedules[selectedTheater] ? (
              movie.schedules[selectedTheater].map(formatGroup => (
                <div key={formatGroup.format} style={{ display: "grid", gridTemplateColumns: "80px 1fr", gap: "10px", alignItems: "center" }}>
                  <span className="badge badge-accent" style={{ justifyContent: "center", width: "70px" }}>{formatGroup.format}</span>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                    {formatGroup.times.map(time => (
                      <button 
                        key={time} 
                        className="btn btn-secondary" 
                        onClick={() => handleTimeSelect(time, formatGroup.format)}
                        style={{ padding: "8px 14px", fontSize: "0.85rem", borderRadius: "6px", background: "rgba(229, 9, 20, 0.05)", borderColor: "rgba(229, 9, 20, 0.15)" }}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              ))
            ) : (
              <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>No showtimes scheduled for this theater on selected date.</p>
            )}
          </div>
        </div>

      </div>

      {/* Booking Modal Flow */}
      {isBookingOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <button className="modal-close" onClick={resetBooking}>✕</button>
            
            {/* Steps Nav indicator */}
            <div style={{ display: "flex", borderBottom: "1px solid rgba(255,255,255,0.05)", padding: "24px 30px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <span style={{ fontSize: "1.2rem", fontWeight: "800", color: "var(--accent)" }}>★ Ticket Booking</span>
                <span style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>• {movie.title} • {selectedTheater} • {selectedDate} ({selectedTime} | {selectedFormat})</span>
              </div>
            </div>

            {/* STEP 1: Seat Selection */}
            {bookingStep === 1 && (
              <div style={{ padding: "30px", display: "grid", gridTemplateColumns: "1fr 320px", gap: "40px" }}>
                
                {/* Seat Map Column */}
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                  {/* Screen Representation */}
                  <div style={{ width: "80%", textAlign: "center", marginBottom: "40px" }}>
                    <div style={{ 
                      height: "8px", 
                      background: "linear-gradient(to right, transparent, var(--primary) 30%, var(--primary) 70%, transparent)", 
                      borderRadius: "50%",
                      boxShadow: "0 4px 20px var(--primary)"
                    }} />
                    <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.2em", display: "block", marginTop: "8px" }}>
                      SCREEN THIS WAY
                    </span>
                  </div>

                  {/* Seats Grid */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "10px", width: "100%", maxWidth: "450px" }}>
                    {rows.map((row) => (
                      <div key={row} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px" }}>
                        <span style={{ color: "var(--text-muted)", width: "20px", fontWeight: "600", fontSize: "0.85rem" }}>{row}</span>
                        <div style={{ display: "flex", gap: "8px" }}>
                          {Array.from({ length: seatsPerRow }).map((_, index) => {
                            const seatNumber = index + 1;
                            const seatId = `${row}${seatNumber}`;
                            const isOccupied = occupiedSeats.includes(seatId);
                            const isSelected = selectedSeats.includes(seatId);
                            
                            let seatColor = "rgba(255, 255, 255, 0.15)";
                            let cursorType = "pointer";
                            if (isOccupied) {
                              seatColor = "#3a3c42";
                              cursorType = "not-allowed";
                            } else if (isSelected) {
                              seatColor = "var(--primary)";
                            }

                            return (
                              <button
                                key={seatId}
                                onClick={() => handleSeatClick(seatId)}
                                disabled={isOccupied}
                                style={{
                                  width: "28px",
                                  height: "28px",
                                  borderRadius: "6px",
                                  background: seatColor,
                                  border: isSelected ? "1px solid #ff5252" : "1px solid rgba(255,255,255,0.05)",
                                  color: isOccupied ? "#60646c" : "white",
                                  fontSize: "0.7rem",
                                  fontWeight: "700",
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  cursor: cursorType,
                                  transition: "all 0.2s ease"
                                }}
                                title={isOccupied ? "Occupied" : `Seat ${seatId}`}
                              >
                                {seatNumber}
                              </button>
                            );
                          })}
                        </div>
                        <span style={{ color: "var(--text-muted)", width: "20px", fontWeight: "600", fontSize: "0.85rem" }}>{row}</span>
                      </div>
                    ))}
                  </div>

                  {/* Seat Legend */}
                  <div style={{ display: "flex", gap: "24px", marginTop: "40px", fontSize: "0.8rem", color: "var(--text-secondary)" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <span style={{ width: "16px", height: "16px", borderRadius: "4px", background: "rgba(255, 255, 255, 0.15)", display: "inline-block" }} />
                      <span>Available</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <span style={{ width: "16px", height: "16px", borderRadius: "4px", background: "var(--primary)", display: "inline-block" }} />
                      <span>Selected</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <span style={{ width: "16px", height: "16px", borderRadius: "4px", background: "#3a3c42", display: "inline-block" }} />
                      <span>Occupied</span>
                    </div>
                  </div>
                </div>

                {/* Booking Pricing Panel Column */}
                <div style={{ borderLeft: "1px solid rgba(255,255,255,0.05)", paddingLeft: "30px", display: "flex", flexDirection: "column", gap: "24px" }}>
                  <div>
                    <h3 style={{ fontSize: "1.1rem", color: "white", marginBottom: "12px" }}>Ticket Tier</h3>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      {Object.keys(ticketPrices).map(tier => (
                        <label key={tier} style={{ 
                          display: "flex", 
                          alignItems: "center", 
                          justifyContent: "space-between", 
                          padding: "12px 16px", 
                          borderRadius: "10px", 
                          background: seatTier === tier ? "rgba(255,184,0,0.1)" : "rgba(255,255,255,0.02)",
                          border: seatTier === tier ? "1px solid var(--accent)" : "1px solid rgba(255,255,255,0.05)",
                          cursor: "pointer"
                        }}>
                          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                            <input 
                              type="radio" 
                              name="seatTier" 
                              checked={seatTier === tier}
                              onChange={() => setSeatTier(tier)}
                            />
                            <span style={{ fontWeight: "600", color: "white" }}>{tier}</span>
                          </div>
                          <span style={{ color: "var(--accent)", fontWeight: "700" }}>{ticketPrices[tier]} BDT</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: "20px" }}>
                    <h3 style={{ fontSize: "1.1rem", color: "white", marginBottom: "12px" }}>Order Summary</h3>
                    <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "0.9rem", color: "var(--text-secondary)" }}>
                      <div style={{ display: "flex", justifyContent: "space-between" }}>
                        <span>Seats ({selectedSeats.length || 0}):</span>
                        <strong style={{ color: "white" }}>{selectedSeats.length > 0 ? selectedSeats.join(", ") : "None"}</strong>
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between" }}>
                        <span>Subtotal:</span>
                        <span>{getSubtotal()} BDT</span>
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between" }}>
                        <span>Convenience Fee:</span>
                        <span>{getConvenienceFee()} BDT</span>
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "1.1rem", color: "white", fontWeight: "700", borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: "10px", marginTop: "10px" }}>
                        <span>Total:</span>
                        <span style={{ color: "var(--accent)" }}>{getTotalPrice()} BDT</span>
                      </div>
                    </div>
                  </div>

                  <button 
                    className="btn btn-primary" 
                    disabled={selectedSeats.length === 0}
                    onClick={() => setBookingStep(2)}
                    style={{ width: "100%", marginTop: "auto", opacity: selectedSeats.length === 0 ? 0.5 : 1 }}
                  >
                    Proceed to Payment &rarr;
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: Checkout / Payment */}
            {bookingStep === 2 && (
              <div style={{ padding: "30px", display: "grid", gridTemplateColumns: "1fr 320px", gap: "40px" }}>
                {/* Payment Methods */}
                <div>
                  <h3 style={{ fontSize: "1.3rem", color: "white", marginBottom: "20px" }}>Select Payment Method</h3>
                  
                  {/* Digital Wallet Options */}
                  <div style={{ display: "flex", gap: "16px", marginBottom: "24px" }}>
                    <div style={{ 
                      flex: 1, 
                      padding: "20px", 
                      borderRadius: "12px", 
                      border: "1px solid rgba(229, 9, 20, 0.3)", 
                      background: "rgba(229, 9, 20, 0.05)",
                      display: "flex", 
                      flexDirection: "column", 
                      alignItems: "center", 
                      gap: "10px",
                      cursor: "pointer"
                    }}>
                      <span style={{ background: "#e2125a", color: "white", fontWeight: "900", padding: "4px 12px", borderRadius: "8px", fontSize: "1.1rem" }}>bKash</span>
                      <span style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>Mobile Banking</span>
                    </div>
                    <div style={{ 
                      flex: 1, 
                      padding: "20px", 
                      borderRadius: "12px", 
                      border: "1px solid rgba(255,255,255,0.05)", 
                      background: "rgba(255,255,255,0.02)",
                      display: "flex", 
                      flexDirection: "column", 
                      alignItems: "center", 
                      gap: "10px",
                      cursor: "pointer"
                    }}>
                      <span style={{ background: "#f26522", color: "white", fontWeight: "900", padding: "4px 12px", borderRadius: "8px", fontSize: "1.1rem" }}>Nagad</span>
                      <span style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>Mobile Banking</span>
                    </div>
                  </div>

                  {/* Payment Details Input Mockup */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                      <label style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>Enter bKash Mobile Number</label>
                      <input type="text" className="form-input" placeholder="e.g. 017XXXXXXXX" style={{ borderRadius: "8px" }} />
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                      <label style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>Enter 4-Digit bKash PIN</label>
                      <input type="password" className="form-input" placeholder="••••" maxLength="4" style={{ borderRadius: "8px" }} />
                    </div>
                    <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
                      * Your payment is secure. We do not store your PIN. Standard terms of Show Motion Limited apply.
                    </div>
                  </div>
                </div>

                {/* Confirm pricing summary */}
                <div style={{ borderLeft: "1px solid rgba(255,255,255,0.05)", paddingLeft: "30px", display: "flex", flexDirection: "column", gap: "20px" }}>
                  <h3 style={{ fontSize: "1.1rem", color: "white" }}>Ticket Summary</h3>
                  
                  <div style={{ fontSize: "0.9rem", color: "var(--text-secondary)", display: "flex", flexDirection: "column", gap: "12px" }}>
                    <div>
                      <span style={{ display: "block", color: "var(--text-muted)" }}>Seats:</span>
                      <span style={{ fontSize: "1.1rem", color: "white", fontWeight: "700" }}>{selectedSeats.join(", ")}</span>
                    </div>
                    <div>
                      <span style={{ display: "block", color: "var(--text-muted)" }}>Tier:</span>
                      <span style={{ color: "white" }}>{seatTier}</span>
                    </div>
                    <div>
                      <span style={{ display: "block", color: "var(--text-muted)" }}>Amount Due:</span>
                      <span style={{ fontSize: "1.3rem", color: "var(--accent)", fontWeight: "800" }}>{getTotalPrice()} BDT</span>
                    </div>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "auto" }}>
                    <button 
                      className="btn btn-primary" 
                      onClick={() => setBookingStep(3)}
                      style={{ width: "100%" }}
                    >
                      Confirm Payment
                    </button>
                    <button 
                      className="btn btn-secondary" 
                      onClick={() => setBookingStep(1)}
                      style={{ width: "100%" }}
                    >
                      &larr; Back to Seats
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 3: Booking Success Ticket Confirmation */}
            {bookingStep === 3 && (
              <div style={{ padding: "40px 30px", display: "flex", flexDirection: "column", alignItems: "center", gap: "30px" }}>
                
                {/* Success Banner */}
                <div style={{ textAlign: "center" }}>
                  <span style={{ fontSize: "3rem" }}>🎉</span>
                  <h2 style={{ fontSize: "1.8rem", color: "white", marginTop: "10px" }}>Tickets Booked Successfully!</h2>
                  <p style={{ color: "var(--text-secondary)", marginTop: "4px" }}>
                    Your booking confirmation and SMS tickets have been issued.
                  </p>
                </div>

                {/* Cinema Ticket representation */}
                <div className="glass-panel" style={{ 
                  width: "100%", 
                  maxWidth: "480px", 
                  background: "#161824", 
                  border: "1px dashed var(--border-glass-hover)", 
                  borderRadius: "16px",
                  overflow: "hidden"
                }}>
                  {/* Ticket Header */}
                  <div style={{ background: "var(--primary)", padding: "16px 24px", color: "white", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontWeight: "800", letterSpacing: "0.05em" }}>STAR CINEPLEX TICKET</span>
                    <span style={{ fontSize: "0.8rem", fontWeight: "700" }}>{selectedFormat}</span>
                  </div>

                  {/* Ticket Body */}
                  <div style={{ padding: "24px", display: "grid", gridTemplateColumns: "1fr 120px", gap: "20px" }}>
                    
                    {/* Left text */}
                    <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                      <div>
                        <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", display: "block" }}>MOVIE</span>
                        <strong style={{ color: "white", fontSize: "1.2rem" }}>{movie.title}</strong>
                      </div>
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                        <div>
                          <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", display: "block" }}>THEATER</span>
                          <span style={{ color: "white", fontSize: "0.9rem" }}>{selectedTheater}</span>
                        </div>
                        <div>
                          <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", display: "block" }}>DATE</span>
                          <span style={{ color: "white", fontSize: "0.9rem" }}>{selectedDate}</span>
                        </div>
                        <div>
                          <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", display: "block" }}>SHOWTIME</span>
                          <span style={{ color: "white", fontSize: "0.9rem" }}>{selectedTime}</span>
                        </div>
                        <div>
                          <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", display: "block" }}>SEATS</span>
                          <span style={{ color: "var(--accent)", fontSize: "1rem", fontWeight: "700" }}>{selectedSeats.join(", ")}</span>
                        </div>
                      </div>
                      <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: "10px" }}>
                        <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", display: "block" }}>BOOKING ID</span>
                        <code style={{ color: "white", fontSize: "1rem", letterSpacing: "1px" }}>{bookingId}</code>
                      </div>
                    </div>

                    {/* Right column: Mock QR Code */}
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "8px" }}>
                      <div style={{ 
                        width: "110px", 
                        height: "110px", 
                        background: "white", 
                        padding: "8px", 
                        borderRadius: "8px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center"
                      }}>
                        {/* Minimalist QR representation using nested flex divs */}
                        <div style={{ 
                          width: "94px", 
                          height: "94px", 
                          backgroundImage: "radial-gradient(black 30%, transparent 35%), linear-gradient(45deg, black 25%, transparent 25%, transparent 75%, black 75%), linear-gradient(45deg, black 25%, transparent 25%, transparent 75%, black 75%)",
                          backgroundSize: "16px 16px, 12px 12px, 8px 8px",
                          backgroundColor: "#fff"
                        }} />
                      </div>
                      <span style={{ fontSize: "0.7rem", color: "var(--text-muted)", textAlign: "center" }}>SCAN AT HALL</span>
                    </div>

                  </div>
                </div>

                {/* Print/Exit button */}
                <div style={{ display: "flex", gap: "16px" }}>
                  <button className="btn btn-primary" onClick={resetBooking}>
                    Back to Home
                  </button>
                  <button className="btn btn-secondary" onClick={() => window.print()}>
                    Print Ticket
                  </button>
                </div>

              </div>
            )}

          </div>
        </div>
      )}
    </div>
  );
}
