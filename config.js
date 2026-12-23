/* ==========================================================================
   config.js  -  ALL business settings live here.
   Change the values below, save, and refresh the browser. No other file
   needs to be edited for normal changes.
   Lines marked  >>> REPLACE <<<  must be changed before you launch.
   ========================================================================== */

window.SITE_CONFIG = {

  /* ---------- Brand ---------- */
  brandName: "WashMitra Laundry & Dry Care",        // temporary name - change anytime
  tagline: "Your Laundry, Our Responsibility.",
  // tagline: "Laundry Day, Made Easy.",
  referencePrefix: "IP",                           // order reference looks like IP-261215-K7QD

  /* ---------- Contact ---------- */
  // >>> REPLACE <<<  WhatsApp number in international format: digits only,
  // no "+", no spaces. Example format for India: 91 + 10-digit number.
  // While this still has X letters, the site opens WhatsApp WITHOUT a
  // number so you can test (you pick any chat). Orders will not reach you
  // until you put your real number here.
  whatsappNumber: "919810893219",

  // >>> REPLACE <<<  Number shown on the website for calls (any format you like)
  contactNumber: "+91 9810893219",

  email: "",                                        // optional, leave "" to hide

  // >>> REPLACE <<<
  shopAddress: "Bhajanpura near sandhya public school Delhi-110094",

  // >>> REPLACE <<<
  openingHours: [
    { days: "Monday - Saturday", hours: "9:00 AM - 8:00 PM" },
    { days: "Sunday", hours: "10:00 AM - 2:00 PM" }
  ],

  // Leave "" to hide an icon. Put your full page link when you have one.
  social: {
    instagram: "",    // e.g. "https://instagram.com/yourhandle"
    facebook: "",     // e.g. "https://facebook.com/yourpage"
    googleBusiness: ""
  },

  /* ---------- Service area ---------- */
  serviceAreaName: "Bhajanpura Delhi-110094",   // >>> REPLACE <<<

  // >>> REPLACE <<<  PIN codes you serve, with the pickup & delivery fee (in rupees)
  // for each one. Fee 0 = free pickup and delivery. These are SAMPLE values.
  pinCodes: {
    "110094": { area: "Bhajanpura, Khajoori Khas, Karawal Nagar, Sonia Vihar, Sabhapur, Gokalpuri, Dayalpur, Johripur", fee: 0 },
    "110090": { area: "Badarpur Khadar, Shriram Colony, Shaheed Bhagat Singh Colony", fee: 50 },
    "110093": { area: "Nand Nagri, Harsh Vihar, Sunder Nagari, Mandoli, Saboli, Loni Road Housing Complex", fee: 50 },
    "110053": { area: "Maujpur, Seelampur, Brahampuri, Jagjit Nagar, Jafrabad, New Usmanpur, Garhi Mandu", fee: 50 }
  },

  // Fee used on screen before the customer types a PIN code
  defaultDeliveryFee: 50,

  /* ---------- Order rules ---------- */
  minimumOrder: 199,          // rupees. Set 0 to switch the rule off.
  bookingWindowDays: 50,      // how many days ahead a customer can book
  minLeadHours: 2,            // today's slots close this many hours before they start

  timeSlots: [
    { id: "morning",   label: "Morning (9 AM - 12 PM)",    startHour: 9 },
    { id: "afternoon", label: "Afternoon (12 PM - 4 PM)",  startHour: 12 },
    { id: "evening",   label: "Evening (4 PM - 8 PM)",     startHour: 16 }
  ],

  deliveryOptions: [
    { id: "same",      label: "Deliver to my pickup address", needsNote: false },
    { id: "different", label: "Deliver to a different address (write it in Special instructions)", needsNote: true }
  ],

  /* ---------- Coupons (optional) ----------
     Leave empty {} to have no coupons. Examples (remove the // to use):
     WELCOME10: { type: "percent", value: 10, maxDiscount: 100 },
     FLAT50:    { type: "flat",    value: 50 }
     The business should still check the coupon when the order arrives. */
  coupons: {
    // WELCOME10: { type: "percent", value: 10, maxDiscount: 100 }
  },

  /* ---------- Prices ---------- */
  // Show the "sample prices" notice on the site. Set to false once your real prices are in.
  showSamplePriceNotice: true,

  // Units. "step" = how much the + and - buttons change the amount.
  units: {
    kg:    { short: "kg",    word: "Weight (kg)", step: 0.5, min: 1 },
    item:  { short: "item",  word: "Items",       step: 1,   min: 1 },
    set:   { short: "set",   word: "Sets",        step: 1,   min: 1 },
    panel: { short: "panel", word: "Panels",      step: 1,   min: 1 }
  },

  // Each service = one card. "options" = the priced choices on that card.
  // startingAt: true  =>  price is a starting price; final price is confirmed after inspection.
  // All prices below are SAMPLE prices - replace before launch.
  services: [
    {
      id: "wash-fold", name: "Wash & Fold", icon: "bi-basket2",
      description: "Everyday clothes washed, dried and neatly folded. Priced by weight.",
      options: [ { id: "wash-fold", label: "Wash & Fold", price: 99, unit: "kg" } ]
    },
    {
      id: "wash-iron", name: "Wash & Iron", icon: "bi-droplet-half",
      description: "Washed, dried and pressed so clothes are ready to wear. Priced by weight.",
      options: [ { id: "wash-iron", label: "Wash & Iron", price: 129, unit: "kg" } ]
    },
    {
      id: "steam-iron", name: "Steam Ironing", icon: "bi-cloud-haze2",
      description: "Crisp steam pressing for clothes you have already washed. Priced per item.",
      options: [ { id: "steam-iron", label: "Steam Ironing", price: 15, unit: "item" } ]
    },
    {
      id: "dry-clean", name: "Dry Cleaning", icon: "bi-stars",
      description: "Careful cleaning for delicate and formal wear. Choose the garment type.",
      options: [
        { id: "dry-shirt",   label: "Shirt - Dry Cleaning",   price: 100, unit: "item" },
        { id: "dry-trouser", label: "Trouser - Dry Cleaning", price: 150, unit: "item" },
        { id: "dry-suit",    label: "3-Piece Suit - Dry Cleaning",    price: 450, unit: "set" },
        { id: "dry-2-Piece Suit",    label: "2-Piece Suit - Dry Cleaning",    price: 350, unit: "set" },
        { id: "dry-Blazer",    label: "Blazer - Dry Cleaning",    price: 180, unit: "item" },
        { id: "dry-Saree",    label: "Saree - Dry Cleaning",    price: 250, unit: "item" },
        { id: "dry-Silk Saree",    label: "Silk Saree - Dry Cleaning", price: 350, unit: "item" },
        { id: "dry-Lehenga",    label: "Lehenga - Dry Cleaning",    price: 600, unit: "item" },
        { id: "dry-Sherwani",    label: "Sherwani - Dry Cleaning",    price: 500, unit: "item" },
        { id: "dry-Sweater",    label: "Sweater - Dry Cleaning",    price: 150, unit: "item" },
        { id: "dry-Jacket",    label: "Jacket - Dry Cleaning",    price: 250, unit: "item" },
        { id: "dry-Party Wear Dress",    label: "Party Wear Dress - Dry Cleaning",    price: 300, unit: "item" },
        { id: "dry-Woollen Coat",    label: "Woollen Coat - Dry Cleaning",    price: 350, unit: "item" },
         // { id: "dry-",    label: " - Dry Cleaning",    price: 180, unit: "item" },
        // { id: "dry-",    label: " - Dry Cleaning",    price: 180, unit: "item" },
        // { id: "dry-",    label: " - Dry Cleaning",    price: 180, unit: "item" },
        // { id: "dry-",    label: " - Dry Cleaning",    price: 180, unit: "item" },

        

      ]
    },
    {
      id: "blanket", name: "Blanket Cleaning", icon: "bi-moon-stars",
      description: "Deep cleaning for blankets and quilts. Final price depends on size and fabric.",
      options: [ { id: "blanket", label: "Blanket Cleaning", price: 199, unit: "item", startingAt: true } ]
    },
    {
      id: "curtain", name: "Curtain Cleaning", icon: "bi-window",
      description: "Curtains cleaned and returned neatly. Final price depends on size and fabric.",
      options: [ { id: "curtain", label: "Curtain Cleaning", price: 99, unit: "panel", startingAt: true } ]
    },
    {
      id: "bedsheet", name: "Bedsheet Cleaning", icon: "bi-grid-3x3-gap",
      description: "Bedsheets and covers washed fresh. Final price depends on size and fabric.",
      options: [ { id: "bedsheet", label: "Bedsheet Cleaning", price: 99, unit: "item", startingAt: true } ]
    }
  ],

  /* ---------- Policies ----------
     DRAFT text only. The business owner must read, edit and approve every
     policy before launch. Do not copy promises you cannot keep. */
  policies: [
    { id: "garment-handling", title: "Garment handling", body: [
      "We check garments for care labels and visible damage when we receive them.",
      "We follow the care label where one is present. Garments without a label are cleaned using our best judgement.",
      "Please remove valuables and loose items from pockets before pickup."
    ]},
    { id: "stain-treatment", title: "Stain-treatment limitations", body: [
      "We will try to treat stains, but we cannot promise that every stain, mark or discolouration will come out.",
      "Old, set-in or unknown stains, and some fabrics and dyes, may not respond to treatment."
    ]},
    { id: "cancellation", title: "Cancellation policy", body: [
      "You can cancel or reschedule a pickup by messaging us on WhatsApp before the pickup is made."
    ]},
    { id: "delivery-delays", title: "Delivery delays", body: [
      "Delivery times are confirmed by the business when it accepts your order request. They may change because of weather, traffic, festivals or heavy workload.",
      "We will let you know on WhatsApp if there is a delay."
    ]},
    { id: "lost-damaged", title: "Lost or damaged garments", body: [
      "Please report any issue within 24 hours of delivery by WhatsApp, with photos. We will review each case and discuss a fair solution."
    ]},
    { id: "refund", title: "Refund policy", body: [
      "If we cannot deliver a service you paid for, we will refund that amount. Refunds for quality complaints are decided after we inspect the garment."
    ]},
    { id: "privacy", title: "Privacy policy", body: [
      "This website does not store your details in a database. The details you enter are only used to prepare a WhatsApp message that you choose to send.",
      "Once you send the message, the business receives your name, phone number and address through WhatsApp and uses them only to handle your order.",
      "We do not collect card or payment details on this website.",
     
    ]},
    { id: "terms", title: "Terms of service", body: [
      "Prices shown are estimates. Final prices are confirmed by the business after pickup, weighing or inspection.",
      "An order is accepted only when the business confirms it on WhatsApp. Opening WhatsApp does not mean your order has been received.",
     
    ]}
  ]
};
