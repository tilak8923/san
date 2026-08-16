/* ============================================================
   config.js  —  THIS IS THE ONLY FILE YOU NEED TO EDIT, TILAK 💛
   Every word on the site comes from here. Save, refresh, done.
   Tips: keep the quotes; every item ends with a comma; emojis are fine.
   ============================================================ */
const CONFIG = {
  // The date you two became friends (YYYY-MM-DD). Add "T18:30" if you know the time.
  friendshipStart: "2025-08-25",

  // Countdown lock: site stays locked until this moment (her timezone). Add ?preview=1 to the URL to bypass while testing.
  unlockAt: "2026-09-02T00:00:00+05:30",

  // Password gate — shown after unlock. Answers are checked case-insensitively; list a few spellings.
  gate: {
    question: "Before you go in… what's the one thing we both take way too seriously? 🍕",
    hint: "Hint: it's not exams.",
    answers: ["food","khana","eating","khaana"],
    wrong: ["Nope 😄 think again.","Close, but no. What do we always end up talking about?","Come on, Sanskriti. You know this."]
  },

  // "Open when…" envelopes — she can come back to these any time
  openWhen: [
    {when:"you're stressed about exams", emo:"📚", text:"You've done this before and you'll do it again. Take a breath, make a plan, and message me if you want someone to panic-study with. You've got this — you always have."},
    {when:"you need a laugh", emo:"😂", text:"Remember the canteen thing? Yeah. That. Also: I still can't believe you thought that assignment was due a week later. Go on, smile. That's better."},
    {when:"you doubt yourself", emo:"🌱", text:"Read this slowly: you are one of the most capable, thoughtful people I know. Doubt is loud but it's not right. I'd bet on you every single time."},
    {when:"you're bored", emo:"🎨", text:"Make something. Anything. You always turn 'bored' into 'look what I made'. And then send me a photo, because I want to see it."},
    {when:"you miss college days", emo:"☕", text:"Whenever that happens — years from now, wherever we are — this page will still be here, and so will I. Chai's on me."},
  ],

  // Words that type out on the hero screen after "Because you are…"
  typewriter: ["genuinely kind.", "impossibly creative.", "the best food partner.", "a great listener.", "my friend. 💛"],

  // Your WhatsApp number with country code, no + or spaces (e.g. 919876543210). Leave "" to hide the button.
  whatsapp: "",

  // Notes in the jar
  notes: [
    {emo:"🧠", text:"You have real conversations. Not small talk — actual thoughts, actual listening."},
    {emo:"🎨", text:"You make things with your hands. Paper, glue, an hour — and it looks store-bought."},
    {emo:"🎧", text:"You have an English song for every mood, and you always know exactly which one."},
    {emo:"🍰", text:"You don't just eat food. You appreciate it. Every outing is a better outing with you."},
    {emo:"🤝", text:"When you say you'll do something, it gets done. That's rarer than people admit."},
    {emo:"🌱", text:"You made this college year better. That's not a small thing."},
    {emo:"🪞", text:"You're mature without being boring, and serious without being heavy. It's a rare combination."},
    {emo:"✨", text:"You notice small things about people. It makes them feel seen."},
    {emo:"💛", text:"I'm genuinely lucky we became friends. Happy birthday, Sanskriti."},
  ],

  // Photos — put image files next to this index.html and set src, e.g. "photos/1.jpg". "" keeps a placeholder.
  photos: [
    {src:"", cap:"Where it all began", emo:"🎓"},
    {src:"", cap:"First canteen mission", emo:"🍕"},
    {src:"", cap:"Craft mode: ON", emo:"🎨"},
    {src:"", cap:"Headphones & sunsets", emo:"🎧"},
    {src:"", cap:"Serious talks, good chai", emo:"☕"},
    {src:"", cap:"Your favourite goes here", emo:"📷"},
  ],

  // The letter — each string is a paragraph
  letter: [
    "Happy birthday! I still remember how, right at the end of first semester, we went from barely-acquaintances to actual friends in what felt like a month. It's one of those things that just quietly happened — and I'm really glad it did.",
    "You're one of the few people I can have a properly serious conversation with, and somehow that never gets heavy or boring. You listen, you think before you speak, and you say what you actually mean. That's rarer than people admit.",
    "You also make things with your hands and turn random stuff into something pretty, you have a playlist for every mood, and you take food more seriously than most people take their exams — all of which, for the record, are excellent qualities.",
    "So here's to you: I hope this year gives you more of what you love — good music, better food, time to create things, and people who value you the way you deserve. And I hope our friendship keeps growing the way that counter up there does — steadily, and without stopping.",
    "Have the happiest birthday. You've earned it."
  ],
  sign: "— Tilak 💛",
  ps: "P.S. Yes, I built a whole website. No, I'm not being dramatic. Okay, maybe a little.",

  wishes: ["🎨 More crafting, fewer deadlines","🎧 A year of great music","🍜 Every meal a good one","🌸 Peace & good people","✨ Everything you're quietly wishing for"]
};

