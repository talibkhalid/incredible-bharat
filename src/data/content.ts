/* ------------------------------------------------------------------ */
/*  Bharat Darshan — content data                                      */
/* ------------------------------------------------------------------ */

const px = (id: number, w = 1200, ext = "jpeg") =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.${ext}?auto=compress&cs=tinysrgb&w=${w}`;

export const HERO_IMG = px(30638767, 2000);

export interface Iconic {
  index: string;
  name: string;
  hindi: string;
  place: string;
  tag: string;
  meta: string;
  desc: string;
  img: string;
}

export const ICONIC: Iconic[] = [
  {
    index: "01",
    name: "Taj Mahal",
    hindi: "ताज महल",
    place: "Agra · Uttar Pradesh",
    tag: "Mughal Marvel",
    meta: "1653 CE · UNESCO 1983",
    desc: "Shah Jahan's moonlight-white elegy to Mumtaz — twenty thousand artisans, twenty-two years, one perfect symmetry.",
    img: px(19149616, 1300),
  },
  {
    index: "02",
    name: "Hawa Mahal",
    hindi: "हवा महल",
    place: "Jaipur · Rajasthan",
    tag: "The Pink City",
    meta: "1799 CE · Sawai Pratap Singh",
    desc: "953 latticed windows built so royal women could watch the city breathe — a facade that is all poetry, no wall.",
    img: px(19195937, 1100),
  },
  {
    index: "03",
    name: "Varanasi",
    hindi: "वाराणसी",
    place: "Uttar Pradesh",
    tag: "The Eternal City",
    meta: "c. 1200 BCE · 84 Ghats",
    desc: "Older than history, older than legend — oil lamps drift on the Ganga at dusk exactly as they have for three millennia.",
    img: px(16745046, 1100),
  },
  {
    index: "04",
    name: "Kerala Backwaters",
    hindi: "केरल",
    place: "Alappuzha · Kerala",
    tag: "God's Own Country",
    meta: "900 km of canals",
    desc: "Emerald lagoons where kettuvallam houseboats drift past coconut palms — here, time moves at the speed of an oar.",
    img: px(35347836, 1300),
  },
  {
    index: "05",
    name: "Ladakh",
    hindi: "लद्दाख",
    place: "Trans-Himalaya",
    tag: "Land of High Passes",
    meta: "Pangong Tso · 4,350 m",
    desc: "A cold desert cradled by the Himalaya, where one lake turns seven shades of blue and monasteries hang off cliffs.",
    img: px(18014641, 1300),
  },
  {
    index: "06",
    name: "Golden Temple",
    hindi: "स्वर्ण मंदिर",
    place: "Amritsar · Punjab",
    tag: "Sacred Shrine",
    meta: "1604 CE · Sri Harmandir Sahib",
    desc: "Gold leaf afloat on the Amrit Sarovar; its langar kitchen serves a hundred thousand free meals every single day.",
    img: px(28905555, 1300),
  },
  {
    index: "07",
    name: "Hampi",
    hindi: "हम्पी",
    place: "Karnataka",
    tag: "City of Victory",
    meta: "14th c. · UNESCO 1986",
    desc: "The fallen capital of Vijayanagara — 1,600 stone wonders strewn among surreal granite hills that the epics crossed.",
    img: px(37040437, 1300),
  },
  {
    index: "08",
    name: "Udaipur",
    hindi: "उदयपुर",
    place: "Rajasthan",
    tag: "City of Lakes",
    meta: "1559 CE · Udai Singh II",
    desc: "White marble palaces floating on Lake Pichola — the most romantic skyline in all of Rajputana.",
    img: px(33658452, 1300),
  },
];

/* ------------------------------------------------------------------ */

export interface Place {
  name: string;
  hindi: string;
  state: string;
  cat: string;
  best: string;
  desc: string;
  img: string;
}

export interface Region {
  id: string;
  label: string;
  hindi: string;
  blurb: string;
  places: Place[];
  chips: string[];
}

export const REGIONS: Region[] = [
  {
    id: "north",
    label: "North",
    hindi: "उत्तर",
    blurb: "Mughal marble, Rajput forts, the sacred Ganga and the roof of the world.",
    places: [
      {
        name: "Jaipur",
        hindi: "जयपुर",
        state: "Rajasthan",
        cat: "Heritage",
        best: "Oct – Mar",
        desc: "Pink sandstone palaces, Amber Fort's mirror hall and bazaars dyed in a hundred colours.",
        img: px(16534739, 900),
      },
      {
        name: "Varanasi",
        hindi: "वाराणसी",
        state: "Uttar Pradesh",
        cat: "Spiritual",
        best: "Nov – Feb",
        desc: "Take a boat at dawn past 84 ghats; by dusk a thousand flames rise at the Ganga Aarti.",
        img: px(31072594, 900),
      },
      {
        name: "Ladakh",
        hindi: "लद्दाख",
        state: "Ladakh (UT)",
        cat: "Adventure",
        best: "May – Sep",
        desc: "Moonscape monasteries, electric-blue Pangong and roads that kiss 5,600 metres.",
        img: px(2702627, 900),
      },
      {
        name: "Amritsar",
        hindi: "अमृतसर",
        state: "Punjab",
        cat: "Spiritual",
        best: "Oct – Mar",
        desc: "The Golden Temple's still reflection, the langar's warmth and Wagah's evening thunder.",
        img: px(37058080, 900),
      },
    ],
    chips: ["Agra", "Delhi", "Rishikesh", "Khajuraho", "Spiti", "Shimla", "Mathura", "Jim Corbett"],
  },
  {
    id: "south",
    label: "South",
    hindi: "दक्षिण",
    blurb: "Temple towers, spice hills, slow lagoons and empires carved in granite.",
    places: [
      {
        name: "Kerala Backwaters",
        hindi: "केरल",
        state: "Kerala",
        cat: "Nature",
        best: "Sep – Mar",
        desc: "Kettuvallam houseboats, ayurveda and glassy dawns on Lake Vembanad.",
        img: px(10933045, 900),
      },
      {
        name: "Hampi",
        hindi: "हम्पी",
        state: "Karnataka",
        cat: "Heritage",
        best: "Oct – Feb",
        desc: "Boulder-strewn ruins of a 14th-century megacity on the banks of the Tungabhadra.",
        img: px(18331785, 900),
      },
      {
        name: "Madurai",
        hindi: "मदुरै",
        state: "Tamil Nadu",
        cat: "Temples",
        best: "Oct – Mar",
        desc: "Meenakshi's rainbow gopurams reign over a temple city awake for 2,500 years.",
        img: px(39341991, 900),
      },
      {
        name: "Mysuru",
        hindi: "मैसूर",
        state: "Karnataka",
        cat: "Royal",
        best: "Oct – Feb",
        desc: "An Indo-Saracenic palace lit by 97,000 bulbs, and markets perfumed with sandalwood.",
        img: px(34962788, 900),
      },
    ],
    chips: ["Coorg", "Munnar", "Pondicherry", "Mahabalipuram", "Rameswaram", "Ooty", "Alleppey"],
  },
  {
    id: "east",
    label: "East & NE",
    hindi: "पूर्व",
    blurb: "Tea-green hills, tiger tides and temple chariots facing the rising sun.",
    places: [
      {
        name: "Darjeeling",
        hindi: "दार्जिलिंग",
        state: "West Bengal",
        cat: "Hills",
        best: "Mar – May",
        desc: "Tea gardens rolling toward Kanchenjunga, and a 143-year-old whistling toy train.",
        img: px(38426620, 900),
      },
      {
        name: "Sundarbans",
        hindi: "सुंदरबन",
        state: "West Bengal",
        cat: "Wildlife",
        best: "Oct – Mar",
        desc: "The planet's largest mangrove — tide-country of the swimming Royal Bengal tiger.",
        img: px(29290592, 900),
      },
      {
        name: "Konark",
        hindi: "कोणार्क",
        state: "Odisha",
        cat: "Heritage",
        best: "Oct – Feb",
        desc: "The Sun God's colossal stone chariot, carved wheel by wheel since 1250 CE.",
        img: px(31598958, 900),
      },
      {
        name: "Kaziranga",
        hindi: "काज़ीरंगा",
        state: "Assam",
        cat: "Wildlife",
        best: "Nov – Apr",
        desc: "Two-thirds of the world's one-horned rhinos graze these Brahmaputra floodplains.",
        img: px(31121023, 900),
      },
      {
        name: "Bodh Gaya",
        hindi: "बोधगया",
        state: "Bihar",
        cat: "Spiritual",
        best: "Oct – Mar",
        desc: "Beneath the Bodhi tree's living descendant, Siddhartha became the Buddha — the Mahabodhi stupa, UNESCO-listed in 2002.",
        img: px(36235763, 900),
      },
    ],
    chips: ["Kolkata", "Puri", "Nalanda", "Rajgir", "Gangtok", "Tawang", "Shillong", "Cherrapunji"],
  },
  {
    id: "west",
    label: "West",
    hindi: "पश्चिम",
    blurb: "Golden deserts, white salt seas, royal lakes and the Arabian shore.",
    places: [
      {
        name: "Goa",
        hindi: "गोवा",
        state: "Goa",
        cat: "Beach",
        best: "Nov – Feb",
        desc: "Sunset shacks, Portuguese chapels and a hundred kilometres of Arabian Sea shore.",
        img: px(39182453, 900),
      },
      {
        name: "Udaipur",
        hindi: "उदयपुर",
        state: "Rajasthan",
        cat: "Royal",
        best: "Sep – Mar",
        desc: "Marble palaces mirrored in Pichola — the most romantic skyline of Rajputana.",
        img: px(27960113, 900),
      },
      {
        name: "Jaisalmer",
        hindi: "जैसलमेर",
        state: "Rajasthan",
        cat: "Desert",
        best: "Oct – Mar",
        desc: "A living golden fort of 1156 CE, rising like a sandcastle out of the Thar.",
        img: px(37415387, 900),
      },
      {
        name: "Rann of Kutch",
        hindi: "कच्छ का रण",
        state: "Gujarat",
        cat: "Wonder",
        best: "Nov – Feb",
        desc: "An endless white salt desert that turns silver under the full moon of Rann Utsav.",
        img: px(19220904, 900),
      },
    ],
    chips: ["Mumbai", "Ajanta–Ellora", "Gir", "Dwarka", "Pushkar", "Bikaner", "Mount Abu"],
  },
];

/* ------------------------------------------------------------------ */

export interface CultureTile {
  title: string;
  hindi: string;
  img: string;
  desc: string;
  tags: string;
  big?: boolean;
}

export const CULTURE: CultureTile[] = [
  {
    title: "The Classical Dances",
    hindi: "नृत्य",
    img: px(20258867, 1400),
    desc: "Eight classical forms — from Bharatanatyam to Sattriya — where even an eyebrow can narrate an entire epic.",
    tags: "Bharatanatyam · Kathak · Kathakali · Odissi",
    big: true,
  },
  {
    title: "Sacred Geometry",
    hindi: "मंदिर",
    img: px(10271157, 900),
    desc: "From Ajanta's painted caves to Madurai's fourteen gopurams — geometry composed as prayer.",
    tags: "Ajanta · Ellora · Madurai",
  },
  {
    title: "A Thousand Kitchens",
    hindi: "ज़ायका",
    img: px(29148133, 900),
    desc: "28 states, 28 cuisines — dum biryani in Hyderabad, Onam sadhya on a banana leaf.",
    tags: "Thali · Biryani · Sadhya",
  },
  {
    title: "Woven Histories",
    hindi: "रेशम",
    img: px(10317127, 900),
    desc: "Banarasi silk and Kanchipuram zari — heirlooms threaded with real gold.",
    tags: "Banarasi · Kanjeevaram",
  },
  {
    title: "Breath of the Ganga",
    hindi: "योग",
    img: px(20035528, 900),
    desc: "Yoga was born on these banks; each June the whole world folds into a Namaste.",
    tags: "Rishikesh · Ayurveda",
  },
  {
    title: "Ragas & Rhythm",
    hindi: "राग",
    img: px(39943155, 900),
    desc: "Hindustani ragas for monsoon evenings, Carnatic kritis sung before the dawn lamp.",
    tags: "Hindustani · Carnatic",
  },
];

/* ------------------------------------------------------------------ */

export interface Festival {
  name: string;
  hindi: string;
  when: string;
  where: string;
  desc: string;
  img: string;
  accent: string;
  wide?: boolean;
  feature?: boolean;
}

export const FESTIVALS: Festival[] = [
  {
    name: "Diwali",
    hindi: "दीपावली",
    when: "Oct – Nov",
    where: "Across India",
    desc: "The night a billion diyas outshine the stars — the homecoming of light over darkness.",
    img: px(6138896, 1300),
    accent: "#e2a33d",
    wide: true,
  },
  {
    name: "Holi",
    hindi: "होली",
    when: "March",
    where: "Mathura · Vrindavan",
    desc: "Spring arrives in clouds of gulal; strangers and saints dance as one colour.",
    img: px(3913942, 900),
    accent: "#c9457c",
  },
  {
    name: "Durga Puja",
    hindi: "दुर्गा पूजा",
    when: "Sep – Oct",
    where: "Kolkata · Bengal",
    desc: "Five days when Bengal turns into an open-air gallery of goddess, drum and dhunuchi smoke.",
    img: px(34283958, 900, "png"),
    accent: "#c2451e",
  },
  {
    name: "Onam",
    hindi: "ओणम",
    when: "Aug – Sep",
    where: "Kerala",
    desc: "Ten days of pookkalam florals, grand sadhyas and hundred-oared snake boats on the Pampa.",
    img: px(8377242, 900),
    accent: "#3f6b4f",
  },
  {
    name: "Pushkar Fair",
    hindi: "पुष्कर मेला",
    when: "Oct – Nov",
    where: "Rajasthan",
    desc: "Fifty thousand camels, turbaned traders and hot-air balloons over one sacred lake.",
    img: px(19285083, 900),
    accent: "#c87f42",
  },
  {
    name: "Eid-ul-Fitr",
    hindi: "ईद-उल-फ़ित्र",
    when: "Shawwal · Chaand Raat",
    where: "Jama Masjid, Delhi · Nationwide",
    desc: "The crescent moon ends thirty days of fasting — at dawn, tens of thousands bow together before Jama Masjid's minarets; then silvered sewaiyan, ittar on wrists, and one greeting on every street: Eid Mubarak.",
    img: px(20083843, 1400),
    accent: "#2e7d5b",
    feature: true,
  },
];

export const MARQUEE_PLACES = [
  "Taj Mahal",
  "Jaipur",
  "Varanasi",
  "Kerala",
  "Ladakh",
  "Hampi",
  "Amritsar",
  "Udaipur",
  "Madurai",
  "Goa",
  "Bodh Gaya",
  "Darjeeling",
  "Kaziranga",
];

export const STATS = [
  { value: 43, suffix: "", label: "UNESCO World Heritage Sites", hindi: "धरोहर" },
  { value: 22, suffix: "", label: "Scheduled languages, 1 people", hindi: "भाषाएँ" },
  { value: 8, suffix: "", label: "Classical dance traditions", hindi: "नृत्य" },
  { value: 5000, suffix: "+", label: "Years of living history", hindi: "इतिहास" },
];

export const LEGACY_IMG = px(19149616, 1100);
export const LEGACY_IMG_2 = px(34058994, 800);
