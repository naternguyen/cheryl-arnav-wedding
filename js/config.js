/* ==========================================================================
   WEDDING CONFIG — edit everything here. No other file needs to change.
   ==========================================================================
   Tips
   - Images: drop your files into assets/images/ and update the paths below.
     Recommended: couple portrait ~ 600x800 (portrait), gallery photos ~ 1600px
     on the long edge, JPG/WebP, < 400 KB each.
   - Date: use ISO format with your time-zone offset, e.g. Vietnam = +07:00.
   - Leave a field as "" to hide that line on the page.
   - Bilingual text: most fields accept either a plain string or
     { vi: "…", en: "…" }. Vietnamese is shown first, English underneath.
     Use \n for a line break.
   ========================================================================== */

window.WEDDING = {
  /* ---------- The couple ---------- */
  // firstName is what the invitation shows (cover, heart, signature).
  // shortName is shown on the second page (the "choose" page) only.
  bride: {
    shortName: "Châu",
    firstName: "Nguyễn Hà Châu\nTiwari",
    fullName: "Nguyễn Hà Châu-Tiwari",
    parents: [
      { role: { vi: "Bố", en: "Father" }, name: "Nguyễn Quang Huy" },
      { role: { vi: "Mẹ", en: "Mother" }, name: "Ngô Thị Nhung" },
    ],
  },
  groom: {
    shortName: "Arnav",
    firstName: "Arnav Tiwari",
    fullName: "Arnav Tiwari",
    parents: [
      { role: { vi: "Bố", en: "Father" }, name: "Achintya Kumar Tiwari" },
      { role: { vi: "Cố mẫu", en: "Late mother" }, name: "Surjeet Tiwari" },
    ],
  },

  /* Order of names in headings: "bride-first" or "groom-first" */
  nameOrder: "bride-first",

  /* Shown in the oval seal on the envelope */
  couplePhoto: "assets/images/seal-couple.jpg",   // cropped from WeddingPhoto7

  /* ---------- Artwork ---------- */
  // The invitation card is painted ON this artwork: the names sit inside the
  // heart, the rest of the text continues below on velvet with flowers along
  // the sides (text inset: --edge-l / --edge-r in css/style.css).
  //   hero:   portrait image (507x910 proportions) for the top of the card
  //   bridge: short strip that continues the hero's last rows into the body
  //   body:   seamless tall tile repeated for the rest of the card
  // Leave a field "" to drop that layer (all "" = plain dark card).
  invitationArtwork: {
    hero: "assets/images/art-hero.jpg",
    bridge: "assets/images/art-bridge.jpg",
    body: "assets/images/art-body.jpg",
  },
  // Full-screen backdrop behind the album ("" = plain theme background).
  galleryBackground: "assets/images/bg-gallery.jpg",

  /* ---------- Date & time ---------- */
  // Main event start = guest arrival (used for the countdown and the calendar entry)
  dateISO: "2027-02-25T17:30:00+07:00",
  // Duration in hours for the calendar entry
  durationHours: 4,
  timeZoneLabel: "GMT+7",

  /* ---------- Wording ---------- */
  invitation: {
    // Two short groups above the heart
    introLead: {
      vi: "Với tất cả yêu thương\nvà lòng biết ơn\ntừ hai gia đình",
      en: "With love and heartfelt gratitude\nfrom both families"
    },
    intro: "",
    // Below the heart
    request: {
      vi: "Sẽ là niềm vinh hạnh của chúng tôi\nkhi có quý khách hiện diện trong\nngày trọng đại này.",
      en: "It would be our pleasure to have you with us on this special day."
    },
    quote: "",   // "" = không hiện câu trích dẫn
    // closing: {
    //   vi: "Sự hiện diện của quý khách là món quà quý giá nhất đối với chúng tôi.",
    //   en: "Your presence is the greatest gift of all.",
    // },
    closing: "",
  },

  /* ---------- Schedule (add / remove items freely) ---------- */
  // icon: "rings" · "glass" · "dinner" · "heart". place is optional.
  events: [
    { icon: "glass", time: "17:30", title: { vi: "Đón khách", en: "Guest reception" } },
    { icon: "rings", time: "18:00", title: { vi: "Làm lễ thành hôn", en: "Wedding ceremony" } },
    { icon: "dinner", time: "18:15", title: { vi: "Khai mạc tiệc cưới", en: "Reception opening" } },
  ],

  /* ---------- Venue ---------- */
  venue: {
    name: { vi: "Khách sạn Daewoo Hà Nội", en: "Hanoi Daewoo Hotel" },
    address: "360 P. Kim Mã, Giảng Võ, Hà Nội",
    // Any Google Maps share link
    mapUrl: "https://share.google/qBzM6T5JUPErC6JVp",
  },

  /* ---------- RSVP ---------- */
  // How to create the form and read the answers: see HUONG-DAN.md
  rsvp: {
    deadline: { vi: "31/01/2027", en: "January 31, 2027" },
    // Google Form link (https://forms.gle/…). Leave "" to hide the button.
    url: "https://forms.gle/SGj3AZTKQywUnEFe7",
    phone: "",   // "" hides the phone button
    email: "",
  },

  /* ---------- Gallery ---------- */
  // Order matters. "caption" is optional.
  gallery: [
    { src: "assets/images/photo-01.jpg", caption: "The little things" },
    { src: "assets/images/photo-02.jpg", caption: "Hand in hand" },
    { src: "assets/images/photo-03.jpg", caption: "Golden hour" },
    { src: "assets/images/photo-04.jpg", caption: "Where it all began" },
    { src: "assets/images/photo-05.jpg", caption: "Swept off my feet" },
    { src: "assets/images/photo-06.jpg", caption: "On top of the world" },
    { src: "assets/images/photo-07.jpg", caption: "Forever starts now" },
    { src: "assets/images/photo-08.jpg", caption: "Into the sunset" },
    { src: "assets/images/photo-09.jpg", caption: "Our song" },
  ],
  galleryQuote:
    "“Every love story is beautiful, but ours is our favourite.”",

  /* ---------- Background music (optional) ---------- */
  // MP3 in assets/audio/ — leave "" to hide the music button. How to change it: HUONG-DAN.md
  // Music starts when the guest taps the envelope (browsers block autoplay) and loops.
  // wedding-theme.mp3 = original piece rendered by tools/compose_music.py
  music: "assets/audio/wedding-theme.mp3",

  /* ---------- Misc ---------- */
  hashtag: "#CherylAndArnav",
  siteTitle: "Cheryl & Arnav — Thiệp cưới · Wedding Invitation",
};
