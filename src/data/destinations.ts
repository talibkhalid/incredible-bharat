/* ------------------------------------------------------------------ */
/*  56 destinations — filterable by season, region & category          */
/* ------------------------------------------------------------------ */

export type SeasonId = "winter" | "summer" | "monsoon" | "autumn";

export interface Season {
  id: SeasonId;
  label: string;
  hindi: string;
  months: string;
  tagline: string;
  advice: string;
  accent: string;
  glow: string;
}

export const SEASONS: Season[] = [
  {
    id: "winter",
    label: "Winter",
    hindi: "शीत ऋतु",
    months: "Dec – Feb",
    tagline: "The golden window",
    advice:
      "India's finest travelling season. The plains cool down, the desert turns gentle, the south stays balmy and every fort, ghat and beach is at its absolute best. Pack layers for the north — Delhi can touch 4°C at dawn.",
    accent: "#e2762c",
    glow: "rgba(226,118,44,0.18)",
  },
  {
    id: "summer",
    label: "Summer",
    hindi: "ग्रीष्म ऋतु",
    months: "Mar – Jun",
    tagline: "Escape upward",
    advice:
      "When the plains hit 45°C, India goes vertical. The Himalaya finally thaws — Ladakh's passes open, Kashmir's meadows bloom, and every hill station from Shimla to Ooty becomes paradise. This is the only window for high-altitude travel.",
    accent: "#4e9c7a",
    glow: "rgba(78,156,122,0.18)",
  },
  {
    id: "monsoon",
    label: "Monsoon",
    hindi: "वर्षा ऋतु",
    months: "Jul – Sep",
    tagline: "The green rebirth",
    advice:
      "The most romantic — and most underrated — season. Waterfalls roar back to life, the Western Ghats glow emerald, Meghalaya lives up to its name, and hotel rates drop by half. Carry waterproofs and avoid landslide-prone hill roads.",
    accent: "#3f7f9c",
    glow: "rgba(63,127,156,0.18)",
  },
  {
    id: "autumn",
    label: "Autumn",
    hindi: "शरद ऋतु",
    months: "Oct – Nov",
    tagline: "Festival of light",
    advice:
      "Washed-clean skies, comfortable days and the year's biggest festivals back to back — Durga Puja, Dussehra, Diwali and the Pushkar Fair. Himalayan views are at their sharpest now, before the winter snow seals the passes.",
    accent: "#c2451e",
    glow: "rgba(194,69,30,0.18)",
  },
];

export const CATEGORIES = [
  "Heritage",
  "Spiritual",
  "Hills",
  "Beach",
  "Wildlife",
  "Desert",
  "Adventure",
  "Nature",
  "Royal",
  "City",
] as const;

export type Category = (typeof CATEGORIES)[number];

export const CAT_COLOR: Record<Category, string> = {
  Heritage: "#c89b4e",
  Spiritual: "#e2762c",
  Hills: "#4e9c7a",
  Beach: "#3f9cae",
  Wildlife: "#7a8c3f",
  Desert: "#d4a14a",
  Adventure: "#9c5fc4",
  Nature: "#3f6b4f",
  Royal: "#a8324a",
  City: "#7a7f8c",
};

export type RegionId = "North" | "South" | "East" | "West" | "Central" | "Northeast";

export interface Destination {
  name: string;
  hindi: string;
  state: string;
  region: RegionId;
  cat: Category;
  seasons: SeasonId[];
  best: string;
  note: string;
}

export const DESTINATIONS: Destination[] = [
  /* ---------------- NORTH ---------------- */
  { name: "Taj Mahal, Agra", hindi: "ताज महल", state: "Uttar Pradesh", region: "North", cat: "Heritage", seasons: ["winter", "autumn"], best: "Oct – Mar", note: "Arrive at sunrise — the marble shifts from pink to blinding white in twenty minutes." },
  { name: "Varanasi", hindi: "वाराणसी", state: "Uttar Pradesh", region: "North", cat: "Spiritual", seasons: ["winter", "autumn"], best: "Nov – Feb", note: "Dawn boat ride past 84 ghats; Dev Deepawali in November lights a million lamps." },
  { name: "Jaipur", hindi: "जयपुर", state: "Rajasthan", region: "North", cat: "Royal", seasons: ["winter", "autumn"], best: "Oct – Mar", note: "Pink City palaces, Amber Fort's Sheesh Mahal and the Literature Festival each January." },
  { name: "Udaipur", hindi: "उदयपुर", state: "Rajasthan", region: "West", cat: "Royal", seasons: ["winter", "monsoon", "autumn"], best: "Sep – Mar", note: "Lake Pichola is fullest right after the rains — monsoon is secretly the best time." },
  { name: "Jaisalmer", hindi: "जैसलमेर", state: "Rajasthan", region: "West", cat: "Desert", seasons: ["winter"], best: "Nov – Feb", note: "Camel safari into the Thar and a night under Sam dunes' stars. Avoid summer entirely." },
  { name: "Jodhpur", hindi: "जोधपुर", state: "Rajasthan", region: "West", cat: "Royal", seasons: ["winter", "autumn"], best: "Oct – Mar", note: "Mehrangarh Fort towers over an ocean of indigo-blue houses." },
  { name: "Pushkar", hindi: "पुष्कर", state: "Rajasthan", region: "West", cat: "Spiritual", seasons: ["autumn", "winter"], best: "Oct – Nov", note: "Time it with the Camel Fair — 50,000 camels and the world's only Brahma temple." },
  { name: "Ranthambore", hindi: "रणथंभौर", state: "Rajasthan", region: "North", cat: "Wildlife", seasons: ["winter", "summer"], best: "Oct – Apr", note: "Tigers lounging on 1,000-year-old fort ruins. April–May gives the highest sighting odds." },
  { name: "Mount Abu", hindi: "माउंट आबू", state: "Rajasthan", region: "West", cat: "Hills", seasons: ["summer", "monsoon"], best: "Mar – Jun", note: "Rajasthan's only hill station — Dilwara's marble Jain carvings are unmatched." },
  { name: "Bikaner", hindi: "बीकानेर", state: "Rajasthan", region: "West", cat: "Desert", seasons: ["winter"], best: "Oct – Mar", note: "Junagarh Fort, camel breeding farm and Rajasthan's richest street food." },
  { name: "Amritsar", hindi: "अमृतसर", state: "Punjab", region: "North", cat: "Spiritual", seasons: ["winter", "autumn"], best: "Oct – Mar", note: "Golden Temple at 4 AM, langar for 100,000, and Wagah border's evening thunder." },
  { name: "Delhi", hindi: "दिल्ली", state: "Delhi (NCT)", region: "North", cat: "City", seasons: ["winter", "autumn"], best: "Oct – Mar", note: "Three UNESCO sites in one city — Qutub Minar, Humayun's Tomb, Red Fort." },
  { name: "Rishikesh", hindi: "ऋषिकेश", state: "Uttarakhand", region: "North", cat: "Spiritual", seasons: ["autumn", "winter", "summer"], best: "Sep – Nov", note: "Yoga capital of the world; Ganga rafting season peaks right after the monsoon." },
  { name: "Ladakh", hindi: "लद्दाख", state: "Ladakh (UT)", region: "North", cat: "Adventure", seasons: ["summer"], best: "May – Sep", note: "Pangong Tso, Nubra's dunes and Khardung La. Roads shut by October — summer only." },
  { name: "Spiti Valley", hindi: "स्पीति घाटी", state: "Himachal Pradesh", region: "North", cat: "Adventure", seasons: ["summer", "monsoon"], best: "Jun – Sep", note: "A cold desert of 1,000-year-old monasteries — and one of India's few rain-shadow monsoon escapes." },
  { name: "Manali", hindi: "मनाली", state: "Himachal Pradesh", region: "North", cat: "Hills", seasons: ["summer", "winter"], best: "Mar – Jun", note: "Gateway to Rohtang and Solang; December brings snowfall and skiing." },
  { name: "Shimla", hindi: "शिमला", state: "Himachal Pradesh", region: "North", cat: "Hills", seasons: ["summer", "winter"], best: "Mar – Jun", note: "The Raj summer capital and the UNESCO-listed Kalka–Shimla toy train." },
  { name: "Dharamshala", hindi: "धर्मशाला", state: "Himachal Pradesh", region: "North", cat: "Hills", seasons: ["summer", "autumn"], best: "Mar – Jun", note: "Home of the Dalai Lama; McLeodganj's Tibetan quarter sits under the Dhauladhars." },
  { name: "Srinagar", hindi: "श्रीनगर", state: "Jammu & Kashmir", region: "North", cat: "Nature", seasons: ["summer", "autumn"], best: "Apr – Oct", note: "Dal Lake shikaras, Mughal gardens and chinar trees ablaze red every November." },
  { name: "Gulmarg", hindi: "गुलमर्ग", state: "Jammu & Kashmir", region: "North", cat: "Adventure", seasons: ["winter", "summer"], best: "Dec – Mar", note: "Asia's highest gondola and India's finest powder skiing." },
  { name: "Pahalgam", hindi: "पहलगाम", state: "Jammu & Kashmir", region: "North", cat: "Nature", seasons: ["summer", "autumn"], best: "Apr – Oct", note: "Betaab Valley's meadows and the base camp for the Amarnath yatra." },
  { name: "Nainital", hindi: "नैनीताल", state: "Uttarakhand", region: "North", cat: "Hills", seasons: ["summer", "autumn"], best: "Mar – Jun", note: "An emerald lake ringed by seven hills — Kumaon's much-loved summer retreat." },
  { name: "Mussoorie", hindi: "मसूरी", state: "Uttarakhand", region: "North", cat: "Hills", seasons: ["summer", "autumn"], best: "Mar – Jun", note: "'Queen of the Hills' — Kempty Falls and views across the Doon Valley." },
  { name: "Auli", hindi: "औली", state: "Uttarakhand", region: "North", cat: "Adventure", seasons: ["winter", "summer"], best: "Dec – Mar", note: "Skiing slopes facing Nanda Devi, India's second-highest peak." },
  { name: "Valley of Flowers", hindi: "फूलों की घाटी", state: "Uttarakhand", region: "North", cat: "Nature", seasons: ["monsoon"], best: "Jul – Aug", note: "Opens only in the monsoon — 500+ alpine species bloom at once. UNESCO listed." },
  { name: "Jim Corbett", hindi: "जिम कॉर्बेट", state: "Uttarakhand", region: "North", cat: "Wildlife", seasons: ["winter", "autumn", "summer"], best: "Nov – Jun", note: "India's oldest national park, founded 1936 — tigers, elephants and the Ramganga." },
  { name: "Haridwar", hindi: "हरिद्वार", state: "Uttarakhand", region: "North", cat: "Spiritual", seasons: ["winter", "autumn"], best: "Oct – Mar", note: "Har Ki Pauri's evening Ganga Aarti, and one of four Kumbh Mela cities." },
  { name: "Mathura & Vrindavan", hindi: "मथुरा वृंदावन", state: "Uttar Pradesh", region: "North", cat: "Spiritual", seasons: ["winter", "summer"], best: "Oct – Mar", note: "Krishna's birthplace — and the most riotous Holi celebration on Earth each March." },

  /* ---------------- SOUTH ---------------- */
  { name: "Kerala Backwaters", hindi: "केरल जलमार्ग", state: "Kerala", region: "South", cat: "Nature", seasons: ["winter", "autumn"], best: "Sep – Mar", note: "Overnight kettuvallam houseboat on Vembanad — slow travel perfected." },
  { name: "Munnar", hindi: "मुन्नार", state: "Kerala", region: "South", cat: "Hills", seasons: ["monsoon", "summer", "winter"], best: "Jun – Sep", note: "Endless tea terraces; the monsoon mist here is the whole point." },
  { name: "Kochi", hindi: "कोच्चि", state: "Kerala", region: "South", cat: "Heritage", seasons: ["winter", "autumn"], best: "Oct – Mar", note: "Chinese fishing nets, Jew Town spice markets and the Kochi-Muziris Biennale." },
  { name: "Wayanad", hindi: "वायनाड", state: "Kerala", region: "South", cat: "Nature", seasons: ["monsoon", "winter"], best: "Jun – Oct", note: "Edakkal's prehistoric carvings and waterfalls at full roar in the rains." },
  { name: "Athirappilly Falls", hindi: "अथिरापिल्ली", state: "Kerala", region: "South", cat: "Nature", seasons: ["monsoon"], best: "Jul – Sep", note: "India's 'Niagara' — 80 feet wide and thunderous only during the monsoon." },
  { name: "Madurai", hindi: "मदुरै", state: "Tamil Nadu", region: "South", cat: "Spiritual", seasons: ["winter"], best: "Oct – Mar", note: "Meenakshi Temple's fourteen rainbow gopurams, awake for 2,500 years." },
  { name: "Mahabalipuram", hindi: "महाबलीपुरम", state: "Tamil Nadu", region: "South", cat: "Heritage", seasons: ["winter"], best: "Nov – Feb", note: "7th-century Pallava rock temples carved facing the Bay of Bengal. UNESCO listed." },
  { name: "Pondicherry", hindi: "पुदुच्चेरी", state: "Puducherry", region: "South", cat: "Beach", seasons: ["winter"], best: "Oct – Mar", note: "French Quarter cafés, Auroville's golden dome and quiet promenade mornings." },
  { name: "Ooty", hindi: "ऊटी", state: "Tamil Nadu", region: "South", cat: "Hills", seasons: ["summer", "autumn"], best: "Mar – Jun", note: "Nilgiri Mountain Railway — a UNESCO-listed steam climb through tea country." },
  { name: "Kodaikanal", hindi: "कोडैकनाल", state: "Tamil Nadu", region: "South", cat: "Hills", seasons: ["summer", "monsoon"], best: "Apr – Jun", note: "'Princess of Hill Stations' — star-shaped lake wrapped in shola forest." },
  { name: "Rameswaram", hindi: "रामेश्वरम", state: "Tamil Nadu", region: "South", cat: "Spiritual", seasons: ["winter"], best: "Oct – Mar", note: "One of the Char Dham; the temple corridor is India's longest at 1,200 metres." },
  { name: "Kanyakumari", hindi: "कन्याकुमारी", state: "Tamil Nadu", region: "South", cat: "Beach", seasons: ["winter", "autumn"], best: "Oct – Mar", note: "Land's end — watch sunrise and sunset over three seas from the same spot." },
  { name: "Hampi", hindi: "हम्पी", state: "Karnataka", region: "South", cat: "Heritage", seasons: ["winter", "autumn"], best: "Oct – Feb", note: "1,600 Vijayanagara monuments among surreal boulders. UNESCO listed." },
  { name: "Mysuru", hindi: "मैसूर", state: "Karnataka", region: "South", cat: "Royal", seasons: ["winter", "autumn"], best: "Oct – Feb", note: "Visit during Dasara — the palace blazes with 97,000 bulbs every evening." },
  { name: "Coorg", hindi: "कुर्ग", state: "Karnataka", region: "South", cat: "Hills", seasons: ["monsoon", "winter"], best: "Jun – Sep", note: "Coffee estates in the rain — the 'Scotland of India' smells of wet arabica." },
  { name: "Gokarna", hindi: "गोकर्ण", state: "Karnataka", region: "South", cat: "Beach", seasons: ["winter"], best: "Nov – Feb", note: "Goa's quieter cousin — temple town by day, empty crescent beaches by evening." },
  { name: "Hyderabad", hindi: "हैदराबाद", state: "Telangana", region: "South", cat: "City", seasons: ["winter", "autumn"], best: "Oct – Mar", note: "Charminar, Golconda Fort and the dum biryani that defined a dynasty." },
  { name: "Tirupati", hindi: "तिरुपति", state: "Andhra Pradesh", region: "South", cat: "Spiritual", seasons: ["winter", "autumn"], best: "Sep – Mar", note: "The world's most-visited shrine — up to 100,000 pilgrims on a single day." },

  /* ---------------- WEST & CENTRAL ---------------- */
  { name: "Goa", hindi: "गोवा", state: "Goa", region: "West", cat: "Beach", seasons: ["winter", "autumn"], best: "Nov – Feb", note: "Sunset shacks, Portuguese chapels and Saturday night markets in Arpora." },
  { name: "Rann of Kutch", hindi: "कच्छ का रण", state: "Gujarat", region: "West", cat: "Desert", seasons: ["winter"], best: "Nov – Feb", note: "A white salt sea that turns silver at full moon during Rann Utsav." },
  { name: "Gir National Park", hindi: "गिर वन", state: "Gujarat", region: "West", cat: "Wildlife", seasons: ["winter", "summer"], best: "Dec – Mar", note: "The last wild Asiatic lions on Earth — roughly 670 of them, all here." },
  { name: "Ajanta & Ellora", hindi: "अजंता एलोरा", state: "Maharashtra", region: "Central", cat: "Heritage", seasons: ["winter", "monsoon"], best: "Oct – Mar", note: "34 rock-cut caves, including Kailasa — carved top-down from one single rock." },
  { name: "Mumbai", hindi: "मुंबई", state: "Maharashtra", region: "West", cat: "City", seasons: ["winter"], best: "Nov – Feb", note: "Gateway of India, Marine Drive at dusk and Elephanta's island caves." },
  { name: "Lonavala", hindi: "लोणावला", state: "Maharashtra", region: "West", cat: "Nature", seasons: ["monsoon"], best: "Jun – Sep", note: "The Sahyadris turn fluorescent green and 100 waterfalls appear overnight." },
  { name: "Mahabaleshwar", hindi: "महाबलेश्वर", state: "Maharashtra", region: "West", cat: "Hills", seasons: ["summer", "monsoon"], best: "Mar – Jun", note: "Strawberry farms, Arthur's Seat and valley views over the Krishna river." },
  { name: "Khajuraho", hindi: "खजुराहो", state: "Madhya Pradesh", region: "Central", cat: "Heritage", seasons: ["winter", "autumn"], best: "Oct – Feb", note: "Chandela sculpture at its peak; the Dance Festival runs each February." },
  { name: "Bandhavgarh", hindi: "बांधवगढ़", state: "Madhya Pradesh", region: "Central", cat: "Wildlife", seasons: ["winter", "summer"], best: "Oct – Jun", note: "The densest tiger population in India — sightings are near-guaranteed in May." },
  { name: "Kanha", hindi: "कान्हा", state: "Madhya Pradesh", region: "Central", cat: "Wildlife", seasons: ["winter", "summer"], best: "Oct – Jun", note: "Kipling's Jungle Book forest — sal groves, barasingha and tigers." },
  { name: "Orchha", hindi: "ओरछा", state: "Madhya Pradesh", region: "Central", cat: "Heritage", seasons: ["winter", "autumn"], best: "Oct – Mar", note: "Bundela cenotaphs on the Betwa — the most underrated ruin-town in India." },
  { name: "Sanchi", hindi: "साँची", state: "Madhya Pradesh", region: "Central", cat: "Spiritual", seasons: ["winter", "monsoon"], best: "Oct – Mar", note: "Ashoka's Great Stupa, 3rd century BCE — Buddhism's oldest stone monument." },

  /* ---------------- EAST & NORTHEAST ---------------- */
  { name: "Bodh Gaya", hindi: "बोधगया", state: "Bihar", region: "East", cat: "Spiritual", seasons: ["winter", "autumn"], best: "Oct – Mar", note: "Under the Bodhi tree's descendant, Siddhartha became the Buddha. UNESCO listed." },
  { name: "Nalanda", hindi: "नालंदा", state: "Bihar", region: "East", cat: "Heritage", seasons: ["winter"], best: "Oct – Mar", note: "The world's first residential university, 427 CE — 10,000 students once studied here." },
  { name: "Rajgir", hindi: "राजगीर", state: "Bihar", region: "East", cat: "Spiritual", seasons: ["winter"], best: "Oct – Mar", note: "Hot springs, Vishwa Shanti Stupa and a ropeway over Buddha's favourite hills." },
  { name: "Konark", hindi: "कोणार्क", state: "Odisha", region: "East", cat: "Heritage", seasons: ["winter", "autumn"], best: "Oct – Feb", note: "The Sun God's stone chariot — 24 carved wheels that work as sundials." },
  { name: "Puri", hindi: "पुरी", state: "Odisha", region: "East", cat: "Spiritual", seasons: ["winter", "monsoon"], best: "Oct – Feb", note: "Jagannath Temple; the Rath Yatra each July pulls chariots 45 feet tall." },
  { name: "Kolkata", hindi: "कोलकाता", state: "West Bengal", region: "East", cat: "City", seasons: ["autumn", "winter"], best: "Oct – Feb", note: "Come for Durga Puja — the whole city becomes an open-air art gallery." },
  { name: "Sundarbans", hindi: "सुंदरबन", state: "West Bengal", region: "East", cat: "Wildlife", seasons: ["winter"], best: "Nov – Feb", note: "The largest mangrove forest on Earth, and the only swimming tigers." },
  { name: "Darjeeling", hindi: "दार्जिलिंग", state: "West Bengal", region: "East", cat: "Hills", seasons: ["summer", "autumn"], best: "Mar – May", note: "Tiger Hill sunrise over Kanchenjunga, and a 143-year-old toy train." },
  { name: "Gangtok", hindi: "गंगटोक", state: "Sikkim", region: "Northeast", cat: "Hills", seasons: ["summer", "autumn"], best: "Mar – Jun", note: "Rumtek Monastery, Tsomgo Lake and Nathu La on the old Silk Route." },
  { name: "Kaziranga", hindi: "काज़ीरंगा", state: "Assam", region: "Northeast", cat: "Wildlife", seasons: ["winter"], best: "Nov – Apr", note: "Two-thirds of all one-horned rhinos alive today graze these floodplains." },
  { name: "Majuli", hindi: "माजुली", state: "Assam", region: "Northeast", cat: "Nature", seasons: ["autumn", "winter"], best: "Oct – Mar", note: "The world's largest river island — Vaishnavite satras and mask-making villages." },
  { name: "Shillong", hindi: "शिलांग", state: "Meghalaya", region: "Northeast", cat: "Hills", seasons: ["autumn", "summer"], best: "Sep – Nov", note: "'Scotland of the East' — waterfalls, pine ridges and India's live-music capital." },
  { name: "Cherrapunji", hindi: "चेरापूंजी", state: "Meghalaya", region: "Northeast", cat: "Nature", seasons: ["monsoon", "autumn"], best: "Jun – Sep", note: "The wettest place on Earth — living root bridges grown over 500 years." },
  { name: "Tawang", hindi: "तवांग", state: "Arunachal Pradesh", region: "Northeast", cat: "Adventure", seasons: ["summer", "autumn"], best: "Apr – Oct", note: "India's largest monastery at 10,000 ft, reached over the Sela Pass." },
  { name: "Ziro Valley", hindi: "ज़ीरो घाटी", state: "Arunachal Pradesh", region: "Northeast", cat: "Nature", seasons: ["monsoon", "autumn"], best: "Jul – Oct", note: "Apatani rice terraces, pine hills and the Ziro Music Festival each September." },

  /* ---------------- ISLANDS ---------------- */
  { name: "Andaman Islands", hindi: "अंडमान", state: "Andaman & Nicobar", region: "South", cat: "Beach", seasons: ["winter", "autumn"], best: "Oct – Mar", note: "Radhanagar Beach, Havelock's coral walls and India's best scuba diving." },
  { name: "Lakshadweep", hindi: "लक्षद्वीप", state: "Lakshadweep", region: "South", cat: "Beach", seasons: ["winter"], best: "Oct – Mar", note: "36 coral atolls, lagoons the colour of glass — permits required, crowds never." },
];
