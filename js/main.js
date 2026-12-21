/* ==========================================================================
   Wedding invitation — behaviour
   All content comes from js/config.js (window.WEDDING).
   ========================================================================== */
(function () {
  "use strict";

  const W = window.WEDDING || {};
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const MONTHS = ["January", "February", "March", "April", "May", "June", "July",
    "August", "September", "October", "November", "December"];
  const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const WEEKDAYS_VI = ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];

  /* ------------------------------------------------------------------------
     1. Data → DOM
     ------------------------------------------------------------------------ */

  // Wall-clock date/time at the venue, read straight from the ISO string so it
  // doesn't shift with the guest's own time zone.
  function parseWallClock(iso) {
    const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(iso || "");
    if (!m) return null;
    const [, y, mo, d, h, mi] = m.map(Number);
    const weekday = new Date(Date.UTC(y, mo - 1, d)).getUTCDay();
    const h12 = ((h + 11) % 12) + 1;
    return {
      year: y, month: mo, day: d, weekday,
      time: `${h12}:${String(mi).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`,
      time24: `${String(h).padStart(2, "0")}:${String(mi).padStart(2, "0")}`,
    };
  }

  function buildData() {
    const brideFirst = W.nameOrder !== "groom-first";
    const first = brideFirst ? W.bride.firstName : W.groom.firstName;
    const second = brideFirst ? W.groom.firstName : W.bride.firstName;
    const short = (p) => p.shortName || p.firstName;
    const firstShort = brideFirst ? short(W.bride) : short(W.groom);
    const secondShort = brideFirst ? short(W.groom) : short(W.bride);
    const wc = parseWallClock(W.dateISO);
    const rsvp = W.rsvp || {};
    const inv = W.invitation || {};

    return {
      first,
      second,
      firstShort,
      coupleShort: `${firstShort} & ${secondShort}`,
      secondShort,
      couple: `${first} & ${second}`,
      initials: `${first.charAt(0)}&${second.charAt(0)}`,
      dateDots: wc ? `${String(wc.day).padStart(2, "0")} · ${String(wc.month).padStart(2, "0")} · ${wc.year}` : "",
      weekday: wc ? { vi: WEEKDAYS_VI[wc.weekday], en: WEEKDAYS[wc.weekday] } : "",
      day: wc ? String(wc.day) : "",
      month: wc ? `Tháng ${wc.month} · ${MONTHS[wc.month - 1]}` : "",
      year: wc ? String(wc.year) : "",
      time: wc ? { vi: wc.time24, en: wc.time } : "",
      introLead: inv.introLead,
      intro: inv.intro,
      request: inv.request,
      quote: inv.quote,
      closing: inv.closing,
      venueName: W.venue && W.venue.name,
      venueAddress: W.venue && W.venue.address,
      mapUrl: W.venue && W.venue.mapUrl,
      brideParents: W.bride.parents,
      groomParents: W.groom.parents,
      rsvpDeadlineVi: isBi(rsvp.deadline) ? rsvp.deadline.vi : rsvp.deadline,
      rsvpDeadlineEn: isBi(rsvp.deadline) ? rsvp.deadline.en : rsvp.deadline,
      rsvpUrl: rsvp.url,
      rsvpPhone: rsvp.phone,
      rsvpPhoneHref: rsvp.phone ? `tel:${rsvp.phone.replace(/[^\d+]/g, "")}` : "",
      rsvpEmail: rsvp.email,
      rsvpEmailHref: rsvp.email ? `mailto:${rsvp.email}` : "",
      galleryQuote: W.galleryQuote,
      hashtag: W.hashtag,
      couplePhoto: W.couplePhoto,
    };
  }

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const AMP = '<span class="amp">&amp;</span>';

  // Bilingual text: a plain string, or { vi, en }. "\n" = line break.
  function isBi(v) { return !!v && typeof v === "object" && !Array.isArray(v) && ("vi" in v || "en" in v); }
  const lines = (s) => esc(s).replace(/\n/g, "<br>");
  const biHtml = (v) => isBi(v)
    ? [v.vi && `<span class="vi" lang="vi">${lines(v.vi)}</span>`, v.en && `<span class="en" lang="en">${lines(v.en)}</span>`]
      .filter(Boolean).join("")
    : lines(v || "");
  const plain = (v, sep = " / ") => (isBi(v) ? [v.vi, v.en].filter(Boolean).join(sep) : String(v || "")).replace(/\n/g, " ");
  const parentsHtml = (list) => Array.isArray(list)
    ? list.map((p) => `<span class="parent"><span class="parent__role">${isBi(p.role)
      ? `<span lang="vi">${esc(p.role.vi)}</span> · <span lang="en">${esc(p.role.en)}</span>` : esc(p.role || "")}</span>`
      + `<span class="parent__name">${esc(p.name)}</span></span>`).join("")
    : esc(list || "").replace(/ &amp; /g, "<br>&amp; ");

  // Some fields get light HTML formatting (styled "&", line breaks).
  const RICH = {
    couple: (d) => `<span class="nm">${esc(d.first)}</span> ${AMP} <span class="nm">${esc(d.second)}</span>`,
    initials: (d) => `${esc(d.first.charAt(0))}${AMP}${esc(d.second.charAt(0))}`,
    coupleShort: (d) => `<span class="nm">${esc(d.firstShort)}</span> ${AMP} <span class="nm">${esc(d.secondShort)}</span>`,
    brideParents: (d) => parentsHtml(d.brideParents),
    groomParents: (d) => parentsHtml(d.groomParents),
  };

  function bind(data) {
    $$("[data-bind]").forEach((el) => {
      const key = el.dataset.bind;
      const v = data[key];
      if (v && RICH[key]) el.innerHTML = RICH[key](data);
      else if (isBi(v)) el.innerHTML = biHtml(v);
      else if (v) el.innerHTML = lines(v);          // escaped; "\n" becomes a line break
      else if (v !== undefined) (el.closest(".btn") || el).hidden = true;
    });
    $$("[data-bind-href]").forEach((el) => {
      const v = data[el.dataset.bindHref];
      if (v) el.setAttribute("href", v);
      else el.hidden = true;
    });
    $$("[data-bind-src]").forEach((el) => {
      const v = data[el.dataset.bindSrc];
      if (v) el.setAttribute("src", v);
    });
    $$("[data-hide-if-empty]").forEach((el) => {
      if (!data[el.dataset.hideIfEmpty]) el.hidden = true;
    });
    if (W.siteTitle) document.title = W.siteTitle;
  }

  function renderTimeline() {
    const list = $("#timeline");
    (W.events || []).forEach((ev) => {
      const li = document.createElement("li");
      li.innerHTML = `
        <span class="timeline__time"></span>
        <span class="timeline__icon"><svg><use href="#ic-${ev.icon || "heart"}"/></svg></span>
        <span class="timeline__info"><span class="timeline__title"></span><span class="timeline__place"></span></span>`;
      $(".timeline__time", li).textContent = ev.time || "";
      $(".timeline__title", li).innerHTML = biHtml(ev.title);
      if (ev.place) $(".timeline__place", li).innerHTML = biHtml(ev.place);
      else $(".timeline__place", li).remove();
      list.appendChild(li);
    });
    if (!list.children.length) list.closest(".block").hidden = true;
  }

  function renderGallery() {
    const wrap = $("#gallery");
    (W.gallery || []).forEach((photo, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "gallery__item reveal";
      btn.dataset.index = i;
      btn.setAttribute("aria-label", `Open photo ${i + 1}${photo.caption ? ": " + photo.caption : ""}`);
      btn.innerHTML = `<span class="gallery__clip"><img loading="lazy" decoding="async" alt=""></span>`;
      const img = $("img", btn);
      img.src = photo.src;
      img.alt = photo.caption || `Wedding photo ${i + 1}`;
      if (photo.caption) {
        const cap = document.createElement("span");
        cap.className = "gallery__caption";
        cap.textContent = photo.caption;
        btn.appendChild(cap);
      }
      wrap.appendChild(btn);
    });
  }

  /* ------------------------------------------------------------------------
     2. Reveal-on-scroll (re-plays each time a page is shown)
     ------------------------------------------------------------------------ */
  const revealObserver = new IntersectionObserver((entries) => {
    entries
      .filter((e) => e.isIntersecting && e.target.closest(".view").classList.contains("is-active"))
      .sort((a, b) => (a.target.compareDocumentPosition(b.target) & 4 ? -1 : 1))
      .forEach((e, i) => {
        e.target.style.setProperty("--i", i);
        e.target.classList.add("is-in");
        revealObserver.unobserve(e.target);
      });
  }, { threshold: 0.12 });

  function armReveals(view) {
    $$(".reveal", view).forEach((el) => {
      el.classList.remove("is-in");
      revealObserver.unobserve(el);
      revealObserver.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
     3. Router
     ------------------------------------------------------------------------ */
  const VIEWS = ["cover", "choose", "invitation", "gallery"];
  let current = "cover";

  function go(name, { push = true } = {}) {
    if (!VIEWS.includes(name) || name === current) return;
    const prev = $(`#view-${current}`);
    const next = $(`#view-${name}`);

    prev.classList.remove("is-active");
    next.scrollTop = 0;
    next.classList.add("is-active");
    document.body.classList.toggle("is-cover", name === "cover");
    armReveals(next);
    current = name;

    if (push) history.pushState({ view: name }, "", name === "cover" ? location.pathname : `#${name}`);
    next.focus({ preventScroll: true });
  }

  window.addEventListener("popstate", (e) => {
    const target = (e.state && e.state.view) || location.hash.slice(1) || "choose";
    go(target === "cover" ? "choose" : target, { push: false });
  });

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-go]");
    if (btn) go(btn.dataset.go);
  });

  /* ------------------------------------------------------------------------
     4. Envelope — 3D tilt + opening sequence
     ------------------------------------------------------------------------ */
  const cover = $("#view-cover");
  const envelope = $("#envelope");
  let opened = false;
  let pointerActive = 0;

  function tilt(rx, ry) {
    envelope.style.setProperty("--rx", `${rx}deg`);
    envelope.style.setProperty("--ry", `${ry}deg`);
  }

  if (!reduceMotion) {
    cover.addEventListener("pointermove", (e) => {
      if (opened || e.pointerType !== "mouse") return;
      pointerActive = performance.now();
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;
      tilt(10 - y * 16, x * 22);
    });

    // gentle idle sway (and the only motion on touch devices)
    const sway = (t) => {
      if (opened) return;
      if (performance.now() - pointerActive > 1500) {
        tilt(10 + Math.cos(t / 1700) * 3, Math.sin(t / 2100) * 7);
      }
      requestAnimationFrame(sway);
    };
    requestAnimationFrame(sway);
  }

  function burst(x, y) {
    if (reduceMotion) return;
    const host = $("#burst");
    const n = window.innerWidth < 640 ? 30 : 44;
    for (let i = 0; i < n; i++) {
      const p = document.createElement("i");
      const angle = Math.random() * Math.PI * 2;
      const dist = 110 + Math.random() * Math.min(window.innerWidth, 700) * 0.45;
      if (i % 3 === 0) p.className = "petal";
      p.style.left = `${x}px`;
      p.style.top = `${y}px`;
      p.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
      p.style.setProperty("--dy", `${Math.sin(angle) * dist}px`);
      p.style.setProperty("--s", `${4 + Math.random() * 7}px`);
      p.style.setProperty("--rot", `${(Math.random() * 2 - 1) * 540}deg`);
      p.style.animationDelay = `${Math.random() * 120}ms`;
      host.appendChild(p);
    }
    setTimeout(() => { host.innerHTML = ""; }, 1800);
  }

  function openEnvelope() {
    if (opened) return;
    opened = true;
    startMusic();

    const k = reduceMotion ? 0.25 : 1; // speed factor
    tilt(0, 0);
    cover.classList.add("is-opening");                                  // text fades, seal swells
    setTimeout(() => cover.classList.add("is-unfold"), 300 * k);        // 4 flaps open outwards
    setTimeout(() => {                                                   // seal flies towards the viewer
      const seal = $("#seal").getBoundingClientRect();
      burst(seal.left + seal.width / 2, seal.top + seal.height / 2);
      cover.classList.add("is-zoom");
    }, 1750 * k);
    setTimeout(() => go("choose"), 2650 * k);                           // page 2 fades in
  }

  cover.addEventListener("click", openEnvelope);
  envelope.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openEnvelope(); }
  });

  /* ------------------------------------------------------------------------
     5. Countdown + Add to calendar
     ------------------------------------------------------------------------ */
  function startCountdown() {
    const target = new Date(W.dateISO).getTime();
    if (Number.isNaN(target)) return;
    const els = {};
    $$("[data-cd]").forEach((el) => { els[el.dataset.cd] = el; });

    const tick = () => {
      let diff = Math.max(0, target - Date.now());
      const days = Math.floor(diff / 864e5); diff -= days * 864e5;
      const hours = Math.floor(diff / 36e5); diff -= hours * 36e5;
      const minutes = Math.floor(diff / 6e4); diff -= minutes * 6e4;
      const seconds = Math.floor(diff / 1e3);
      els.days.textContent = String(days).padStart(2, "0");
      els.hours.textContent = String(hours).padStart(2, "0");
      els.minutes.textContent = String(minutes).padStart(2, "0");
      els.seconds.textContent = String(seconds).padStart(2, "0");
      if (target <= Date.now()) {
        $("#countdownDone").hidden = false;
        clearInterval(timer);
      }
    };
    const timer = setInterval(tick, 1000);
    tick();
  }

  function icsDate(d) {
    return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  }

  function addToCalendar() {
    const start = new Date(W.dateISO);
    const end = new Date(start.getTime() + (W.durationHours || 4) * 36e5);
    const data = buildData();
    const title = `Lễ cưới · Wedding: ${data.couple}`;
    const venueName = isBi(W.venue.name) ? `${W.venue.name.vi} (${W.venue.name.en})` : W.venue.name;
    const location = [venueName, plain(W.venue.address)].filter(Boolean).join(", ");
    const details = `${plain(W.invitation.request, "\n")}\n${W.venue.mapUrl || ""}`;

    if (/android/i.test(navigator.userAgent)) {
      const url = "https://calendar.google.com/calendar/render?action=TEMPLATE"
        + `&text=${encodeURIComponent(title)}`
        + `&dates=${icsDate(start)}/${icsDate(end)}`
        + `&location=${encodeURIComponent(location)}`
        + `&details=${encodeURIComponent(details)}`;
      window.open(url, "_blank", "noopener");
      return;
    }

    const esc = (s) => String(s).replace(/[\\,;]/g, (m) => `\\${m}`).replace(/\n/g, "\\n");
    const ics = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//wedding-invitation//EN", "BEGIN:VEVENT",
      `UID:${icsDate(start)}-${data.initials.replace(/\W/g, "")}@wedding`,
      `DTSTAMP:${icsDate(new Date())}`,
      `DTSTART:${icsDate(start)}`, `DTEND:${icsDate(end)}`,
      `SUMMARY:${esc(title)}`, `LOCATION:${esc(location)}`, `DESCRIPTION:${esc(details)}`,
      "BEGIN:VALARM", "TRIGGER:-P1D", "ACTION:DISPLAY", `DESCRIPTION:${esc(title)}`, "END:VALARM",
      "END:VEVENT", "END:VCALENDAR",
    ].join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
    a.download = "wedding.ics";
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }

  /* ------------------------------------------------------------------------
     6. Lightbox
     ------------------------------------------------------------------------ */
  const lb = $("#lightbox");
  const lbImg = $(".lightbox__img", lb);
  const lbCap = $(".lightbox__caption", lb);
  let lbIndex = 0;
  let lastFocus = null;

  function showPhoto(i) {
    const list = W.gallery || [];
    if (!list.length) return;
    lbIndex = (i + list.length) % list.length;
    const p = list[lbIndex];
    lbImg.style.animation = "none";
    void lbImg.offsetWidth; // restart the fade
    lbImg.style.animation = "";
    lbImg.src = p.src;
    lbImg.alt = p.caption || `Wedding photo ${lbIndex + 1}`;
    lbCap.textContent = p.caption || "";
  }
  function openLightbox(i) {
    lastFocus = document.activeElement;
    showPhoto(i);
    lb.hidden = false;
    $(".lightbox__close", lb).focus();
  }
  function closeLightbox() {
    lb.hidden = true;
    if (lastFocus) lastFocus.focus();
  }

  $("#gallery").addEventListener("click", (e) => {
    const item = e.target.closest(".gallery__item");
    if (item) openLightbox(Number(item.dataset.index));
  });
  $(".lightbox__close", lb).addEventListener("click", closeLightbox);
  $(".lightbox__prev", lb).addEventListener("click", () => showPhoto(lbIndex - 1));
  $(".lightbox__next", lb).addEventListener("click", () => showPhoto(lbIndex + 1));
  lb.addEventListener("click", (e) => { if (e.target === lb || e.target.classList.contains("lightbox__figure")) closeLightbox(); });
  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") showPhoto(lbIndex - 1);
    if (e.key === "ArrowRight") showPhoto(lbIndex + 1);
  });
  let touchX = null;
  lb.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) showPhoto(lbIndex + (dx < 0 ? 1 : -1));
    touchX = null;
  });

  /* ------------------------------------------------------------------------
     7. Music & ambient sparkles
     ------------------------------------------------------------------------ */
  const audio = $("#bgMusic");
  const musicBtn = $("#musicToggle");

  function setPlaying(on) {
    musicBtn.classList.toggle("is-playing", on);
    musicBtn.setAttribute("aria-label", on ? "Pause music" : "Play music");
  }
  function startMusic() {
    if (!W.music) return;
    audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  }
  if (W.music) {
    audio.src = W.music;
    musicBtn.hidden = false;
    musicBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      disarmAutoplay();
      if (audio.paused) startMusic();
      else { audio.pause(); setPlaying(false); }
    });

    // Autoplay: try as soon as the page opens. Browsers usually refuse until the
    // guest touches the page, so the first tap / click / key anywhere starts it.
    const FIRST = ["pointerdown", "touchend", "click", "keydown"];
    function onFirstGesture() { disarmAutoplay(); if (audio.paused) startMusic(); }
    function disarmAutoplay() { FIRST.forEach((t) => document.removeEventListener(t, onFirstGesture, true)); }
    audio.play().then(() => { setPlaying(true); disarmAutoplay(); }).catch(() => {
      FIRST.forEach((t) => document.addEventListener(t, onFirstGesture, true));
    });
  }

  function sparkles() {
    if (reduceMotion) return;
    const host = $("#sparkles");
    const n = window.innerWidth < 640 ? 14 : 24;
    for (let i = 0; i < n; i++) {
      const s = document.createElement("span");
      s.style.left = `${Math.random() * 100}%`;
      s.style.setProperty("--s", `${3 + Math.random() * 6}px`);
      s.style.setProperty("--d", `${14 + Math.random() * 16}s`);
      s.style.setProperty("--delay", `${-Math.random() * 30}s`);
      s.style.setProperty("--x", `${(Math.random() * 2 - 1) * 60}px`);
      s.style.setProperty("--o", `${0.35 + Math.random() * 0.5}`);
      host.appendChild(s);
    }
  }

  /* ------------------------------------------------------------------------
     Init
     ------------------------------------------------------------------------ */
  bind(buildData());
  // Artwork / backdrops from config.js. Absolute URLs: browsers resolve url()
  // inside custom properties against the stylesheet, not the page.
  const cssUrl = (src) => `url("${new URL(src, location.href).href}")`;
  const art = W.invitationArtwork || {};
  [["--card-art", art.hero], ["--card-bridge", art.bridge], ["--card-body", art.body]]
    .forEach(([prop, src]) => { if (src) $("#view-invitation").style.setProperty(prop, cssUrl(src)); });
  if (W.galleryBackground) $("#view-gallery").style.setProperty("--page-bg", cssUrl(W.galleryBackground));
  renderTimeline();
  renderGallery();
  startCountdown();
  sparkles();
  $("#addToCalendar").addEventListener("click", addToCalendar);
  $$(".view").forEach((v) => v.setAttribute("tabindex", "-1"));

  // Deep links (#choose, #invitation, #gallery) skip the envelope.
  const start = location.hash.slice(1);
  if (VIEWS.includes(start) && start !== "cover") {
    opened = true;
    history.replaceState({ view: start }, "", `#${start}`);
    go(start, { push: false });
  } else {
    history.replaceState({ view: "cover" }, "", location.pathname + location.search);
    armReveals(cover);
  }
})();
