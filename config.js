/* ====== APNA DATA YAHAN BADLO ====== */
window.SITE = {
  brand: "APKA CCTV",                    // business ka naam
  city: "Aapka Shehar",                  // shehar / area
  phone: "8560049676",
  whatsapp: "918560049676",              // 91 + number
  timing: "",                            // jaise "Somvaar se Shanivaar, 10 se 7" (khali = nahi dikhega)
  address: "",                           // khali = nahi dikhega
  brands: ["Hikvision", "Dahua", "D-Link", "CP Plus", "Honeywell", "aur bhi"],
  hero: { title: "Aapki nazar, har waqt", text: "Ghar, dukaan aur office ke liye CCTV camera installation aur service." },
  services: [
    { icon: "cam",   title: "CCTV Installation", text: "Camera, wiring, DVR/NVR aur setting, poora kaam." },
    { icon: "tool",  title: "Repair & Service",  text: "Band camera, dhundhli video ya recording ki dikkat." },
    { icon: "amc",   title: "AMC",               text: "Samay-samay par safai aur jaanch." },
    { icon: "nvr",   title: "DVR / NVR Setup",   text: "Recorder, hard disk aur recording settings." },
    { icon: "phone", title: "Mobile par Live View", text: "Apne phone se camera dekhne ka setup." },
    { icon: "door",  title: "Intercom & Video Door Phone", text: "Darwaze par kaun hai, andar se dekhein." },
    { icon: "bio",   title: "Biometric",         text: "Attendance aur access control." }
  ],
  cameras: [
    { kind: "dome",   title: "Dome Camera",   text: "Chhat par lagta hai. Ghar, office aur dukaan ke andar ke liye." },
    { kind: "bullet", title: "Bullet Camera", text: "Deewar par lagta hai. Gate, parking aur bahar ke liye." },
    { kind: "ptz",    title: "PTZ Camera",    text: "Ghoomta aur zoom karta hai. Bade area ke liye." },
    { kind: "wifi",   title: "WiFi Camera",   text: "Kam wiring. Chhote ghar aur kamre ke liye." },
    { kind: "solar",  title: "4G / Solar",    text: "Jahan bijli ya broadband na ho: khet, site." }
  ],
  places: ["Ghar", "Dukaan", "Office", "Society", "School", "Factory"],
  steps: [
    { title: "Call karein",  text: "Phone ya WhatsApp par apni zaroorat batayein." },
    { title: "Site visit",   text: "Jagah dekh kar camera ki sahi position tay karte hain." },
    { title: "Quotation",    text: "Camera, recorder, wire aur kaam ka hisaab." },
    { title: "Installation", text: "Fitting, wiring, setting aur mobile par live view." },
    { title: "Support",      text: "Baad mein dikkat aaye to service." }
  ],
  packages: [
    { cameras: 2, title: "Chhota Set",  for: "Ghar ya chhoti dukaan", popular: false },
    { cameras: 4, title: "Family Set",  for: "Ghar, showroom, office", popular: true },
    { cameras: 8, title: "Bada Set",    for: "Society, school, factory", popular: false }
  ],
  includes: ["Camera", "DVR / NVR", "Hard disk", "Wire aur power supply", "Installation", "Mobile view setup"],
  // Asli kaam ki photos: images/ folder mein rakho, jaise ["images/kaam1.jpg"]. Khali = section chhupa rahega.
  photos: [],
  // Sirf asli customers ke reviews: { name: "...", text: "..." }. Khali = section chhupa rahega.
  reviews: [],
  faq: [
    { q: "Kharcha kitna aayega?",  a: "Camera ki ginti, quality aur wiring par depend karta hai. Quote lein." },
    { q: "Recording kitne din?",   a: "Hard disk, camera ki ginti aur quality par depend karta hai." },
    { q: "Bina internet chalega?", a: "Haan, recording chalti hai. Door se dekhne ke liye internet chahiye." },
    { q: "Warranty milti hai?",    a: "Brand aur model ke hisaab se. Quote ke saath pooch lein." }
  ]
};
