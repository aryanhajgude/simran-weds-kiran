(() => {
  const data = window.WEDDING_CONFIG || {};
  const $ = (id) => document.getElementById(id);
  const safe = (value, fallback = "") => (value == null || String(value).trim() === "" ? fallback : String(value));

  const formatDate = (iso, options = { day: "numeric", month: "long", year: "numeric" }) => {
    if (!iso) return "Date to be announced";
    const [year, month, day] = iso.split("-").map(Number);
    const date = new Date(year, month - 1, day);
    return new Intl.DateTimeFormat("en-IN", options).format(date);
  };
  const formatTime = (time) => {
    if (!time) return "Time to be announced";
    const [hours, minutes] = time.split(":").map(Number);
    const date = new Date();
    date.setHours(hours, minutes || 0, 0, 0);
    return new Intl.DateTimeFormat("en-IN", { hour: "numeric", minute: "2-digit", hour12: true }).format(date);
  };
  const mapsLink = (address) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address || "")}`;
  const setText = (id, value) => { if ($(id)) $(id).textContent = value; };

  const couple = `${safe(data.brideName, "Bride Name")} & ${safe(data.groomName, "Groom Name")}`;
  const weddingDateText = formatDate(data.weddingDate);
  document.title = `${couple} | Wedding Invitation`;
  setText("brand-names", couple);
  setText("bride-name", safe(data.brideName, "Bride Name"));
  setText("groom-name", safe(data.groomName, "Groom Name"));
  setText("welcome-line", safe(data.welcomeLine, "Together with our families, we invite you to celebrate with us."));
  setText("short-note", safe(data.shortNote, "Two hearts, one beautiful beginning."));
  setText("hero-date", weddingDateText);
  setText("countdown-date-label", `Join us on ${weddingDateText} for a day filled with love and laughter.`);
  setText("closing-names", couple);
  setText("closing-date", weddingDateText);
  setText("hashtag", safe(data.hashtag, "#OurForeverBegins"));
  setText("venue-name", safe(data.venueName, "Wedding Venue"));
  setText("map-venue-name", safe(data.venueName, "Wedding Venue"));
  setText("venue-address", safe(data.venueAddress, "Venue address to be announced"));
  setText("map-venue-address", safe(data.venueAddress, "Venue address to be announced"));

  const events = Array.isArray(data.events) ? data.events : [];
  const eventList = $("event-list");
  if (events.length) {
    eventList.innerHTML = events.map((event, index) => {
      const date = event.date ? new Date(`${event.date}T12:00:00`) : null;
      const day = date ? new Intl.DateTimeFormat("en-IN", { day: "2-digit" }).format(date) : "--";
      const month = date ? new Intl.DateTimeFormat("en-IN", { month: "short", year: "numeric" }).format(date).toUpperCase() : "DATE TBD";
      const time = safe(event.displayTime, event.time ? `${formatTime(event.time)}${event.endTime ? ` — ${formatTime(event.endTime)}` : ""}` : "Time to be announced");
      const address = safe(event.venueAddress, safe(data.venueAddress, "Venue details to be announced"));
      const place = safe(event.venueName, safe(data.venueName, "Venue to be announced"));
      return `
        <article class="event-card">
          <div class="event-card-main">
            <div class="event-number">CELEBRATION 0${index + 1}</div>
            <h3>${escapeHtml(safe(event.name, "Celebration"))}</h3>
            <div class="event-note">${escapeHtml(safe(event.note, "A special moment we would love to share with you."))}</div>
          </div>
          <div class="event-meta">
            <div class="meta-line"><span class="meta-icon">◷</span><span>${escapeHtml(time)}</span></div>
            <div class="meta-line"><span class="meta-icon">⌖</span><span>${escapeHtml(place)}<br>${escapeHtml(address)}</span></div>
          </div>
          <div class="event-when">
            <span class="event-day">${day}</span><span class="event-month">${month}</span>
            <span class="event-time">${escapeHtml(safe(event.displayTime, event.time ? formatTime(event.time) : "TIME TBD"))}</span>
            <a class="event-directions" href="${escapeAttribute(event.mapsUrl || mapsLink(address))}" target="_blank" rel="noopener">Directions ↗</a>
          </div>
        </article>`;
    }).join("");
  } else {
    eventList.innerHTML = '<p class="section-intro">Celebration details will be announced soon.</p>';
  }

  const mainAddress = safe(data.venueAddress, "");
  $("directions-link").href = safe(data.mapsUrl, mapsLink(mainAddress));
  $("directions-link").setAttribute("aria-label", `Get directions to ${safe(data.venueName, "the wedding venue")}`);

  const renderFamily = (id, names) => {
    const list = Array.isArray(names) ? names : [];
    $(id).innerHTML = list.length ? list.map(name => `<span>${escapeHtml(name)}</span>`).join("") : '<span>With love and blessings</span>';
  };
  renderFamily("bride-family", data.families?.bride);
  renderFamily("groom-family", data.families?.groom);

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  }
  function escapeAttribute(value) { return escapeHtml(value); }

  function getWeddingMoment() {
    const date = safe(data.weddingDate, "2027-02-14");
    const time = safe(data.weddingTime, "18:00");
    return new Date(`${date}T${time}:00`);
  }
  function updateCountdown() {
    const target = getWeddingMoment().getTime();
    const difference = target - Date.now();
    if (Number.isNaN(target) || difference <= 0) {
      ["days", "hours", "minutes", "seconds"].forEach(id => setText(id, "00"));
      setText("countdown-date-label", difference <= 0 ? "The celebration day is here. Let the memories begin!" : "Our special day is coming soon.");
      return;
    }
    const days = Math.floor(difference / 86400000);
    const hours = Math.floor((difference % 86400000) / 3600000);
    const minutes = Math.floor((difference % 3600000) / 60000);
    const seconds = Math.floor((difference % 60000) / 1000);
    setText("days", String(days).padStart(2, "0"));
    setText("hours", String(hours).padStart(2, "0"));
    setText("minutes", String(minutes).padStart(2, "0"));
    setText("seconds", String(seconds).padStart(2, "0"));
  }
  updateCountdown();
  window.setInterval(updateCountdown, 1000);

  $("calendar-button").addEventListener("click", () => {
    const start = getWeddingMoment();
    const end = new Date(start.getTime() + 4 * 60 * 60 * 1000);
    const stamp = (date) => date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
    const escapeIcs = (value) => String(value || "").replace(/\\/g, "\\\\").replace(/,/g, "\\,").replace(/;/g, "\\;").replace(/\n/g, "\\n");
    const content = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Wedding Invitation//EN", "CALSCALE:GREGORIAN", "BEGIN:VEVENT",
      `UID:${Date.now()}@wedding-invitation`, `DTSTAMP:${stamp(new Date())}`, `DTSTART:${stamp(start)}`, `DTEND:${stamp(end)}`,
      `SUMMARY:${escapeIcs(`Wedding: ${couple}`)}`,
      `LOCATION:${escapeIcs(`${safe(data.venueName, "Wedding Venue")}, ${mainAddress}`)}`,
      `DESCRIPTION:${escapeIcs(safe(data.shortNote, "Join us to celebrate our wedding."))}`,
      "END:VEVENT", "END:VCALENDAR"
    ].join("\r\n");
    const blob = new Blob([content], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url; link.download = "wedding-invitation.ics"; link.click();
    URL.revokeObjectURL(url);
  });

  $("share-button").addEventListener("click", async () => {
    const shareData = { title: `${couple} | Wedding Invitation`, text: `You are invited! Join us to celebrate ${couple}.`, url: window.location.href };
    try {
      if (navigator.share) await navigator.share(shareData);
      else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(window.location.href);
        const button = $("share-button");
        const oldText = button.innerHTML;
        button.textContent = "Link copied ✓";
        window.setTimeout(() => { button.innerHTML = oldText; }, 1800);
      } else window.prompt("Copy your invitation link:", window.location.href);
    } catch (error) {
      if (error?.name !== "AbortError") window.prompt("Copy your invitation link:", window.location.href);
    }
  });

  if (safe(data.rsvpPhone, "").replace(/\D/g, "")) {
    const phone = safe(data.rsvpPhone).replace(/\D/g, "");
    $("rsvp-link").href = `https://wa.me/${phone}?text=${encodeURIComponent(safe(data.rsvpMessage, `Hello! I would love to attend ${couple}'s wedding.`))}`;
    $("rsvp-link").hidden = false;
  }
})();
