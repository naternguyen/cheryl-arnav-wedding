/* ==========================================================================
   WEDDING CONFIG — edit everything here. No other file needs to change.
   ==========================================================================
   Tips
   - Images: drop your files into assets/images/ and update the paths below.
     Recommended: couple portrait ~ 600x800 (portrait), gallery photos ~ 1600px
     on the long edge, JPG/WebP, < 400 KB each.
   - Date: use ISO format with your time-zone offset, e.g. Vietnam = +07:00.
   - Leave a field as "" to hide that line on the page.
   ========================================================================== */

window.WEDDING = {
  /* ---------- The couple ---------- */
  bride: {
    firstName: "Cherry",
    fullName: "Cherry",
    parents: "Mr. Nguyen Van A & Mrs. Tran Thi B",
  },
  groom: {
    firstName: "Arnav",
    fullName: "Arnav",
    parents: "Mr. Le Van C & Mrs. Pham Thi D",
  },

  /* Order of names in headings: "bride-first" or "groom-first" */
  nameOrder: "bride-first",

  /* Shown in the oval seal on the envelope */
  couplePhoto: "assets/images/couple.svg",

  /* ---------- Date & time ---------- */
  // Main event start (used for the countdown and "Add to calendar")
  dateISO: "2026-12-26T17:00:00+07:00",
  // Duration in hours for the calendar entry
  durationHours: 5,
  timeZoneLabel: "GMT+7",

  /* ---------- Wording ---------- */
  invitation: {
    intro: "Together with their families",
    request:
      "request the honour of your presence at the celebration of their marriage",
    quote:
      "“So they are no longer two, but one.”",
    closing: "Your presence is the greatest gift of all.",
    dressCode: "Black Tie Optional · Ivory, Blush & Champagne tones",
  },

  /* ---------- Schedule (add / remove items freely) ---------- */
  events: [
    {
      icon: "rings",
      title: "Wedding Ceremony",
      time: "5:00 PM",
      place: "The Grand Ballroom",
    },
    {
      icon: "glass",
      title: "Cocktail Hour",
      time: "6:00 PM",
      place: "Garden Terrace",
    },
    {
      icon: "dinner",
      title: "Dinner & Reception",
      time: "7:00 PM",
      place: "The Grand Ballroom",
    },
  ],

  /* ---------- Venue ---------- */
  venue: {
    name: "The Reverie Saigon",
    address: "22-36 Nguyen Hue Boulevard, District 1, Ho Chi Minh City",
    // Any Google Maps share link
    mapUrl: "https://maps.google.com/?q=The+Reverie+Saigon",
  },

  /* ---------- RSVP ---------- */
  rsvp: {
    deadline: "December 10, 2026",
    // Google Form / Typeform link. Leave "" to hide the button.
    url: "https://forms.gle/your-rsvp-form",
    phone: "+84 900 000 000",
    email: "",
  },

  /* ---------- Gallery ---------- */
  // Order matters. "caption" is optional.
  gallery: [
    { src: "assets/images/gallery-1.svg", caption: "Where it all began" },
    { src: "assets/images/gallery-2.svg", caption: "Golden hour" },
    { src: "assets/images/gallery-3.svg", caption: "The proposal" },
    { src: "assets/images/gallery-4.svg", caption: "Forever starts now" },
    { src: "assets/images/gallery-5.svg", caption: "Hand in hand" },
    { src: "assets/images/gallery-6.svg", caption: "Our little world" },
  ],
  galleryQuote:
    "“Every love story is beautiful, but ours is our favourite.”",

  /* ---------- Background music (optional) ---------- */
  // e.g. "assets/audio/our-song.mp3" — leave "" to hide the music button.
  // Music starts when the guest taps the envelope (browsers block autoplay).
  music: "",

  /* ---------- Misc ---------- */
  hashtag: "#CherryAndArnav",
  siteTitle: "Cherry & Arnav — Wedding Invitation",
};
