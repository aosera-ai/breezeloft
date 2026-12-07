"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Download } from "lucide-react";
import { villas } from "./content";

const bookingCalendar = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "America/Bahia_Banderas", year: "numeric", month: "2-digit", day: "2-digit",
});
const largestCapacity = Math.max(...villas.map(villa => villa.guests));

export function Inquiry({ initialHouse, recipient }: { initialHouse?: string; recipient?: string }) {
  const [arrival, setArrival] = useState("");
  const [departure, setDeparture] = useState("");
  const [house, setHouse] = useState(initialHouse ?? "");
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");
  const houseInfo = villas.find(villa => villa.slug === house);
  const localToday = bookingCalendar.format(new Date());
  const earliestDeparture = arrival
    ? new Date(Date.parse(arrival) + 86_400_000).toISOString().slice(0, 10)
    : localToday;
  const subject = "Breeze Loft stay inquiry";

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (arrival < localToday || departure <= arrival) {
      setError("Choose a future stay with check-out after check-in.");
      return;
    }
    const data = new FormData(event.currentTarget);
    const message = [
      "Hello Breeze Loft,",
      "",
      "I’d like to ask about a stay.",
      "",
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `House: ${houseInfo?.name ?? "Any house"}`,
      `Check-in: ${arrival}`,
      `Check-out: ${departure}`,
      `Guests: ${data.get("guests")}`,
      "",
      String(data.get("message") ?? ""),
    ].join("\n");
    setError("");
    setDraft(message);
  }

  return (
    <form className="inquiry-form" onSubmit={submit} onChange={() => { setDraft(""); setError(""); }}>
      <div className="form-grid">
        <label>Full name<input name="name" type="text" autoComplete="name" required maxLength={100} /></label>
        <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={180} /></label>
        <label>Check-in<input name="arrival" type="date" required value={arrival} min={localToday} onChange={event => setArrival(event.target.value)} /></label>
        <label>Check-out<input name="departure" type="date" required value={departure} min={earliestDeparture} onChange={event => setDeparture(event.target.value)} /></label>
        <label><span id="inquiry-house-label">House</span><select name="house" aria-labelledby="inquiry-house-label" value={house} onChange={event => setHouse(event.target.value)}>
          <option value="">Any house</option>
          {villas.map(villa => <option key={villa.slug} value={villa.slug}>{villa.name}</option>)}
        </select></label>
        <label>Guests<input name="guests" type="number" min={1} max={houseInfo?.guests ?? largestCapacity} defaultValue={2} required /></label>
        <label className="form-wide">Anything we should know? <span className="optional">(optional)</span><textarea name="message" rows={4} maxLength={1200} /></label>
      </div>
      {error && <p className="form-error" role="alert">{error}</p>}
      <button type="submit" className="button">Prepare inquiry <ArrowUpRight size={17} /></button>
      {draft && (
        <div className="inquiry-result" role="status">
          <p>{recipient ? "Your draft is ready. Open it in your email app to send it." : "Your draft is ready to save. This site does not have a booking email configured."}</p>
          {recipient ? (
            <a className="text-link" href={`mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(draft)}`}>Open email draft <ArrowUpRight size={17} /></a>
          ) : (
            <a className="text-link" href={`data:text/plain;charset=utf-8,${encodeURIComponent(draft)}`} download="breeze-loft-inquiry.txt">Download inquiry <Download size={17} /></a>
          )}
        </div>
      )}
    </form>
  );
}
