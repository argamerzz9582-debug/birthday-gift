// =============================================================
// ALL TEXT, DATES, PHOTOS, AND MUSIC ARE CONFIGURED FROM THIS FILE ONLY.
// Change the values below to personalize the website.
// See README.md for the full guide.
// =============================================================

export type Photo = {
  /** Path to a photo file inside /public, e.g. "/photos/1.jpg". Leave "" if there's no photo yet. */
  src: string;
  /** Optional still image shown before a video is activated. */
  posterSrc?: string;
  alt: string;
  caption: string;
};

export type TimelineEvent = {
  date: string;
  description: string;
};

const relationshipStartDate = "June 28, 2025";

export const content = {
  // --- Identity ---
  partnerName: "Jani Sayang",
  senderName: "Ihzra",
  birthdayDate: "22 December",
  relationshipStartDate,
  /**
   * The anniversary date in ISO format "YYYY-MM-DD", used to compute the
   * live "days together" counter automatically and in real time.
   * Leave "" if you don't want to show this counter.
   */
  relationshipStartDateISO: "2025-06-28" as string,

  /**
   * Optional countdown to when you'll next see each other in person, shown
   * next to the days-together counter. Since you only know the month (not
   * the exact day), this counts down to the 1st of that month rather than
   * pretending to know a precise date. Leave nextMeetupDateISO as "" to
   * hide this countdown entirely.
   */
  nextMeetupDateISO: "2026-10-01" as string,
  nextMeetupLocation: "Malang",
  nextMeetupWhenLabel: "This October",

  /**
   * Optional PIN code (any number of digits). When set, visitors must enter
   * this code on a lock screen before the site unlocks — a nice way to make
   * sure only the right person opens it. Leave "" to skip the PIN screen
   * entirely.
   */
  accessPin: "000000" as string,
  /** Optional hint shown on the lock screen to help them guess the PIN. Leave "" to hide it. */
  pinHint: "Hint: our engagement date",

  // --- Love letter ---
  loveLetterRecipient: "My Fiancée",
  loveLetterParagraphs: [
    "Sometimes I just pause and think about how much my life has changed since you walked into it. It’s been a little while since our engagement, yet every time I think about you or see your smile, I still feel the exact same peace and excitement I felt on day one.",
    "You aren't just my fiancée—you are my best friend, my biggest strength, and my home. Thank you for the way you turn every ordinary moment into something truly special. No matter how busy or exhausting my day gets, just hearing your voice or getting a single text from you makes everything feel right again.",
    "I am counting down the days until we are officially together and start our forever. I promise to always stand by your side, support every dream and happiness of yours, and love you a little more with every passing day.",
    "Thank you for choosing me, and thank you for being you.",
  ] as string[],
  loveLetterSignature: "With Love, Yours, Jannat",

  // --- Wishes & prayers ---
  wishesIntro: "A few things I keep hoping for you, Bubul:",
  wishes: [
    "May you always be healthy and happy.",
    "May all your dreams come true, one by one.",
    "May you always be surrounded by people who love you.",
    "May we keep finding reasons to smile together.",
    "May 21 be the year everything you've worked quietly for starts falling into place.",
  ] as string[],

  // --- Photos ---
  heroPhoto: {
    src: "/photos/hero.jpg",
    alt: "A man in a black suit standing on a city street at night",
    caption: "",
  } as Photo,
  closingPhoto: {
    src: "/photos/1.jpeg",
    alt: "A warm closing photo",
    caption: "",
  } as Photo,
  galleryPhotos: [
    {
      src: "/photos/our-engagement.jpg",
      alt: "A couple in pink and white traditional clothes sharing a ring moment beneath flowers and warm lights",
      caption: "A moment to keep, forever",
    },
    {
      src: "/photos/bride-with-bouquet.jpg",
      alt: "A bride in a pink veil holding a colorful bouquet",
      caption: "A bouquet full of color",
    },
    {
      src: "/photos/groom-portrait.jpg",
      alt: "A groom in white traditional clothing standing on a city street",
      caption: "Handsome in white",
    },
    {
      src: "/photos/bride-bangles.jpg",
      alt: "A smiling bride in pink showing her bangles and mehndi",
      caption: "Your smile and all that sparkle",
    },
  ] as Photo[],

  // --- Relationship timeline ---
  timeline: [
    { date: relationshipStartDate, description: "The start of our story" },
    {
      date: "Somewhere in between",
      description:
        "Countless small moments that made me fall for you more than the last",
    },
    {
      date: "Every day since",
      description:
        "Learning what it means to actually love someone, one ordinary day at a time",
    },
    {
      date: "Today",
      description: "Still so many stories left for us to write together",
    },
  ] as TimelineEvent[],

  // --- Reasons why (each item becomes one flip card) ---
  reasonsWhy: [
    "Even a few texts from you are enough to change my entire mood for the better.",
    "We don't need calls or hours of talking—just a single message from you feels like home.",
    "The patience and quiet trust we share, even when life keeps us busy with only brief check-ins.",
    "How deeply I already feel connected to your soul through nothing more than words on a screen.",
    "You never make the silence feel like distance; even in the quiet moments, I know you're mine.",
    "You're just you—and even in the simplest, shortest messages, that's already everything to me.",
  ] as string[],

  // --- About the distance (each item becomes one short paragraph) ---
  distanceParagraphs: [
    "Being far from you isn't easy, Bubul. Some days it's just a text that takes a little longer to send. Other days it's really feeling every kilometer that's between us.",
    "But distance hasn't shrunk how much I care, it's actually made me notice it more. Every call, every good morning text, every little update about your day means more than you probably know.",
    "This part is temporary though. This October in Malang isn't just a date on a countdown, it's us finally getting to be in the same place again.",
  ] as string[],

  // --- When we meet again (bucket list for the reunion) ---
  reunionBucketList: [
    "Hug you first before saying anything else.",
    "Find whatever food you've been wanting to try there.",
    "Walk around slowly, no rush, just us.",
    "Take way too many photos we'll never actually post.",
    "Just sit somewhere quiet together and not have to say goodbye at the end.",
  ] as string[],

  // --- Surprise interactions ---
  hugMessage:
    "Sending you a warm hug, Bubul. Even from far away, it still feels close.",
  secretButtonLabel: "One more thing",
  secretMessage: "I love you, Bubul, today and every day.",
  /** Tapping the generator button below shows a random line from this list. */
  sweetLines: [
    "You're my favorite notification.",
    "Distance is just a math problem, my feelings for you aren't.",
    "If missing you was a sport, I'd have a trophy by now.",
    "You make ordinary Tuesdays feel like something.",
    "I'd cross time zones just to hear you laugh.",
    "You're the best part of my day, every single day.",
    "Home isn't a place, it's wherever you are.",
    "Still not tired of you. Never will be.",
  ] as string[],

  // --- Background music ---
  // Put an audio file in public/music/ and fill in the path here, e.g. "/music/song.mp3"
  // A direct URL to an audio file also works — but it must point straight at
  // the audio file itself, not a YouTube/Spotify/Apple Music page. A page
  // link (like music.youtube.com/watch?v=...) will not play; the <audio>
  // tag can only stream an actual .mp3/.ogg/.wav file.
  songUrl: "/music/about-you.mp3" as string,
  songTitle: "About You by The 1975",
};

export type Content = typeof content;
