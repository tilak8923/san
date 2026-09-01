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
    question: "Before you go in… humara fixed order kya hai, har baar? 🥤",
    hint: "Hint: A's Burger.",
    answers: ["cold coffee","coldcoffee","cold cofee","coffee","cold coffe"],
    wrong: ["Nope 😄 think again.","Close, but no. What do we always end up talking about?","Come on, Sanskriti. You know this."]
  },

  // "Open when…" envelopes — she can come back to these any time
  openWhen: [
    {when:"you're stressed about exams", emo:"📚", text:"Honestly, ye envelope tumhare liye hai hi nahi. Exams ki tension tum leti kahan ho, mujhse zyada chill rehti ho. But haan, 2nd sem me DA me thodi hui thi. Mujhe bhi hui thi, toh main kuch nahi bol sakta. Agar phir kabhi ho, bas itna yaad rakhna: tumne mujhe psychology ki ek ek cheez samjhayi hai. Jo insaan doosron ko itna clearly samjha sakta hai, uska ek paper kya bigaad lega. Kar logi. Hamesha ki hai."},
    {when:"you need a laugh", emo:"😂", text:"Mujhe ek bhi joke yaad nahi jo tumhe hasaaya ho. Kyunki tum meri normal baaton pe hasti ho, jokes pe nahi. Aur dark jokes tumhe samajh aate hain, mujhe nahi, matlab kuch cheezon me tum mujhse kaafi aage ho. Main bhola bhala hoon (kahi kahi shaitaan bhi), tum bhakti bhaav wali ho. Aur agar abhi bhi hasi nahi aayi, toh Shreya ka naam le lo. Meri behen, tumhari girlfriend, laughing Buddha ki dukaan. Ho gaya na."},
    {when:"you doubt yourself", emo:"🌱", text:"You have never doubted yourself in front of me. Not once. Aur main jaanta hoon ki ye poori sachchai nahi hai. You act strong, but small things hurt you, and you never say it. So read this on the day you finally doubt yourself: you are the person who cannot see anyone sad, even the ones you're angry with. You explained people to me when all I knew was code. That is not something you can learn. That is who you are. Doubt is loud, but it has never been right about you."},
    {when:"you're bored", emo:"🎨", text:"Bore ho? Toh wahi karo jo hum karte the. Kisi serious topic pe baat shuru karo, beech me meri commentary aane do, aur dekho wo kaise funny ho jaata hai. Ya Shreya ka topic uthao, wo kabhi purana nahi hota. Ya phir sabse mushkil kaam: decide karo ki khana kya khaana hai. Hostel me kya lena hai, room pe kya order karna hai, tumse kabhi decide nahi hua. End me kuch bhi kha liya. Toh aaj ek baar sach me decide kar lo. Aur mujhe batao kya chuna."},
    {when:"you miss college days", emo:"☕", text:"Yaad hai? Fest me sab dance kar rahe the aur hum bheed se door, kisi shaant jagah pe baithke baatein kar rahe the. Starting me sirf kaam, kaam aur kaam. Ab jaake kuch faltu baatein bhi kar lete hain, finally. A's Burger ki cold coffee, canteen, aur wo saari conversations jo raat tak chali. Whenever you miss it, years from now, wherever we are, this page will still be here. And so will I. Gol gappe meri taraf se."},
  ],

  // Words that type out on the hero screen after "Because you are…"
  typewriter: ["impossibly creative.", "the one who explained people to me.", "my cold coffee partner.", "strong, even when you don't say it.", "my friend. 💛"],

  // Your WhatsApp number with country code, no + or spaces (e.g. 919876543210). Leave "" to hide the button.
  whatsapp: "",

  // Notes in the jar
  notes: [
    {emo:"🍽️", text:"Canteen me tumhare hote hue mujhe kabhi sochna nahi pada ki kya order karna hai, kab aayega, kaun laayega. Sab ho jaata tha. Tab samajh nahi aaya tha, ab aata hai. Jisko tum apna maanti ho, uske liye ye sab automatic hai. Aur main us list me hoon."},
    {emo:"🌿", text:"Some people are fun to be around. You are peace to be around. Tumhare paas baithke kuch bolna zaroori nahi hota, aur wahi sabse achhi baat hai."},
    {emo:"🔒", text:"I had decided I wasn't going to let anyone close again. I never said it out loud. You changed that without ever bringing it up. I noticed."},
    {emo:"🤫", text:"You know my story. And you never once made me repeat it. That kind of trust doesn't come from everywhere."},
    {emo:"🪨", text:"Bahar se bahut sakht banti ho. But I know there's a lot going on inside that you never say. You would never tell someone they hurt you. I see it anyway."},
    {emo:"🌸", text:"Friendship Day pe tumne ek cardboard ka phool aur ek handwritten note diya tha. Dono abhi bhi mere paas hain. Log gift kharid lete hain, tumne baith ke banaya. Us din samajh aaya ki tumhare liye main sirf project partner nahi hoon."},
    {emo:"🧭", text:"IndiaAI Summit ho, koi random plan ho, ya bas explore karne ke chakkar me kahin nikal jaana ho, tumne kabhi mana nahi kiya. Mere altu faltu ideas me bhi tum saath thi. Ye chhoti baat nahi hai. Aksar log plan sunke hi peeche ho jaate hain, tum saath chal deti ho."},
    {emo:"🎨", text:"Tumhare haath me jo bhi aata hai, kuch ban jaata hai. Drawing, crafting, kuch bhi. You're impossibly creative and you don't even see it."},
    {emo:"💛", text:"You're strong in a way most people aren't. Some days I understand you completely. Some days I can't figure you out at all. Both are fine. I'm not going anywhere."},
  ],

  // Photos — put image files next to this index.html and set src, e.g. "photos/1.jpg". "" keeps a placeholder.
  photos: [
    {src:"photos/1.jpg", cap:"ydd h ye photo🙂 eiditng skills😎", emo:"🎓"},
    {src:"photos/9.jpg", cap:"Campus, dhoop, aur tum poster ki tarah khadi ho 🌿✨", emo:"🌿"},
    {src:"photos/3.jpg", cap:"Explore karne ke chakkar me", emo:"🧭"},
    {src:"photos/4.jpg", cap:"AI Summit. Mera faltu idea, tumhara saath.", emo:"🎪"},
    {src:"photos/5.jpg", cap:"Movies Time🥹", emo:"🎬"},
    {src:"photos/6.jpg", cap:"No caption😂", emo:"😂"},
    {src:"photos/7.jpg", cap:"Aapke cute cute baal.💁🏻‍♀️", emo:"🌿"},
    {src:"photos/10.jpeg", cap:"Shreya ne pout sikhaya ya tumne? 😂", emo:"😘"},
    {src:"photos/11.jpeg", cap:"Tum aur Shreya. Hearts filter zaroori tha 💕", emo:"💕"},
    {src:"photos/13.jpeg", cap:"Meri behen, tumhari girlfriend. Laughing Buddha ki dukaan 😎", emo:"😎"},
    {src:"photos/14.mp4", cap:"Camera on hai, tumhe pata nahi. Sabse asli wali tum 🎥💛", emo:"🎥"},
  ],

  // The letter — each string is a paragraph
  letter: [
    "Happyyyyy birthday Sanskriti🎂💗. Sach bolun toh humari kabhi baat hi nahi hoti Agr tum us project me aayi na hoti, kyunki kisi ne bola or meine mana🙂, mujhe laga theek hai, ek aur member shi. Phir kaam ki wjh se baat bhi shuru hui. Pata hi nahi chala kab wo itni acchi friendhship me bdl gyi, aur kab tum meri sabse zaroori logon me se ek ban gyi🫶🏻",
    "you know what Humari zyadatar baatein serious rahi hain jaise Psychology, idhr udhr ke drame🤭. Tumne mujhe kaafi cheezon ka matlab samjhaya h woh alg btt h beech beech me tumhe disturb krna or na smjhna kyuki Mujhe technical cheezein aati hain🥺 or thoda conversation ko funny way me rakhna, Ab jaake fir bhi hum faltu baatein bhi kar lete hain😂, wrna to all time seriousness rhti thi",
    "Tum kbhi kisi cheez ko mana nahi karti. chahe woh kahi ghumne ka ho, kuch khane ka ho, ya canteen decide krne ka ho😭, kuch bhi kaisa bhi plan krna ho you always ready for it",
    "life me kuch cheezein without planning hoti h ydd h jb IndiaAi Submit me gye the tum mere saath aayi. Fest me sab dance kar rahe the aur hum bheed se door baithke baatein kr rhe the. Tumhare saath koi plan bura nahi hota, kyunki plan kabhi point tha hi nahi.",
    "There is something I have never said to you properly, so I am writing it here. Before you, I had decided I was done letting people close. You know my past, and you never made me tell it twice. You never brought it up. You just stayed. And somewhere in that staying, I started believing in people again. I don't think you know you did that, but You did.❤️‍🩹",
    "I also know you act tougher than you are. Small things hurt you and you keep them to yourself. You would never tell someone they hurt you. But you also cannot see anyone you care about sad, even when you are angry with them. That is the rarest thing about you, and it is the thing I would never want you to change. be my friend forever. I will always be here for you",
    "So here is my wish for you this year. Wahi sab jo tum chahti ho, wo toh milega hi. But more than that, I hope you get one person who takes care of you the way you take care of everyone else. And until then, and after that too, you have me. Aur gol gappe meri taraf se, jab bhi bolo.",
    ],
  sign: "— Tilak 💛",
  ps: "Yes, I built a whole website 🙂 No, I'm not being dramatic. Okay, maybe a little 😅 But you deserve it 💛",

  wishes: ["🎨 Aur crafting, kam deadlines","🥤 Cold coffee jab bhi chahiye","🍽️ Ek baar khana time pe decide ho jaaye","🌸 Log jo tumhe waise hi samjhein jaise tum unhe","💛 Someone who takes care of you the way you take care of everyone"]
};

