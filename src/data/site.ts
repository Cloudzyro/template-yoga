// Everything on the site comes from this file. Change the text, schedule,
// teachers and workshops here; the pages update on the next build.

export const site = {
  name: "Reedbank Yoga House",
  shortName: "Reedbank",
  tagline: "Yoga by the marsh in Leigh-on-Sea",
  description:
    "Reedbank Yoga House is a small yoga studio by the estuary in Leigh-on-Sea, Essex. Unhurried classes for every level, seven days a week, with a three-week intro offer for new students.",
  // Where the Book buttons go: Momence, Mindbody, Walla, Arketa or your own page.
  bookingUrl: "https://example.com/book",
  phone: "01632 960318",
  email: "hello@reedbankyoga.example",
  address: {
    street: "22 Cockle Row, upstairs",
    city: "Leigh-on-Sea",
    region: "Essex",
    postal: "SS9 2ER",
  },
  mapsUrl: "https://www.openstreetmap.org/search?query=Leigh-on-Sea%20SS9",
  parking: "Pay and display on Cockle Row, free after 6pm. Leigh-on-Sea station is a five-minute walk, and there are bike racks by the door.",
  social: [
    { label: "Instagram", url: "https://instagram.com/" },
    { label: "Newsletter", url: "https://example.com/newsletter" },
  ],
};

export const home = {
  heroTitle: "Slow down by the water",
  heroText:
    "Small classes in a light-filled room above the cockle sheds. Come for a steady practice, a softer week or your very first downward dog.",
  introTitle: "New here",
  introText:
    "Three weeks of unlimited classes for £45, so you can try every style and teacher before you decide anything.",
  roomNote:
    "Two rooms: the Tide Room holds 22 mats and faces the marsh; the Reed Room holds 10 and is kept warm for slow classes.",
};

export const introOffer = {
  price: "£45",
  length: "3 weeks unlimited",
  summary:
    "Your first three weeks, any class on the schedule, as often as you like. It starts on the day of your first class and is for new students only.",
  bring: [
    "Clothes you can move and stretch in",
    "A water bottle (we have a filling station)",
    "Your own mat if you have one; ours are free to borrow",
    "Nothing else: blocks, straps, bolsters and blankets are all here",
  ],
  tips: [
    {
      title: "Arrive ten minutes early",
      text: "Time to sign in, find a spot and tell the teacher about any injuries or anything they should know.",
    },
    {
      title: "Start with Foundations or Slow and Restore",
      text: "Both are taught at an easy pace with plenty of explanation. Flow will make more sense after a few of these.",
    },
    {
      title: "Rest whenever you like",
      text: "Child's pose is always an option. Nobody is keeping score, and teachers will offer easier versions of every pose.",
    },
    {
      title: "Eat lightly beforehand",
      text: "A light snack an hour or two before class is plenty. Practising on a full stomach is no fun for anyone.",
    },
  ],
  pricing: [
    { name: "Drop-in class", price: "£15", note: "One class, valid 30 days" },
    { name: "10-class card", price: "£130", note: "Shareable with family, valid 6 months" },
    { name: "Monthly unlimited", price: "£99", note: "Renews monthly, pause any time" },
    { name: "Community class", price: "£6", note: "Sundays 5pm, all proceeds to the estuary wildlife trust" },
  ],
};

export type Level = "All levels" | "Level 1" | "Level 1-2" | "Level 2" | "Level 2-3";

export const classTypes = [
  {
    slug: "foundations",
    name: "Foundations",
    level: "Level 1" as Level,
    length: "60 min",
    summary: "The basic shapes and how to breathe through them, taught slowly with lots of explanation.",
    detail:
      "A good first class and a good class to come back to. We break down the poses you'll meet in every other class, use props freely and leave time for questions.",
  },
  {
    slug: "flow",
    name: "Estuary Flow",
    level: "Level 1-2" as Level,
    length: "60 or 75 min",
    summary: "A steady vinyasa that links breath and movement and builds a little warmth.",
    detail:
      "Each pose moves into the next on the breath. Expect sun salutations, standing poses and a long rest at the end. Teachers offer options in both directions.",
  },
  {
    slug: "strong-flow",
    name: "Strong Flow",
    level: "Level 2-3" as Level,
    length: "75 min",
    summary: "A longer, stronger flow with arm balances and inversions for those who want them.",
    detail:
      "For students with a regular practice. Faster pacing, longer holds and time to work on handstands, crow and headstand prep against the wall.",
  },
  {
    slug: "slow-restore",
    name: "Slow and Restore",
    level: "All levels" as Level,
    length: "60 min",
    summary: "Gentle movement, then long supported poses on bolsters and blankets.",
    detail:
      "Kind on stiff backs and tired minds. The first half moves gently; the second half is spent in a few deeply supported poses. Taught in the warm Reed Room.",
  },
  {
    slug: "yin",
    name: "Yin",
    level: "All levels" as Level,
    length: "75 min",
    summary: "Quiet floor poses held for three to five minutes to open hips, spine and shoulders.",
    detail:
      "A slow, still practice that works on the connective tissue. Good balance for runners, sailors, cyclists and anyone who mostly does strong classes.",
  },
  {
    slug: "prenatal",
    name: "Prenatal",
    level: "All levels" as Level,
    length: "60 min",
    summary: "For every trimester, with breathing, pelvic floor work and comfortable positions.",
    detail:
      "Taught by a teacher with prenatal training. Check with your GP or midwife before you start, and come from around 12 weeks.",
  },
];

export const levels = [
  {
    name: "Level 1",
    text: "New to yoga, coming back after a long break or working around an injury. Slower pace and clear instructions.",
  },
  {
    name: "Level 2",
    text: "You know the common poses by name and are comfortable in a sun salutation. More flowing, a few new challenges.",
  },
  {
    name: "Level 3",
    text: "A regular practice of a year or more. Longer sequences, arm balances and inversions with options.",
  },
  {
    name: "All levels",
    text: "Slow classes where everyone works at their own depth. A good choice on any day.",
  },
];

export const teachers = [
  {
    slug: "maren",
    name: "Maren Holloway",
    role: "Founder, teaches Flow and Yin",
    since: "Teaching since 2011",
    bio: "Maren opened Reedbank in 2018 after ten years teaching in Bristol. Her classes are steady and well paced, with a long rest at the end and a dry sense of humour throughout.",
    tone: "#a85a35",
  },
  {
    slug: "theo",
    name: "Theo Andrade",
    role: "Strong Flow and Foundations",
    since: "Teaching since 2016",
    bio: "A former rowing coach, Theo is good at explaining how a pose should feel and why. He teaches the Saturday Foundations class most new students start with.",
    tone: "#5d6b52",
  },
  {
    slug: "june",
    name: "June Okafor",
    role: "Prenatal and Slow and Restore",
    since: "Teaching since 2014",
    bio: "June is a trained doula and leads our prenatal classes and the new parents circle. Her restorative classes are known for very good blanket folding.",
    tone: "#7a6a52",
  },
  {
    slug: "ilse",
    name: "Ilse Brandt",
    role: "Yin and breathwork",
    since: "Teaching since 2019",
    bio: "Ilse teaches the late Yin classes and our breathwork workshops. She came to yoga from long-distance running and still runs the sea wall to Two Tree Island most mornings.",
    tone: "#4f5d6b",
  },
];

// The weekly schedule. Times are 24-hour "HH:MM". "room" is Tide or Reed.
export type ClassSlot = {
  time: string;
  length: number;
  type: string;
  teacher: string;
  room: "Tide Room" | "Reed Room";
  level: Level;
  note?: string;
};

export const schedule: { day: string; classes: ClassSlot[] }[] = [
  {
    day: "Monday",
    classes: [
      { time: "06:45", length: 60, type: "Estuary Flow", teacher: "Maren Holloway", room: "Tide Room", level: "Level 1-2" },
      { time: "12:15", length: 45, type: "Lunchtime Flow", teacher: "Theo Andrade", room: "Tide Room", level: "Level 1-2" },
      { time: "18:00", length: 60, type: "Foundations", teacher: "Theo Andrade", room: "Tide Room", level: "Level 1" },
      { time: "19:30", length: 75, type: "Yin", teacher: "Ilse Brandt", room: "Reed Room", level: "All levels" },
    ],
  },
  {
    day: "Tuesday",
    classes: [
      { time: "07:00", length: 60, type: "Slow and Restore", teacher: "June Okafor", room: "Reed Room", level: "All levels" },
      { time: "09:30", length: 60, type: "Prenatal", teacher: "June Okafor", room: "Reed Room", level: "All levels" },
      { time: "17:45", length: 75, type: "Strong Flow", teacher: "Theo Andrade", room: "Tide Room", level: "Level 2-3" },
      { time: "19:30", length: 60, type: "Estuary Flow", teacher: "Maren Holloway", room: "Tide Room", level: "Level 1-2" },
    ],
  },
  {
    day: "Wednesday",
    classes: [
      { time: "06:45", length: 60, type: "Estuary Flow", teacher: "Maren Holloway", room: "Tide Room", level: "Level 1-2" },
      { time: "12:15", length: 45, type: "Lunchtime Flow", teacher: "Ilse Brandt", room: "Tide Room", level: "Level 1-2" },
      { time: "18:00", length: 60, type: "Slow and Restore", teacher: "June Okafor", room: "Reed Room", level: "All levels" },
      { time: "19:30", length: 75, type: "Yin", teacher: "Ilse Brandt", room: "Reed Room", level: "All levels" },
    ],
  },
  {
    day: "Thursday",
    classes: [
      { time: "07:00", length: 60, type: "Foundations", teacher: "Theo Andrade", room: "Tide Room", level: "Level 1" },
      { time: "09:30", length: 60, type: "Prenatal", teacher: "June Okafor", room: "Reed Room", level: "All levels" },
      { time: "17:45", length: 75, type: "Strong Flow", teacher: "Maren Holloway", room: "Tide Room", level: "Level 2-3" },
      { time: "19:30", length: 60, type: "Estuary Flow", teacher: "Ilse Brandt", room: "Tide Room", level: "Level 1-2" },
    ],
  },
  {
    day: "Friday",
    classes: [
      { time: "06:45", length: 60, type: "Estuary Flow", teacher: "Theo Andrade", room: "Tide Room", level: "Level 1-2" },
      { time: "12:15", length: 45, type: "Lunchtime Flow", teacher: "Maren Holloway", room: "Tide Room", level: "Level 1-2" },
      { time: "17:30", length: 75, type: "Yin", teacher: "Ilse Brandt", room: "Reed Room", level: "All levels", note: "Candlelit" },
    ],
  },
  {
    day: "Saturday",
    classes: [
      { time: "08:00", length: 75, type: "Strong Flow", teacher: "Theo Andrade", room: "Tide Room", level: "Level 2-3" },
      { time: "10:00", length: 60, type: "Foundations", teacher: "Theo Andrade", room: "Tide Room", level: "Level 1", note: "Best first class" },
      { time: "11:30", length: 60, type: "Prenatal", teacher: "June Okafor", room: "Reed Room", level: "All levels" },
      { time: "16:30", length: 60, type: "Slow and Restore", teacher: "June Okafor", room: "Reed Room", level: "All levels" },
    ],
  },
  {
    day: "Sunday",
    classes: [
      { time: "09:00", length: 75, type: "Estuary Flow", teacher: "Maren Holloway", room: "Tide Room", level: "Level 1-2" },
      { time: "11:00", length: 60, type: "Slow and Restore", teacher: "June Okafor", room: "Reed Room", level: "All levels" },
      { time: "17:00", length: 60, type: "Community class", teacher: "Rotating teachers", room: "Tide Room", level: "All levels", note: "£6" },
    ],
  },
];

export const workshops = [
  {
    slug: "inversions",
    kind: "Workshop",
    title: "Upside down, slowly",
    date: "Saturday 16 January 2027",
    time: "1 to 3.30pm",
    price: "£35",
    teacher: "Theo Andrade",
    summary:
      "A patient approach to headstand, forearm stand and handstand at the wall. Shoulder prep, core work and how to come down safely. Level 2 and up.",
    included: ["Two and a half hours", "Handout with a home practice", "Tea afterwards"],
  },
  {
    slug: "breath",
    kind: "Workshop",
    title: "Breathwork for better sleep",
    date: "Sunday 31 January 2027",
    time: "2 to 4pm",
    price: "£28",
    teacher: "Ilse Brandt",
    summary:
      "Simple breathing practices you can do in bed, with the reasons they help. Gentle movement first, then a long guided rest. All levels.",
    included: ["Two hours", "Recordings to take home", "Bolsters and blankets"],
  },
  {
    slug: "new-parents",
    kind: "Series",
    title: "New parents circle",
    date: "Thursdays, 4 to 25 February 2027",
    time: "10.30 to 11.30am",
    price: "£60 for four weeks",
    teacher: "June Okafor",
    summary:
      "Gentle postnatal yoga with your baby on a blanket beside you. From six weeks after birth, once your GP has signed you off at your postnatal check. Babies welcome to cry.",
    included: ["Four classes", "Tea and a chat after each", "Small group of eight"],
  },
];

export const retreat = {
  title: "Spring on the Suffolk coast",
  place: "Ledgewood Farm, near Orford",
  dates: "30 April to 3 May 2027",
  price: "From £640",
  priceNote: "Shared room £640, private room £890. A £150 deposit holds your place.",
  teachers: "Maren Holloway and Ilse Brandt",
  summary:
    "Three nights on a working farm on the Suffolk marshes, a two-hour minibus ride from Leigh-on-Sea. Two classes a day, long walks on the shingle, a sauna by the river and very good food from the farm kitchen.",
  included: [
    "Three nights' lodging in the farmhouse",
    "All meals, mostly vegetarian, from the farm",
    "Two classes a day, morning flow and evening Yin",
    "Minibus from Leigh-on-Sea and back",
    "A free afternoon for the shore path or the sauna",
  ],
  notIncluded: ["Travel to Leigh-on-Sea", "Massage, booked at the farm"],
  spaces: "14 places",
};
