/* ============================================================
   EDIT THIS FILE ONLY — everything on the invitation comes from here
   ============================================================ */
window.INVITE = {
  bride: "Priya",
  groom: "Aarav",
  tagline: "We're getting married!",
  guestMessage:
    "Your presence, blessings and love will make our celebration truly complete. We joyfully invite you and your family to share in our happiness.",
  familyNames: "With love — The Sharma & Patil Families",

  // The scratch card reveals this date. Use YYYY-MM-DDTHH:MM (24h, local time)
  weddingDateTime: "2027-02-14T19:00",
  scratchLabel: "Scratch to reveal our wedding day",

  // Optional background music. Put an mp3 in /assets and write its path, e.g. "assets/music.mp3". Leave "" to hide the button.
  music: "",

  // Events are shown in this order: Engagement -> Haldi -> Wedding
  events: [
    {
      id: "engagement",
      icon: "💍",
      title: "Engagement",
      subtitle: "Ring Ceremony",
      start: "2027-02-12T18:00",
      endTime: "9:00 PM",
      venue: "Rose Garden Banquet",
      address: "Plot 12, Linking Road, Bandra West, Mumbai 400050",
      map: "https://maps.google.com/?q=Bandra+West+Mumbai",
      dress: "Pastel / Ethnic",
      note: "Join us as we exchange rings and begin our forever."
    },
    {
      id: "haldi",
      icon: "🌼",
      title: "Haldi",
      subtitle: "Ceremony of Yellow",
      start: "2027-02-13T10:30",
      endTime: "1:00 PM",
      venue: "Sharma Residence, Terrace Lawn",
      address: "Flat 4B, Sunrise Heights, Andheri East, Mumbai 400069",
      map: "https://maps.google.com/?q=Andheri+East+Mumbai",
      dress: "Yellow / White",
      note: "Wear something you don't mind getting splashed in turmeric!"
    },
    {
      id: "wedding",
      icon: "🪔",
      title: "Wedding",
      subtitle: "Vivah Sohala",
      start: "2027-02-14T19:00",
      endTime: "11:30 PM",
      venue: "The Grand Palace Lawns",
      address: "Near City Mall, Pune-Mumbai Highway, Lonavala 410401",
      map: "https://maps.google.com/?q=Lonavala",
      dress: "Traditional / Royal tones",
      note: "Dinner will be served after the ceremony."
    }
  ],

  // Photos shown in the animated gallery. Replace files in assets/photos/ (keep same names or edit here).
  photos: [
    { src: "assets/photos/photo1.jpg", caption: "Where it all began" },
    { src: "assets/photos/photo2.jpg", caption: "Two hearts, one beautiful beginning" },
    { src: "assets/photos/photo3.jpg", caption: "In every moment, I choose you" },
    { src: "assets/photos/photo4.jpg", caption: "Forever starts here" },
    { src: "assets/photos/photo5.jpg", caption: "Our favourite adventure" },
    { src: "assets/photos/photo6.jpg", caption: "Always & forever" }
  ],

  story: [
    { year: "2019", text: "We met at a friend's birthday and talked until the cake was gone." },
    { year: "2022", text: "A rainy-day coffee turned into the best 'yes' of our lives." },
    { year: "2026", text: "He asked, she said yes — and now we celebrate with you." }
  ],

  // Colour palette suggestions for guests
  palette: ["#f4c6d0", "#e8b4bc", "#f7e08a", "#cfe3c4", "#d9c6ef", "#fff3e0"],

  // RSVP via WhatsApp (country code + number, no + or spaces)
  rsvpWhatsApp: "919999999999",
  rsvpDeadline: "31 January 2027",

  contacts: [
    { name: "Mr. Sharma (Father of Bride)", phone: "+919999999999" },
    { name: "Mr. Patil (Father of Groom)", phone: "+918888888888" }
  ],

  hashtag: "#PriyaWedsAarav"
};
