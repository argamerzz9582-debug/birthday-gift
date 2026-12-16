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
  title: string;
  description: string;
};

export const content = {
  // --- Identity ---
  partnerName: "Jani Sayang",
  senderName: "Ihzra",
  birthdayDate: "22 December",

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
  loveLetterRecipient: "My Fiancé",
  loveLetterParagraphs: [
    "Sometimes I just pause and think about how much my life has changed since you became a part of my story. It’s been a little while since our engagement, yet every time I think about you or see your pictures, I feel the same peace and excitement I felt on day one.",
    "You aren't just my fiancé—you are my best friend, my biggest strength, and my home. Thank you for the way the thought of you turns an ordinary day into something truly special. No matter how busy or exhausting my day gets, getting even a single text or update from you makes everything feel right again.",
    "I am counting down the days until we are officially together and start our forever. I promise to always stand by your side, support every dream and happiness of yours, and love you a little more with every passing day.",
    "Thank you for choosing me, and thank you for being you.",
  ] as string[],
  loveLetterSignature: "With Love, Yours, Jannat",

  // --- Wishes & prayers ---
  wishesSubtitle: "For You",
  wishesIntro: "A few things I keep praying and hoping for you:",
  wishes: [
    "♥ May you always stay healthy, safe, and genuinely happy.",
    "♥ May every silent prayer in your heart and every dream you hold come true, one by one.",
    "♥ May your life always be filled with peace, barakah, and people who truly cherish you.",
    "♥ May this new year bring us closer to our forever—and make March 25, 2027 the happiest beginning of our lives.",
    "♥ May we spend a lifetime finding endless reasons to smile together, side by side.",
  ] as string[],

  // --- Photos ---
  heroPhoto: {
    src: "/photos/hero.jpg",
    alt: "A man in a black suit standing on a city street at night",
    caption: "",
  } as Photo,
  closingHeading: "Happy Birthday, My Hubby.",
  closingThanks: "Thank you for being written into my life.",
  closingCredit: "Made with love by Jannat",
  closingPhoto: {
    src: "/photos/closing-portrait.jpg",
    alt: "A man wearing sunglasses stands outdoors in a light patterned sweatshirt and blue jeans.",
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
    {
      src: "/photos/5.jpeg",
      alt: "A black-and-white selfie with a flower sticker",
      caption: "A little smile in black and white",
    },
    {
      src: "/photos/3.jpeg",
      alt: "A woman holding a colorful bouquet in a room decorated with pink balloons",
      caption: "Flowers and a little pink celebration",
    },
    {
      src: "/photos/4.jpeg",
      alt: "A woman holding a colorful bouquet in a warmly decorated room",
      caption: "One more bouquet moment",
    },
    {
      src: "/photos/2.jpeg",
      alt: "Two people looking toward a phone camera in a pair of printed mirror photos",
      caption: "A little memory captured in the mirror",
    },
  ] as Photo[],

  // --- Relationship timeline ---
  timelineSubtitle: "Counting down to forever",
  timelineTitle: "Until We Become One",
  weddingDateISO: "2027-03-25" as string,
  timelineCountdownMessage: "days until we finally meet & say “I Do”",
  timelineNextChapter: {
    label: "Next Chapter",
    title: "March 25, 2027 is where our forever truly begins.",
    description: "Every silent day passing is one day closer to seeing you for the first time.",
  },
  timeline: [
    {
      date: "27 November 2026",
      title: "The day we were promised to each other",
      description: "Our story officially began, even before our paths crossed in person.",
    },
    {
      date: "In the quiet wait",
      title: "Falling for you without a single word",
      description: "No meetings, no conversations—just knowing you are mine was enough.",
    },
    {
      date: "Today",
      title: "Counting every sunrise until our day",
      description: "Holding onto patience and prayers while the distance slowly fades.",
    },
    {
      date: "March 25, 2027",
      title: "The first time I see you—as my husband",
      description: "The moment our silent wait turns into a lifetime together.",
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

  // --- About the distance ---
  distanceParagraphs: [
    "Waiting for you from afar isn't easy, my love. We haven't met yet, we haven't had endless late-night calls or daily texts—just quiet days passing by while we stay worlds apart. Some days, the silence and the kilometers between us feel heavier than usual.",
    "Yet this distance hasn't weakened what I feel for you; it has only made my prayers and patience stronger. Even without words or meetings, knowing that you are written into my destiny gives me a kind of peace nothing else ever could.",
    "This quiet wait is only temporary though. March 25, 2027 isn't just a date on a countdown—it's the day our distance finally ends, the day I see you for the very first time, and the start of our forever.",
  ] as string[],
  distanceNote: "📍 March 25, 2027 · Until We Finally Meet.",

  // --- When we finally meet ---
  reunionIntro: "A little list of everything I want to do when our forever begins on March 25, 2027.",
  reunionBucketList: [
    "Just pause and look at you for a second—seeing you in front of me for the very first time.",
    "Hold your hand and finally feel the quiet peace I've been waiting all these months for.",
    "Sit together somewhere quiet, talk for hours, and make up for every silent day we waited.",
    "Capture our very first memories together—without any distance left between us.",
    "Start our new life side by side, knowing we never have to say goodbye again.",
  ] as string[],

  // --- Surprise interactions ---
  surpriseIntro: "A few small buttons, a few quiet pieces of my heart I want to leave with you.",
  surpriseButtons: [
    "♡ A silent prayer for you",
    "✨ One more thing",
    "💌 For the days you miss me",
  ] as string[],
  surpriseMessages: [
    "May Allah always protect your smile, keep your heart at peace, and bless every single step you take—until the day I can finally stand beside you and protect it myself.",
    "We haven't met yet, and we haven't had endless conversations—yet somehow, you are already my favorite part of every single day. Counting down to March 25, 2027.",
    "Whenever the wait feels long or quiet, just remember: out there, someone is praying for you, thinking of you, and waiting patiently for the day our forever begins.",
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
