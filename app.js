/* ============================================================
   A Letter for Paviya — Interactive Keepsake Application
   By Rithu (Rithik) · Bloom Tabletop Edition
   ============================================================ */

(() => {
  "use strict";

  const SPECIAL_DATE = new Date(2026, 7, 30); // August 30, 2026 (local midnight)

  const CHAPTERS = [
    { id: "letter", title: "The letter", short: "The letter", tilt: "-4deg" },
    { id: "reasons", title: "What I love", short: "What I love", tilt: "3deg" },
    { id: "story", title: "Our story", short: "Our story", tilt: "-2deg" },
    { id: "photos", title: "Our photos", short: "Our photos", tilt: "4deg" },
    { id: "date", title: "Our date", short: "Our date", tilt: "-3deg" },
    { id: "places", title: "Our places", short: "Our places", tilt: "2deg" },
    { id: "dreams", title: "Our dreams", short: "Our dreams", tilt: "-3deg" },
    { id: "song", title: "Our song", short: "Our song", tilt: "3deg" }
  ];

  const REASONS = [
    "You turned out to be one of the purest, kindest, and most beautiful souls I’ve ever known — literally, an angel in human form.",
    "You don’t just say you love someone. You show it through your actions, your effort, your attention, and your care.",
    "You make me feel like I have another mother in my life — someone who understands, comforts, supports, and takes care of me without making me ask.",
    "Even when we fight or disagree, you never let your ego become bigger than your love. Love isn’t about winning arguments; it’s about not wanting to lose each other.",
    "You brought back the playful, innocent, happy version of me that I thought I had lost. You unlocked my inner child.",
    "You cared for me like a little child, protected me in your own way, and made sure I was okay.",
    "Wherever you go, you bring happiness, energy, laughter, and warmth. Even an ordinary place feels different when you’re around.",
    "When you say “Unakku naan irukken. Onnum illa ma, bayapadadha,” something inside me instantly feels lighter.",
    "Your cute smile, your beautiful eyes, the way you look at me, and even your adorable anger and childish moments — everything about you is magnetic.",
    "Even when I had very little to offer, you saw something valuable in me and believed in my potential when I couldn’t see it myself.",
    "You didn’t just give me hope in love. You gave me hope in life — a future worth working towards.",
    "You make time for the people you love. Even on your busiest days, you put everything aside to be there for the ones who matter."
  ];

  const DREAMS = [
    "A peaceful life together",
    "We grow together",
    "I wanna be your man, you wanna be my woman",
    "I’m your most caring and loving best friend, boyfriend, hubby"
  ];

  const STORY_SPREADS = [
    {
      roman: "I",
      botanical: "",
      image: "assets/bloom/flowers/swans.png?v=12",
      imageAlt: "Two white swans facing each other, their necks forming a heart",
      palette: ["#df9ba8", "#b95c6f", "#f2ccd3"],
      eyebrow: "OUR STORY",
      paragraphs: [
        "Some stories don’t begin perfectly. Some people don’t meet at the right time. And some love stories have to fight a little harder to find their happy ending. Ours is one of those stories."
      ]
    },
    {
      roman: "II",
      botanical: "Prunus serrulata",
      image: "assets/bloom/story/story-02.png?v=13",
      imageAlt: "Watercolor pink cherry blossom branch",
      palette: ["#f6eee0", "#e2d4b8", "#c8b28e"],
      eyebrow: "FIRST IMPRESSIONS",
      paragraphs: [
        "When I first met you, I never imagined that the girl I thought was strict and full of attitude would become one of the most important people in my life.",
        "As I got to know you, I discovered a heart completely different from what I had imagined — pure, gentle, warm, and deeply loyal."
      ]
    },
    {
      roman: "III",
      botanical: "Papaver rhoeas",
      image: "assets/bloom/story/story-03.png?v=13",
      imageAlt: "Watercolor crimson red poppies",
      palette: ["#c96d81", "#8e2433", "#e8b4be"],
      eyebrow: "NO EGO, ONLY LOVE",
      paragraphs: [
        "Even when we fight or disagree, you never let your ego become bigger than your love. You might be angry with me one moment, but the next moment, you’re the one who comes running back."
      ],
      quote: "Love isn’t about winning arguments. It’s about not wanting to lose each other."
    },
    {
      roman: "IV",
      botanical: "Lathyrus odoratus",
      image: "assets/bloom/story/story-04.png?v=13",
      imageAlt: "Watercolor violet and lavender sweet pea flowers",
      palette: ["#e3a7b0", "#aa4f5f", "#f6dadd"],
      eyebrow: "BEFORE YOU",
      paragraphs: [
        "Before you came into my life, I wasn’t really the person I am today. After a six-year relationship ended, I spent years carrying the pain of that heartbreak. I had lost trust, confidence in love, and the ability to feel genuinely comfortable again."
      ]
    },
    {
      roman: "V",
      botanical: "Rosa centifolia",
      image: "assets/bloom/story/story-05.png?v=13",
      imageAlt: "Watercolor blush garden roses with lilac sprigs",
      palette: ["#e5b6be", "#b87985", "#f8e8eb"],
      eyebrow: "OUR STORY",
      paragraphs: [
        "It started with simple conversations and little text messages. Slowly, I started opening up, sharing more of myself, and looking forward to talking to you.",
        "You brought a kind of peace into my life that I didn’t even realise I was missing. You held me with so much care, almost like you were keeping something precious in the palms of your hands.",
        "You unlocked my inner child. With you, I could be silly, childish, laugh without overthinking, and simply be myself."
      ]
    },
    {
      roman: "VI",
      botanical: "Lavandula",
      image: "assets/bloom/story/story-06.png?v=13",
      imageAlt: "Watercolor lavender stems",
      palette: ["#b39cc2", "#755a8a", "#ded2e6"],
      eyebrow: "YOUR WORDS",
      paragraphs: [
        "You became my happiness, my comfort, and in so many ways, my healer. And there’s one thing you always say that will stay special to me forever:"
      ],
      quote: "“Unakku naan irukken. Onnum illa ma, bayapadadha.”"
    },
    {
      roman: "VII",
      botanical: "Helianthus annuus",
      image: "assets/bloom/story/story-07.png?v=13",
      imageAlt: "Painted golden sunflower with cream buds",
      palette: ["#efd2d6", "#bf818d", "#fbf0f1"],
      eyebrow: "HOPE IN LIFE",
      paragraphs: [
        "Every time you say those words, something inside me feels lighter. You didn’t just give me hope in love — you gave me hope in life.",
        "Even when I had very little to offer, you saw something valuable in me. You saw my potential when I couldn’t fully see it myself."
      ],
      quote: "You didn’t just become a part of my life. You changed the way I look at life itself."
    },
    {
      roman: "VIII",
      botanical: "Magnolia",
      image: "assets/bloom/story/story-08.png?v=13",
      imageAlt: "Delicate ink and blush watercolor blossom sketch",
      palette: ["#f3ebdd", "#d6c8ad", "#8c9c77"],
      eyebrow: "THROUGH THE STORM",
      paragraphs: [
        "Our story isn’t always easy. There are circumstances beyond us — family expectations, societal boundaries, and situations that make being together harder than it should be. I don’t think the problem is between us. It’s everything around us.",
        "Maybe our story is taking longer than we expected. Maybe life is testing our patience. Maybe our beautiful chapter is still waiting to begin."
      ]
    },
    {
      roman: "IX",
      botanical: "Rosa damascena",
      image: "assets/bloom/story/story-09.png?v=13",
      imageAlt: "Vintage illustrated blush roses and white blossoms",
      palette: ["#df96a6", "#9f364c", "#f5d0d8"],
      eyebrow: "A PROMISE",
      paragraphs: [
        "No matter what happens, you will always be my Bharya. I don’t want us to be two people who love each other only when everything is going right. I want us to stand beside each other even when everything goes wrong."
      ],
      quote: "Your problems are not yours alone. My struggles are not mine alone. We face them together."
    },
    {
      roman: "X",
      botanical: "Paeonia",
      image: "assets/bloom/story/story-10.png?v=13",
      imageAlt: "Watercolor pink and plum peony cluster",
      palette: ["#b83a4f", "#731727", "#e8a5b1"],
      eyebrow: "FOREVER",
      paragraphs: [
        "Maybe you know me as Rithik. Maybe to you, I’m just your Rithu or your Badav. But whatever name you call me, one thing will never change.",
        "As always said, I will be there for you whatever the cost. I’ll always be by your side, Pavi. I love you always, till my last breath."
      ],
      quote: "Forever your Rithu."
    },
    {
      roman: "XI",
      botanical: "",
      image: "assets/bloom/story/story-11.jpg?v=20",
      imageAlt: "Watercolor illustration of Nick and Judy framed in phones",
      palette: ["#d89aa5", "#8e2433", "#f6e6dc"],
      eyebrow: "ALWAYS",
      paragraphs: [
        "“You didn't just become a part of my life. You changed the way I look at life itself.”"
      ],
      quote: "ஏனென்றால் நீ சொன்னபடி, அவள் உனக்கு காதல் மட்டும் கொடுக்கவில்லை. மீண்டும் வாழ்க்கையை நம்புவதற்கான ஒரு காரணத்தையும் கொடுத்திருக்கிறாள். ❤️"
    }
  ];

  // All 17 photos curated with exact orientation & framing
  const PHOTOS = [
    { src: "assets/photos/photo-01.jpg", orient: "portrait", pos: "center 30%", tilt: "-3.2deg", y: "0px", caption: "Late night calls", bud: true },
    { src: "assets/photos/photo-02.jpg", orient: "portrait", pos: "center 34%", tilt: "2.4deg", y: "14px", caption: "Peaceful smiles" },
    { src: "assets/photos/photo-05.jpg", orient: "landscape", pos: "center 28%", tilt: "-2deg", y: "-4px", caption: "My favourite duo", bud: true },
    { src: "assets/photos/photo-06-clean.jpg", orient: "landscape", pos: "center 32%", tilt: "1.8deg", y: "10px", caption: "He only sees the woman he adores" },
    { src: "assets/photos/photo-08.jpg", orient: "landscape", pos: "center 26%", tilt: "-2.8deg", y: "2px", caption: "With you", bud: true },
    { src: "assets/photos/photo-09.jpg", orient: "landscape", pos: "center 40%", tilt: "2.6deg", y: "12px", caption: "Life’s good" },
    { src: "assets/photos/photo-11.jpg", orient: "landscape", pos: "center 22%", tilt: "-2.2deg", y: "-2px", caption: "Golden moments", bud: true },
    { src: "assets/photos/photo-14.jpg", orient: "landscape", pos: "center 22%", tilt: "1.6deg", y: "10px", caption: "My peace" },
    { src: "assets/photos/photo-15.jpg", orient: "portrait", pos: "center 24%", tilt: "-3deg", y: "0px", caption: "My Bharya", bud: true },
    { src: "assets/photos/photo-16.jpg", orient: "portrait", pos: "center center", tilt: "2.5deg", y: "14px", caption: "Nick & Judy" },
    // Remaining 7 memories so every single photo is cherished
    { src: "assets/photos/photo-03.jpg", orient: "portrait", pos: "center 35%", tilt: "-2.4deg", y: "6px", caption: "Those eyes" },
    { src: "assets/photos/photo-04.jpg", orient: "portrait", pos: "center 26%", tilt: "2.2deg", y: "-4px", caption: "Safe on my shoulder", bud: true },
    { src: "assets/photos/photo-07.jpg", orient: "portrait", pos: "center 30%", tilt: "-1.8deg", y: "10px", caption: "1:17 AM smile" },
    { src: "assets/photos/photo-10.jpg", orient: "landscape", pos: "center 40%", tilt: "3deg", y: "0px", caption: "Close to you" },
    { src: "assets/photos/photo-12.jpg", orient: "landscape", pos: "center 45%", tilt: "-2.6deg", y: "8px", caption: "Always beside you", bud: true },
    { src: "assets/photos/photo-13.jpg", orient: "portrait", pos: "center 35%", tilt: "1.9deg", y: "-2px", caption: "That cute smile" },
    { src: "assets/photos/photo-17.jpg", orient: "portrait", pos: "center 32%", tilt: "-2.1deg", y: "10px", caption: "Adorable moods" }
  ];

  // Letter structured content (cleanly proofread from Happy New Year, Paviya.md)
  const LETTER_BLOCKS = [
    { type: "lead", text: "Happy New Year, Paviya. As another year begins, I just want you to know how grateful I am that you’re part of my life. I hope this year brings you the happiness, peace, love, and beautiful moments you deserve. Whatever this year holds, I hope we keep choosing kindness, understanding, and each other." },
    { type: "p", text: "Here’s to more laughter, more memories, more little moments, and a future we can look forward to together." },

    { type: "h3", text: "About Paviya" },
    { type: "kicker", text: "My Bharya. My Peace. My Favourite Person." },
    { type: "p", text: "When I first met you, I honestly thought you were a very strict girl — someone with a lot of attitude, someone difficult to approach. But as time passed, I discovered a completely different side of you." },
    { type: "p", text: "You turned out to be one of the purest, kindest, and most beautiful souls I’ve ever known. Literally, an angel in human form." },
    { type: "quote", text: "An angel in human form." },
    { type: "p", text: "You cared for me like a little child, protected me in your own way, and made sure I was okay. Sometimes, you make me feel like I have another mother in my life — someone who understands, comforts, supports, and takes care of me without making me ask for it." },
    { type: "p", text: "You are the kind of person who makes time for the people you love. Even when you’re busy, if someone important to you needs help, you’ll put things aside and be there for them. You don’t just say you love someone. You show it through your actions, effort, attention, and care." },
    { type: "photo", index: 6, caption: "My peace", tilt: "-2deg" },
    { type: "p", text: "Wherever you go, you bring happiness, energy, laughter, and warmth. Even an ordinary place feels different when you’re around. You have this beautiful ability to turn difficult situations into something positive." },
    { type: "quote", text: "You show it through your actions." },
    { type: "p", text: "You’re incredibly talented, Pavi — probably much more than you realise. Sometimes I wish you could see yourself through my eyes, because you’d understand just how amazing you really are." },
    { type: "p", text: "Your cute smile, your beautiful eyes, the way you look at me, and even your little expressions — there’s something so magnetic about you. And your anger and childish moments? They’re adorable in their own way. You’re beautiful when you’re calm and impossible not to smile at when you’re being playful." },
    { type: "p", text: "Some of my happiest moments are simply the moments I’ve spent with you. I love our conversations, our laughter, our silly moments, and the peace I feel when I’m around you." },

    { type: "h3", text: "Our Story" },
    { type: "p", text: "Some stories don’t begin perfectly. Some people don’t meet at the right time. And some love stories have to fight a little harder to find their happy ending. Ours is one of those stories." },
    { type: "p", text: "When I first met you, I never imagined that the girl I thought was strict and full of attitude would become one of the most important people in my life. As I got to know you, I discovered a heart completely different from what I had imagined." },
    { type: "p", text: "Even when we fight or disagree, you never let your ego become bigger than your love. You might be angry with me one moment, but the next moment, you’re the one who comes running back. You make me believe that love isn’t about winning arguments. It’s about not wanting to lose each other." },
    { type: "quote", text: "It’s about not wanting to lose each other." },
    { type: "p", text: "Our story isn’t always easy. There are circumstances beyond us — family expectations, societal boundaries, and situations that sometimes make being together harder than it should be. I don’t think the problem is between us. I believe it’s everything around us that makes this journey difficult." },
    { type: "p", text: "Even if we’re not together in the way we wish we could be right now, my heart still believes there’s something special about the connection we share. I believe you’re meant for me, and somewhere deep inside, I believe I’m meant for you too." },
    { type: "p", text: "Maybe our story is taking longer than we expected. Maybe life is testing our patience. Maybe our beautiful chapter is still waiting to begin." },

    { type: "h3", text: "What You Changed in Me, Pavi" },
    { type: "p", text: "Before you came into my life, I wasn’t really the person I am today. After a six-year relationship ended, I spent years carrying the pain of that heartbreak. I had lost trust, confidence in love, and the ability to believe I could feel genuinely comfortable with someone again." },
    { type: "p", text: "When we first started talking, I wasn’t looking for anything extraordinary. I remember thinking that whenever I felt lonely, I could just come and talk to you. It started with simple conversations and little text messages. But slowly, I became more comfortable with you. I started opening up, sharing more of myself, and looking forward to talking to you." },
    { type: "p", text: "You brought a kind of peace into my life that I didn’t even realise I was missing. You never made me feel difficult to love. You held me with so much care, almost like you were keeping something precious in the palms of your hands." },
    { type: "p", text: "You unlocked my inner child. You brought back the playful, innocent, happy version of me that I thought I had lost. With you, I could be silly, childish, laugh without overthinking, and simply be myself." },
    { type: "photo", index: 2, caption: "My favourite duo", tilt: "1.8deg" },
    { type: "p", text: "You became my happiness, my comfort, and in so many ways, my healer. And there’s one thing you always say that will probably remain special to me forever: “Unakku naan irukken. Onnum illa ma, bayapadadha.”" },
    { type: "quote", text: "“Unakku naan irukken. Onnum illa ma, bayapadadha.”" },
    { type: "p", text: "Those words might sound simple to someone else, but you have no idea how much they mean to me. Every time you say them, something inside me feels lighter. You made me feel that I don’t have to face everything alone." },
    { type: "p", text: "You didn’t just give me hope in love. You gave me hope in life. You made me believe that no matter how difficult my present circumstances are, there’s still a future worth working towards." },
    { type: "quote", text: "You gave me hope in life." },
    { type: "p", text: "Even when I had very little to offer, you saw something valuable in me. You saw my potential when I couldn’t fully see it myself. If I’m becoming a better person today, if I’m finding happiness and looking forward to life again, a huge part of that is because of you — your efforts, your love, your patience, and your care." },
    { type: "p", text: "You didn’t just become a part of my life. You changed the way I look at life itself." },

    { type: "h3", text: "A Promise Between Us" },
    { type: "p", text: "No matter what happens, no matter how difficult life gets, and no matter what circumstances we have to face, you will always be my Bharya." },
    { type: "p", text: "You’re not just someone I love. You’re the love of my life — the person I want beside me through beautiful moments and difficult ones. I believe in us, in the bond we share, and in our ability to face difficult situations together." },
    { type: "p", text: "We won’t give up on each other. I don’t expect life to be perfect. There may be days when you struggle, days when I struggle, and moments when everything feels overwhelming. But I want us to remember that we have each other." },
    { type: "p", text: "If someday you face a difficult situation, I want to be the person who puts everything aside and runs to you. And if life becomes difficult for me, I hope you’ll know you can do the same. Whatever happens, I want us to be each other’s safe place." },
    { type: "p", text: "I don’t want us to be two people who love each other only when everything is going right. I want us to be two people who stand beside each other even when everything goes wrong." },
    { type: "quote", text: "Your problems are not yours alone. My struggles are not mine alone. We face them together." },

    { type: "h3", text: "One Last Thing, Pavi..." },
    { type: "p", text: "Maybe you know me as Rithik. Maybe to you, I’m just your Rithu or your Badav. But whatever name you call me, there’s one thing that will never change." },
    { type: "p", text: "I’ll always be the person who is grateful that he got to know you, love you, and experience this beautiful connection with you." },
    { type: "p", text: "As always said, I will be there for you whatever the cost. I’ll always be by your side, Pavi." },
    { type: "p", text: "I love you always, till my last breath." }
  ];

  // ---------- Application State ----------
  const STORAGE_KEY = "paviya_keepsake_state_v1";
  const saved = (() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"); } catch { return {}; }
  })();

  const state = {
    scene: "cover",
    visited: new Set(Array.isArray(saved.visited) ? saved.visited : []),
    reasonIndex: 0,
    storyIndex: 0,
    dreamsRevealed: 0,
    lightboxIndex: 0,
    vinylSpinning: false,
    candleLight: Boolean(saved.candleLight),
    petalsOn: saved.petalsOn !== false,
    soundOn: false,
    miniHidden: false,
    liveMapLoaded: false
  };

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        visited: Array.from(state.visited),
        candleLight: state.candleLight,
        petalsOn: state.petalsOn
      }));
    } catch {}
  }

  // ---------- DOM Shortcuts ----------
  const $ = (sel, root = document) => root.querySelector(sel);
  const app = $("#app");
  const liveAnnounce = $("#live-announce");

  function announce(msg) {
    liveAnnounce.textContent = "";
    requestAnimationFrame(() => { liveAnnounce.textContent = msg; });
  }

  // ---------- SVG Art Builders (Rich Botanical Craft) ----------
  function roseSVG(cx, cy, r, outer, inner, hi) {
    return `
      <g transform="translate(${cx},${cy})">
        <circle r="${r}" fill="${outer}" />
        <path d="M ${-r*0.75} ${-r*0.1} C ${-r*0.6} ${-r*0.95}, ${r*0.6} ${-r*0.95}, ${r*0.75} ${-r*0.1} C ${r*0.8} ${r*0.72}, ${-r*0.8} ${r*0.72}, ${-r*0.75} ${-r*0.1} Z" fill="${hi}" opacity="0.55" />
        <path d="M ${-r*0.58} ${r*0.1} C ${-r*0.65} ${-r*0.55}, ${r*0.42} ${-r*0.7}, ${r*0.52} ${-r*0.05} C ${r*0.58} ${r*0.52}, ${-r*0.45} ${r*0.6}, ${-r*0.58} ${r*0.1} Z" fill="${inner}" />
        <path d="M ${-r*0.36} ${-r*0.06} C ${-r*0.2} ${-r*0.42}, ${r*0.36} ${-r*0.36}, ${r*0.32} ${r*0.08} C ${r*0.26} ${r*0.42}, ${-r*0.28} ${r*0.34}, ${-r*0.24} ${0} C ${-r*0.2} ${-r*0.18}, ${r*0.12} ${-r*0.2}, ${r*0.12} ${r*0.02}" fill="none" stroke="${hi}" stroke-width="${Math.max(1.2, r * 0.085)}" stroke-linecap="round" opacity="0.88" />
        <circle r="${r*0.14}" fill="${outer}" />
      </g>`;
  }

  function leafSVG(x, y, rot, scale = 1, fill = "#4f6a46") {
    return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${scale})">
      <path d="M0 0 C12 -18, 34 -16, 44 0 C32 16, 12 18, 0 0 Z" fill="${fill}" />
      <path d="M2 0 Q20 -2 40 0" fill="none" stroke="#859d76" stroke-width="1" opacity="0.6" />
    </g>`;
  }

  function buildRoseSprigSVG() {
    return `<svg viewBox="0 0 180 110" xmlns="http://www.w3.org/2000/svg">
      ${leafSVG(76, 56, 152, 0.9, "#48623f")}
      ${leafSVG(84, 62, 120, 0.72, "#5c7651")}
      ${leafSVG(104, 48, -28, 0.85, "#4f6b46")}
      ${leafSVG(112, 62, 22, 0.72, "#6a825c")}
      ${roseSVG(132, 34, 15, "#e7bcc4", "#d692a1", "#fbe6ea")}
      ${roseSVG(96, 52, 22, "#7f1422", "#590b16", "#bd4a5b")}
      ${roseSVG(62, 66, 10, "#9c2233", "#6d121f", "#d66978")}
      <circle cx="118" cy="64" r="4" fill="#f7f0e2" />
      <circle cx="126" cy="58" r="3" fill="#f7f0e2" />
      <circle cx="76" cy="40" r="3.2" fill="#f7f0e2" />
      <circle cx="82" cy="74" r="2.8" fill="#f7f0e2" />
    </svg>`;
  }

  function buildBouquetSVG(withBow = false) {
    return `<svg viewBox="0 0 260 300" xmlns="http://www.w3.org/2000/svg">
      <!-- Stems -->
      <g stroke="#4c643f" stroke-width="4.2" stroke-linecap="round" fill="none">
        <path d="M126 142 Q124 215 110 282" />
        <path d="M132 142 Q132 215 124 286" />
        <path d="M114 148 Q126 210 138 282" />
        <path d="M148 144 Q138 210 150 280" />
        <path d="M104 140 Q124 205 156 276" />
      </g>
      <!-- Foliage -->
      ${leafSVG(100, 146, 198, 1.05, "#3f5838")}
      ${leafSVG(162, 148, -14, 1.0, "#47633f")}
      ${leafSVG(126, 128, -125, 1.05, "#55714b")}
      ${leafSVG(142, 130, -56, 1.05, "#4d6844")}
      ${leafSVG(98, 174, 140, 0.85, "#4c6643")}
      ${leafSVG(160, 170, 38, 0.85, "#5b7650")}
      <!-- Roses -->
      ${roseSVG(104, 86, 30, "#ebbbc5", "#d98ea0", "#fbe9ec")}
      ${roseSVG(156, 94, 30, "#e9b6c0", "#cf7f92", "#fbe8eb")}
      ${roseSVG(132, 74, 26, "#f4cfd6", "#e0a0ae", "#fff2f4")}
      ${roseSVG(90, 128, 32, "#7f1422", "#550914", "#ba4657")}
      ${roseSVG(146, 132, 31, "#901c2d", "#5e0e1b", "#c85263")}
      ${roseSVG(126, 118, 22, "#a92c3e", "#701421", "#dc7282")}
      ${withBow ? `
        <g transform="translate(130,206)">
          <path d="M-12 0 C-38 -20, -48 8, -14 10 Z" fill="#dfd0bc" stroke="#baa285" stroke-width="1" />
          <path d="M12 0 C38 -20, 48 8, 14 10 Z" fill="#dfd0bc" stroke="#baa285" stroke-width="1" />
          <path d="M-6 8 Q-20 44 -34 76 L-18 68 L-8 8 Z" fill="#cbb79d" />
          <path d="M6 8 Q20 44 34 76 L18 68 L8 8 Z" fill="#d9c8b1" />
          <rect x="-13" y="-7" width="26" height="17" rx="6" fill="#ebe0cf" stroke="#b9a082" stroke-width="1" />
        </g>` : `
        <g stroke="#a88c5e" stroke-width="2.4" fill="none" stroke-linecap="round">
          <path d="M108 198 Q130 206 154 196" />
          <path d="M109 205 Q130 213 153 203" />
          <path d="M111 212 Q130 219 151 210" />
          <path d="M112 219 Q130 226 150 217" />
        </g>`}
    </svg>`;
  }

  function buildRoseWreathSVG() {
    const cx = 112, cy = 112, R = 84;
    const angles = [14, 42, 70, 90, 112, 140, 168, 198, 224, -46, -20];
    let leaves = "", buds = "";
    for (let a = -52; a <= 232; a += 18) {
      const rad = (a * Math.PI) / 180;
      const x = cx + Math.cos(rad) * R;
      const y = cy + Math.sin(rad) * R;
      leaves += leafSVG(x, y, a + 62, 0.56, a % 36 === 0 ? "#4f6d49" : "#6c8762");
      leaves += leafSVG(x, y, a + 118, 0.44, "#799470");
    }
    angles.forEach((a, i) => {
      const rad = (a * Math.PI) / 180;
      const x = cx + Math.cos(rad) * R;
      const y = cy + Math.sin(rad) * R;
      const isBottomCenter = a === 90;
      const size = isBottomCenter ? 19 : (a === 70 || a === 112 ? 15 : (i % 2 === 0 ? 12 : 8.5));
      if (size > 10) {
        buds += roseSVG(x, y, size, "#e9b5c0", "#cf7f92", "#fff0f3");
      } else {
        buds += roseSVG(x, y, size, "#9f2a3c", "#6c1422", "#d97585");
      }
    });
    return `<svg viewBox="0 0 224 224" xmlns="http://www.w3.org/2000/svg">${leaves}${buds}</svg>`;
  }

  function buildTinyBudSVG() {
    return `<svg viewBox="0 0 36 36" xmlns="http://www.w3.org/2000/svg">
      ${leafSVG(18, 20, -40, 0.42, "#4f6b46")}
      ${leafSVG(18, 20, 155, 0.4, "#5c7a52")}
      ${roseSVG(18, 17, 10, "#ebb2be", "#cf778a", "#fff1f4")}
    </svg>`;
  }

  function buildDandelionSVG() {
    const cx = 170, cy = 152;
    let rays = "";
    const count = 26;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      const len = i % 2 === 0 ? 104 : 76;
      const ex = cx + Math.cos(a) * len;
      const ey = cy + Math.sin(a) * len;
      const tx = 140 + (i % 5) * 45 + Math.random() * 80;
      const ty = -100 + (i % 4) * 35;
      const rot = (i % 2 === 0 ? 1 : -1) * (40 + (i % 5) * 28);
      let plumes = "";
      for (let p = -5; p <= 5; p++) {
        const pa = a + p * 0.13;
        const px = ex + Math.cos(pa) * 22;
        const py = ey + Math.sin(pa) * 22;
        plumes += `<line x1="${ex.toFixed(1)}" y1="${ey.toFixed(1)}" x2="${px.toFixed(1)}" y2="${py.toFixed(1)}" stroke="#4e453b" stroke-width="0.8" opacity="0.82" />`;
      }
      rays += `<g class="d-seed" data-seed="${i}" style="--tx:${tx}px;--ty:${ty}px;--rot:${rot}deg">
        <line x1="${cx}" y1="${cy}" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}" stroke="#5c5146" stroke-width="1.05" opacity="0.82" />
        ${plumes}
      </g>`;
    }
    return `<svg viewBox="0 0 340 430" xmlns="http://www.w3.org/2000/svg">
      <path d="M170 158 Q166 290 172 428" fill="none" stroke="#6f8b66" stroke-width="2.6" stroke-linecap="round" />
      <g stroke="#64815b" stroke-width="2" fill="none">
        <path d="M170 164 Q152 178 144 196" />
        <path d="M170 164 Q188 178 196 196" />
        <path d="M170 164 Q162 184 160 202" />
        <path d="M170 164 Q178 184 180 202" />
      </g>
      ${rays}
      <circle cx="${cx}" cy="${cy}" r="18" fill="#8b775b" />
      <circle cx="${cx}" cy="${cy}" r="12" fill="#9ea389" />
      <circle cx="${cx}" cy="${cy}" r="6" fill="#6f5a41" opacity="0.55" />
    </svg>`;
  }

  function buildPressedBotanicalSVG(spread) {
    const [c1, c2, c3] = spread.palette;
    return `<svg viewBox="0 0 220 310" xmlns="http://www.w3.org/2000/svg">
      <!-- Stem -->
      <path d="M110 112 Q108 210 110 290" fill="none" stroke="#65704c" stroke-width="3" stroke-linecap="round" />
      <!-- Leaves -->
      ${leafSVG(108, 178, 195, 0.92, "#5c6848")}
      ${leafSVG(112, 188, -18, 0.92, "#6c7756")}
      ${leafSVG(109, 224, 165, 0.72, "#74805c")}
      ${leafSVG(111, 212, 16, 0.76, "#556142")}
      <!-- Outer ruffled petals -->
      <g transform="translate(110,104)">
        <circle r="54" fill="${c3}" opacity="0.88" />
        <circle cx="-22" cy="-22" r="24" fill="${c1}" opacity="0.72" />
        <circle cx="24" cy="-20" r="25" fill="${c1}" opacity="0.72" />
        <circle cx="26" cy="20" r="23" fill="${c1}" opacity="0.68" />
        <circle cx="-22" cy="22" r="24" fill="${c1}" opacity="0.68" />
        ${roseSVG(0, 0, 38, c1, c2, c3)}
        <circle r="10" fill="#a18a58" opacity="0.65" />
      </g>
      <!-- Translucent masking tape strips -->
      <rect x="78" y="182" width="66" height="17" rx="1" fill="#f7f4ec" opacity="0.82" transform="rotate(-7 110 190)" stroke="rgba(180,165,140,0.22)" />
      <rect x="79" y="246" width="62" height="16" rx="1" fill="#f7f4ec" opacity="0.82" transform="rotate(6 110 254)" stroke="rgba(180,165,140,0.22)" />
    </svg>`;
  }

  function buildTableObjectSVG(id) {
    switch (id) {
      case "letter":
        return `<svg viewBox="0 0 120 100"><rect x="10" y="18" width="100" height="68" rx="3" fill="#faf4ea" stroke="#d8c8b6"/><path d="M10 18 L60 58 L110 18" fill="none" stroke="#c8b49d" stroke-width="1.5"/><path d="M10 86 L46 48 M110 86 L74 48" fill="none" stroke="#d9c9b8" stroke-width="1"/><circle cx="60" cy="56" r="10" fill="#8e2433"/><circle cx="60" cy="56" r="6" fill="none" stroke="#c86b78" stroke-width="1"/></svg>`;
      case "reasons":
        return buildBouquetSVG(false);
      case "story":
        return `<svg viewBox="0 0 110 120"><rect x="20" y="10" width="74" height="98" rx="4" fill="#6f806f" stroke="#4f5f4f"/><rect x="20" y="10" width="11" height="98" rx="2" fill="#526252"/><rect x="34" y="12" width="56" height="94" fill="#7c8e7c" opacity="0.35"/><path d="M94 14 L99 18 L99 108 L94 108 Z" fill="#efe6d6"/><path d="M94 42 C102 42, 102 52, 94 52" fill="#e9b5c0"/></svg>`;
      case "photos":
        return `<svg viewBox="0 0 120 110"><g transform="rotate(-14 48 56)"><rect x="20" y="16" width="56" height="72" fill="#fffdf8" stroke="#dfd3c4"/><rect x="25" y="21" width="46" height="50" fill="#c7b29c"/></g><g transform="rotate(10 74 58)"><rect x="44" y="16" width="56" height="72" fill="#fffdf8" stroke="#dfd3c4"/><rect x="49" y="21" width="46" height="50" fill="#d9a89d"/></g><g transform="rotate(-2 60 56)"><rect x="32" y="18" width="56" height="72" fill="#fffdf8" stroke="#dfd3c4"/><rect x="37" y="23" width="46" height="50" fill="url(#polaroidGlow)"/><defs><radialGradient id="polaroidGlow" cx="65%" cy="35%"><stop offset="0%" stop-color="#f6d598"/><stop offset="60%" stop-color="#d29c6a"/><stop offset="100%" stop-color="#7c5c43"/></radialGradient></defs></g></svg>`;
      case "date":
        return `<svg viewBox="0 0 100 120"><rect x="18" y="20" width="64" height="86" rx="4" fill="#9a7d52" stroke="#755c37"/><rect x="23" y="27" width="54" height="74" rx="2" fill="#fbf6ec"/><rect x="36" y="12" width="28" height="16" rx="3" fill="#c39d5b" stroke="#8c6c34"/><circle cx="50" cy="18" r="3" fill="#5e4621"/><text x="50" y="72" text-anchor="middle" font-family="Cormorant Garamond, serif" font-size="30" fill="#8e2433">30</text><text x="50" y="88" text-anchor="middle" font-family="Inter, sans-serif" font-size="7" letter-spacing="1.5" fill="#7c6358">AUG 26</text></svg>`;
      case "places":
        return `<svg viewBox="0 0 120 100"><polygon points="10,20 42,14 78,24 110,16 110,80 78,88 42,78 10,84" fill="#e9dac1" stroke="#b9a07b"/><line x1="42" y1="14" x2="42" y2="78" stroke="#bfa784" stroke-dasharray="2 2"/><line x1="78" y1="24" x2="78" y2="88" stroke="#bfa784" stroke-dasharray="2 2"/><path d="M22 60 Q50 38 72 52 T102 36" fill="none" stroke="#8e2433" stroke-width="1.6" stroke-dasharray="3 3"/><circle cx="80" cy="64" r="18" fill="#efe2cc" stroke="#9d7b46" stroke-width="2.5"/><path d="M80 51 L84 64 L80 77 L76 64 Z" fill="#8e2433"/></svg>`;
      case "dreams":
        return buildDandelionSVG();
      case "song":
        return `<svg viewBox="0 0 110 110"><circle cx="55" cy="55" r="46" fill="#171312" stroke="#c8ab6f" stroke-width="2"/><circle cx="55" cy="55" r="38" fill="none" stroke="rgba(255,255,255,0.12)"/><circle cx="55" cy="55" r="30" fill="none" stroke="rgba(255,255,255,0.09)"/><circle cx="55" cy="55" r="17" fill="#fbf4ea"/><circle cx="55" cy="55" r="3.5" fill="#8e2433"/></svg>`;
      default:
        return "";
    }
  }

  // ---------- Populate Static Visuals ----------
  $("#letter-sprig").innerHTML = buildRoseSprigSVG();
  $("#rose-wreath").innerHTML = buildRoseWreathSVG();
  $("#dandelion-wrap").innerHTML = buildDandelionSVG();
  $("#label-rose").innerHTML = `<img class="vinyl-swan-img" src="assets/bloom/flowers/swans.png?v=15" alt="Two white swans forming a heart" decoding="async" />`;
  $("#finale-bouquet").innerHTML = buildBouquetSVG(true);

  // Ambient drifting rose petals
  const petalsLayer = $("#petals-layer");
  const petalFiles = ["petal-1.webp", "petal-2.webp", "petal-3.webp"];
  for (let i = 0; i < 9; i++) {
    const p = document.createElement("div");
    p.className = "petal";
    p.style.left = `${(i * 11 + 4) % 96}%`;
    p.style.setProperty("--sz", `${20 + (i % 4) * 7}px`);
    p.style.setProperty("--dur", `${16 + (i % 5) * 4}s`);
    p.style.setProperty("--delay", `${-i * 2.4}s`);
    p.style.setProperty("--sway", `${(i % 2 === 0 ? 1 : -1) * (36 + (i % 3) * 20)}px`);
    p.style.setProperty("--spin", `${(i % 2 === 0 ? 1 : -1) * (240 + (i % 3) * 90)}deg`);
    p.innerHTML = `<img src="assets/bloom/ornaments/${petalFiles[i % 3]}" alt="" />`;
    petalsLayer.appendChild(p);
  }

  function triggerPetalGust(count = 14) {
    if (!state.petalsOn) return;
    const layer = $("#gust-layer");
    layer.innerHTML = "";
    for (let i = 0; i < count; i++) {
      const g = document.createElement("div");
      g.className = "gust-petal";
      g.style.top = `${16 + Math.random() * 68}%`;
      g.style.setProperty("--sz", `${22 + Math.random() * 20}px`);
      g.style.setProperty("--rise", `${-160 + Math.random() * 320}px`);
      g.style.setProperty("--delay", `${Math.random() * 0.35}s`);
      g.innerHTML = `<img src="assets/bloom/ornaments/${petalFiles[i % 3]}" alt="" />`;
      layer.appendChild(g);
    }
    setTimeout(() => { layer.innerHTML = ""; }, 2200);
  }

  // ---------- Build Letter Body ----------
  const SWAN_MARK_SRC = "assets/bloom/flowers/swan-inline.png?v=14";
  function escText(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function decorateHerNames(text, cls = "swan-inline-mark") {
    return escText(text).replace(
      /\b(Paviya|Pavi|Bharya)\b/g,
      `$1<img class="${cls}" src="${SWAN_MARK_SRC}" alt="" />`
    );
  }

  const letterBody = $("#letter-body");
  LETTER_BLOCKS.forEach((b) => {
    if (b.type === "lead" || b.type === "p") {
      const p = document.createElement("p");
      if (b.type === "lead") p.className = "lead";
      p.innerHTML = decorateHerNames(b.text);
      letterBody.appendChild(p);
    } else if (b.type === "h3") {
      const h = document.createElement("h3");
      h.innerHTML = decorateHerNames(b.text, "swan-heading-mark");
      letterBody.appendChild(h);
    } else if (b.type === "kicker") {
      const p = document.createElement("p");
      p.className = "chapter-kicker";
      p.innerHTML = decorateHerNames(b.text);
      letterBody.appendChild(p);
    } else if (b.type === "quote") {
      const q = document.createElement("blockquote");
      q.innerHTML = decorateHerNames(b.text);
      letterBody.appendChild(q);
    } else if (b.type === "photo") {
      const ph = PHOTOS[b.index];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "letter-polaroid";
      btn.style.setProperty("--tilt", b.tilt || "-2deg");
      btn.innerHTML = `<span class="tape" aria-hidden="true"></span><img src="${ph.src}" alt="${escText(b.caption)}" loading="lazy" /><span>${decorateHerNames(b.caption)}</span>`;
      btn.addEventListener("click", () => openLightbox(b.index));
      letterBody.appendChild(btn);
    }
  });

  // ---------- Build Table Objects ----------
  const tableObjectsEl = $("#table-objects");
  const drawerChaptersEl = $("#drawer-chapters");
  const dockPopoverEl = $("#dock-popover");
  const finaleRecapEl = $("#finale-recap");

  CHAPTERS.forEach((ch) => {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "table-obj-btn";
    btn.dataset.chapter = ch.id;
    btn.style.setProperty("--tilt", ch.tilt);
    btn.innerHTML = `
      <span class="obj-art">
        ${buildTableObjectSVG(ch.id)}
        <span class="obj-seen" aria-hidden="true"></span>
      </span>
      <span class="obj-label">${ch.title}</span>`;
    btn.addEventListener("click", () => goTo(ch.id));
    li.appendChild(btn);
    tableObjectsEl.appendChild(li);

    const dc = document.createElement("button");
    dc.type = "button";
    dc.className = "drawer-chap-btn";
    dc.dataset.chapter = ch.id;
    dc.innerHTML = `<span>${ch.title}</span><span class="dc-mark"></span>`;
    dc.addEventListener("click", () => { closeDrawer(); goTo(ch.id); });
    drawerChaptersEl.appendChild(dc);

    const pi = document.createElement("button");
    pi.type = "button";
    pi.className = "pop-item";
    pi.dataset.chapter = ch.id;
    pi.innerHTML = `<span>${ch.title}</span><span class="pi-mark"></span>`;
    pi.addEventListener("click", () => { toggleDockPopover(false); goTo(ch.id); });
    dockPopoverEl.appendChild(pi);

    const fp = document.createElement("button");
    fp.type = "button";
    fp.className = "finale-pill";
    fp.textContent = ch.title;
    fp.addEventListener("click", () => goTo(ch.id));
    finaleRecapEl.appendChild(fp);
  });

  // ---------- Build Polaroids ----------
  const polaroidTable = $("#polaroid-table");
  PHOTOS.forEach((ph, idx) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "polaroid-card";
    card.style.setProperty("--tilt", ph.tilt);
    card.style.setProperty("--y", ph.y);
    card.setAttribute("aria-label", `Open photo ${idx + 1}: ${ph.caption}`);
    card.innerHTML = `
      ${ph.bud ? `<span class="polaroid-bud" aria-hidden="true">${buildTinyBudSVG()}</span>` : ""}
      <div class="polaroid-img-wrap ${ph.orient}">
        <img src="${ph.src}" alt="${ph.caption}" style="--pos:${ph.pos}" loading="lazy" />
      </div>
      <span class="polaroid-caption">${decorateHerNames(ph.caption)}</span>`;
    card.addEventListener("click", () => openLightbox(idx));
    polaroidTable.appendChild(card);
  });

  // ---------- Live Special Date Calculation ----------
  function updateSpecialDate() {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const diffMs = today - SPECIAL_DATE;
    const totalDays = Math.max(0, Math.round(diffMs / 86400000));

    let months = (today.getFullYear() - SPECIAL_DATE.getFullYear()) * 12 + (today.getMonth() - SPECIAL_DATE.getMonth());
    let anchor = new Date(SPECIAL_DATE.getFullYear(), SPECIAL_DATE.getMonth() + months, SPECIAL_DATE.getDate());
    if (anchor > today) {
      months -= 1;
      anchor = new Date(SPECIAL_DATE.getFullYear(), SPECIAL_DATE.getMonth() + months, SPECIAL_DATE.getDate());
    }
    const remDays = Math.max(0, Math.round((today - anchor) / 86400000));
    const line = totalDays === 0
      ? "The day our story began"
      : months > 0
        ? `Together for ${months} month${months === 1 ? "" : "s"}${remDays > 0 ? ` and ${remDays} day${remDays === 1 ? "" : "s"}` : ""}`
        : `Together for ${totalDays} day${totalDays === 1 ? "" : "s"}`;

    $("#date-days-count").textContent = String(totalDays);
    $("#date-together-line").textContent = line;
  }
  updateSpecialDate();

  // ---------- What I Love (Reasons — Growing 12-Rose Bouquet) ----------
  const reasonText = $("#reason-text");
  const reasonCount = $("#reason-count");
  const bouquetArt = $("#reasons-bouquet");

  const BOUQUET_SLOTS = [
    { type: "red",    angle:   0, scale: 1.00, dy:   0, flip:  1, z: 12 },
    { type: "white",  angle: -14, scale: 0.98, dy:  -8, flip:  1, z: 10 },
    { type: "yellow", angle:  14, scale: 0.92, dy:  -2, flip:  1, z: 11 },
    { type: "red",    angle:   7, scale: 1.02, dy: -22, flip: -1, z:  8 },
    { type: "white",  angle: -22, scale: 0.95, dy:   8, flip: -1, z: 13 },
    { type: "yellow", angle: -30, scale: 0.89, dy:  -2, flip: -1, z:  6 },
    { type: "red",    angle:  24, scale: 0.96, dy:  -6, flip:  1, z:  7 },
    { type: "white",  angle:  -8, scale: 1.04, dy: -28, flip:  1, z:  5 },
    { type: "yellow", angle:  -2, scale: 0.94, dy: -34, flip:  1, z:  4 },
    { type: "red",    angle:  20, scale: 0.94, dy:  10, flip: -1, z: 14 },
    { type: "white",  angle: -34, scale: 0.92, dy:  10, flip:  1, z:  3 },
    { type: "yellow", angle:  32, scale: 0.88, dy:   6, flip: -1, z:  9 }
  ];

  const ROSE_SRCS = {
    red: "assets/bloom/flowers/rose-red.png?v=5",
    white: "assets/bloom/flowers/rose-white.png?v=5",
    yellow: "assets/bloom/flowers/rose-yellow.png?v=5"
  };

  // Build real long-stem red, white & golden yellow rose layers once (instant 60fps transitions!)
  const stemsHost = document.createElement("div");
  stemsHost.className = "bouquet-stems";
  const stemImgs = BOUQUET_SLOTS.map((slot, idx) => {
    const img = document.createElement("img");
    img.src = ROSE_SRCS[slot.type];
    img.alt = "";
    img.decoding = "async";
    img.className = `bouquet-stem ${slot.type === "white" ? "is-white" : ""}`;
    img.style.setProperty("--ang", `${slot.angle}deg`);
    img.style.setProperty("--sc", String(slot.scale));
    img.style.setProperty("--dy", `${slot.dy}px`);
    img.style.setProperty("--fl", String(slot.flip));
    img.style.zIndex = String(slot.z);
    img.dataset.stemIndex = String(idx);
    stemsHost.appendChild(img);
    return img;
  });

  const twineTie = document.createElement("div");
  twineTie.className = "bouquet-twine-tie";
  twineTie.innerHTML = `<svg viewBox="0 0 64 44" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M9 12 Q32 22 55 11" stroke="#8f723e" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M8 18 Q32 27 56 17" stroke="#b99a5f" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M10 24 Q32 32 54 22" stroke="#967741" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M11 30 Q32 37 53 28" stroke="#c8ab72" stroke-width="2.1" stroke-linecap="round"/>
    <circle cx="52" cy="24" r="3" fill="#b89352" stroke="#7d602c" stroke-width="0.9"/>
  </svg>`;

  const ribbonBow = document.createElement("img");
  ribbonBow.src = "assets/bloom/flowers/ribbon-gold.png?v=6";
  ribbonBow.alt = "";
  ribbonBow.decoding = "async";
  ribbonBow.className = "bouquet-ribbon-bow";

  bouquetArt.innerHTML = "";
  bouquetArt.appendChild(stemsHost);
  bouquetArt.appendChild(twineTie);
  bouquetArt.appendChild(ribbonBow);

  const bouquetNote = document.createElement("p");
  bouquetNote.className = "bouquet-count-note";
  bouquetArt.parentElement.appendChild(bouquetNote);

  const reasonCard = $("#reason-card");
  const reasonControls = $(".reason-controls");
  const btnNextReason = $("#btn-next-reason");
  const btnPrevReason = $("#btn-prev-reason");

  // Completed-state controls ("Hide the list ^" / "See the list ⌄" + "Pick again" + scrollable 1..12 list)
  const btnListToggle = document.createElement("button");
  btnListToggle.type = "button";
  btnListToggle.className = "list-toggle-btn";
  btnListToggle.setAttribute("aria-expanded", "true");
  btnListToggle.hidden = true;
  btnListToggle.innerHTML = `<span id="list-toggle-label">Hide the list</span><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="18 15 12 9 6 15"></polyline></svg>`;

  const btnPickAgain = document.createElement("button");
  btnPickAgain.type = "button";
  btnPickAgain.className = "reasons-pick-again";
  btnPickAgain.hidden = true;
  btnPickAgain.textContent = "Pick again";

  reasonControls.appendChild(btnListToggle);
  reasonControls.appendChild(btnPickAgain);

  const reasonsListEl = document.createElement("ol");
  reasonsListEl.className = "reasons-list";
  reasonsListEl.hidden = true;
  REASONS.forEach((txt, i) => {
    const li = document.createElement("li");
    li.innerHTML = `<span class="reason-badge">${i + 1}</span><span>${escapeHTML(txt)}</span>`;
    reasonsListEl.appendChild(li);
  });
  reasonCard.appendChild(reasonsListEl);

  let bouquetTied = false;
  let reasonsListOpen = false;

  const twineSvg = $("#twine-svg");
  const twineMain = $("#twine-path-main");
  const twineHi = $("#twine-path-hi");
  const reasonsStage = $(".reasons-stage");
  const reasonEyelet = $(".reason-eyelet");

  function positionTwine() {
    if (!twineSvg || !reasonsStage || !twineTie || !reasonEyelet) return;
    if (window.innerWidth <= 960) {
      twineMain.setAttribute("d", "");
      twineHi.setAttribute("d", "");
      return;
    }
    const sr = reasonsStage.getBoundingClientRect();
    const tr = twineTie.getBoundingClientRect();
    const er = reasonEyelet.getBoundingClientRect();
    if (!sr.width || !tr.width || !er.width) return;

    const x1 = tr.left + tr.width * 0.86 - sr.left;
    const y1 = tr.top + tr.height * 0.56 - sr.top;
    const x2 = er.left + er.width / 2 - sr.left;
    const y2 = er.top + er.height / 2 - sr.top;
    const dx = Math.max(40, (x2 - x1) * 0.45);
    const d = `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${(x1 + dx).toFixed(1)} ${(y1 + 22).toFixed(1)}, ${(x2 - dx).toFixed(1)} ${(y2 + 28).toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
    twineSvg.setAttribute("viewBox", `0 0 ${sr.width.toFixed(1)} ${sr.height.toFixed(1)}`);
    twineMain.setAttribute("d", d);
    twineHi.setAttribute("d", d);
  }
  window.addEventListener("resize", positionTwine);
  if ("ResizeObserver" in window && reasonCard) {
    new ResizeObserver(() => requestAnimationFrame(positionTwine)).observe(reasonCard);
  }

  function syncBouquet(count) {
    stemImgs.forEach((img, i) => {
      img.classList.toggle("shown", i < count);
    });
    bouquetArt.classList.toggle("is-tied", bouquetTied);
    bouquetNote.textContent = bouquetTied
      ? `${count} roses — tied with love for you`
      : count === 1
        ? "1 rose in your bouquet"
        : `${count} roses in your bouquet`;
  }

  function syncListToggle() {
    btnListToggle.setAttribute("aria-expanded", String(reasonsListOpen));
    btnListToggle.querySelector("#list-toggle-label").textContent = reasonsListOpen ? "Hide the list" : "See all the reasons";
    reasonsListEl.hidden = !reasonsListOpen;
    reasonCard.classList.toggle("list-open", reasonsListOpen);
    requestAnimationFrame(positionTwine);
  }

  function renderReason(animate = false) {
    const count = state.reasonIndex + 1;
    const onLast = count === REASONS.length;
    if (!onLast) {
      bouquetTied = false;
      reasonsListOpen = false;
    }
    syncBouquet(count);

    const applyCard = () => {
      reasonCard.classList.toggle("is-tied", bouquetTied);
      btnNextReason.hidden = bouquetTied;
      btnPrevReason.hidden = bouquetTied || state.reasonIndex === 0;
      btnListToggle.hidden = !bouquetTied;
      btnPickAgain.hidden = !bouquetTied;

      if (bouquetTied) {
        reasonText.textContent = "Every flower holds something I love about you.";
        reasonCount.textContent = `${REASONS.length} reasons`;
        syncListToggle();
      } else {
        reasonsListEl.hidden = true;
        reasonCard.classList.remove("list-open");
        reasonText.textContent = REASONS[state.reasonIndex];
        reasonCount.textContent = `${count} of ${REASONS.length}`;
        btnNextReason.querySelector("span").textContent = onLast ? "Tie the bouquet" : "Pick the next reason";
      }
      requestAnimationFrame(positionTwine);
    };

    if (animate) {
      reasonText.classList.add("swap");
      bouquetArt.classList.remove("sway");
      void bouquetArt.offsetWidth;
      bouquetArt.classList.add("sway");
      setTimeout(() => {
        applyCard();
        reasonText.classList.remove("swap");
      }, 150);
    } else {
      applyCard();
    }
  }
  renderReason(false);

  btnNextReason.addEventListener("click", () => {
    playPaperTurnSound(0.62);
    if (state.reasonIndex < REASONS.length - 1) {
      state.reasonIndex += 1;
      renderReason(true);
      triggerPetalGust(4);
    } else if (!bouquetTied) {
      // Step 1 -> Step 2: Tie the bouquet with the golden satin bow!
      bouquetTied = true;
      reasonsListOpen = false;
      renderReason(true);
      triggerPetalGust(12);
    }
  });
  btnPrevReason.addEventListener("click", () => {
    if (state.reasonIndex > 0) {
      playPaperTurnSound(0.62);
      state.reasonIndex -= 1;
      renderReason(true);
    }
  });
  btnListToggle.addEventListener("click", () => {
    // Step 2 <-> Step 3: Toggle "See all the reasons ⌄" <-> "Hide the list ^"
    playPaperTurnSound(0.62);
    reasonsListOpen = !reasonsListOpen;
    syncListToggle();
  });
  btnPickAgain.addEventListener("click", () => {
    playPaperTurnSound(0.62);
    state.reasonIndex = 0;
    bouquetTied = false;
    reasonsListOpen = false;
    renderReason(true);
  });

  // ---------- Our Story (Open Book with Real 3D Page Turn) ----------
  const bookSpread = $("#book-spread");
  const bookLeftEl = $("#book-left");
  const bookRightEl = $("#book-right");
  const bookLeftSpecimen = $("#pressed-specimen");
  const bookTag = $("#specimen-tag");
  const bookRoman = $("#book-roman");
  const bookEyebrow = $("#book-chapter-eyebrow");
  const bookProse = $("#book-prose");
  const bookIndicator = $("#book-indicator");
  const btnStoryPrev = $("#btn-story-prev");
  const btnStoryNext = $("#btn-story-next");
  let isTurningPage = false;
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  function escapeHTML(str) {
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  // Preload all story botanical images so 3D page flips render with zero decode stutter
  STORY_SPREADS.forEach((sp) => {
    if (sp.image) { const pre = new Image(); pre.src = sp.image; }
  });

  function specimenMarkup(sp) {
    if (sp.image) {
      const cls = sp.roman === "I" ? "specimen-swan" : sp.roman === "XI" ? "specimen-photo" : "specimen-img";
      return `<img class="${cls}" src="${escapeHTML(sp.image)}" alt="${escapeHTML(sp.imageAlt || "")}" decoding="async" />`;
    }
    return buildPressedBotanicalSVG(sp);
  }

  function leftPageMarkup(sp) {
    const tagHTML = sp.botanical
      ? `<div class="specimen-tag">${escapeHTML(sp.botanical)}</div>`
      : `<div class="specimen-tag" hidden></div>`;
    return `
      <div class="pressed-specimen">${specimenMarkup(sp)}</div>
      ${tagHTML}
      <div class="book-roman">&mdash; ${escapeHTML(sp.roman)} &mdash;</div>`;
  }

  function rightPageMarkup(sp) {
    const body = sp.paragraphs.map((txt) => `<p>${decorateHerNames(txt)}</p>`).join("");
    const quote = sp.quote ? `<p class="book-quote">${decorateHerNames(sp.quote)}</p>` : "";
    return `
      <p class="bloom-eyebrow">${escapeHTML(sp.eyebrow)}</p>
      <div class="book-prose">${body}${quote}</div>
      <span class="book-fold-hint" aria-hidden="true"></span>`;
  }

  function applyLeftPage(sp) {
    bookLeftSpecimen.innerHTML = specimenMarkup(sp);
    if (sp.botanical) {
      bookTag.textContent = sp.botanical;
      bookTag.hidden = false;
    } else {
      bookTag.textContent = "";
      bookTag.hidden = true;
    }
    bookRoman.innerHTML = `&mdash; ${sp.roman} &mdash;`;
  }

  function applyRightPage(sp) {
    bookEyebrow.textContent = sp.eyebrow;
    bookProse.innerHTML = "";
    sp.paragraphs.forEach((txt) => {
      const p = document.createElement("p");
      p.innerHTML = decorateHerNames(txt);
      bookProse.appendChild(p);
    });
    if (sp.quote) {
      const q = document.createElement("p");
      q.className = "book-quote";
      q.innerHTML = decorateHerNames(sp.quote);
      bookProse.appendChild(q);
    }
    bookRightEl.scrollTop = 0;
  }

  function updateStoryChrome() {
    const sp = STORY_SPREADS[state.storyIndex];
    const last = STORY_SPREADS[STORY_SPREADS.length - 1];
    bookIndicator.textContent = `Page ${sp.roman} of ${last.roman}`;
    btnStoryPrev.disabled = state.storyIndex === 0;
    btnStoryNext.disabled = state.storyIndex === STORY_SPREADS.length - 1;
    bookLeftEl.classList.toggle("is-edge", state.storyIndex === 0);
    bookRightEl.classList.toggle("is-edge", state.storyIndex === STORY_SPREADS.length - 1);
  }

  function playPaperTurnSound(vol = 0.72) {
    playSfx("paper", vol);
  }

  // ---------- Tactile Sound Effects (Button Tap + Real Paper Rustle) ----------
  const SFX_URLS = {
    tap: "assets/audio/tap.mp3?v=18",
    paper: "assets/audio/paper.mp3?v=18"
  };
  const sfxBuffers = { tap: null, paper: null };
  const sfxLastPlayed = { tap: 0, paper: 0 };
  const sfxFallbackEls = {
    tap: Object.assign(new Audio(SFX_URLS.tap), { preload: "auto" }),
    paper: Object.assign(new Audio(SFX_URLS.paper), { preload: "auto" })
  };
  let sfxCtx = null;
  let sfxLoaded = false;

  function ensureSfxCtx() {
    if (!sfxCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) sfxCtx = new Ctx();
    }
    if (sfxCtx && sfxCtx.state === "suspended") {
      sfxCtx.resume().catch(() => {});
    }
    if (sfxCtx && !sfxLoaded) {
      sfxLoaded = true;
      Object.entries(SFX_URLS).forEach(([name, url]) => {
        fetch(url)
          .then((r) => (r.ok ? r.arrayBuffer() : null))
          .then((buf) => (buf ? sfxCtx.decodeAudioData(buf) : null))
          .then((decoded) => { if (decoded) sfxBuffers[name] = decoded; })
          .catch(() => {});
      });
    }
  }

  function playSfx(name, volume = 0.65) {
    const now = performance.now();
    const minGap = name === "tap" ? 45 : 80;
    if (now - sfxLastPlayed[name] < minGap) return;
    sfxLastPlayed[name] = now;

    ensureSfxCtx();
    if (sfxCtx && sfxBuffers[name] && sfxCtx.state === "running") {
      const src = sfxCtx.createBufferSource();
      src.buffer = sfxBuffers[name];
      const gain = sfxCtx.createGain();
      gain.gain.value = volume;
      src.connect(gain);
      gain.connect(sfxCtx.destination);
      src.start(0);
      return;
    }

    // Immediate HTMLAudio fallback (works before decode completes or on file://)
    try {
      const clone = sfxFallbackEls[name].cloneNode();
      clone.volume = volume;
      clone.play().catch(() => {});
    } catch (_) {}
  }

  function playTapSound(vol = 0.55) {
    playSfx("tap", vol);
  }

  const PAPER_SCENES = new Set(["letter", "reasons", "story"]);
  const PAPER_CLICK_SELECTOR = "#envelope, #btn-seal, #btn-open-letter, #btn-story-prev, #btn-story-next, .book-page, #btn-next-reason, #btn-prev-reason, .list-toggle-btn, .reasons-pick-again, [data-chapter='letter'], [data-chapter='reasons'], [data-chapter='story'], #btn-read-whole";

  // Unlock AudioContext on first user gesture and preload both SFX files immediately
  document.addEventListener("pointerdown", ensureSfxCtx, { once: true, passive: true });
  document.addEventListener("click", (e) => {
    const target = e.target.closest("button, a, [role='button'], .polaroid-card, .table-obj-btn, .dock-pip, .toggle-chip, .song-pop-progress, .song-progress-inline, .book-page, .envelope");
    if (!target || target.disabled) return;
    if (target.closest(PAPER_CLICK_SELECTOR)) return;
    playTapSound(0.52);
  }, true);

  function renderStory(dir = 0) {
    const sp = STORY_SPREADS[state.storyIndex];
    if (!dir) {
      applyLeftPage(sp);
      applyRightPage(sp);
      updateStoryChrome();
      return;
    }
    applyLeftPage(sp);
    applyRightPage(sp);
    updateStoryChrome();
  }

  // Pre-mount a reusable GPU-cached 3D turning overlay (zero texture decode / DOM churn on flip)
  const turnOverlay = document.createElement("div");
  turnOverlay.className = "turn-overlay";
  turnOverlay.setAttribute("aria-hidden", "true");
  turnOverlay.innerHTML = `
    <div class="turn-under-shadow left"></div>
    <div class="turn-under-shadow right"></div>
    <div class="turn-leaf">
      <div class="leaf-face leaf-front">
        <div class="book-page"></div>
        <div class="leaf-shade"></div>
      </div>
      <div class="leaf-face leaf-back">
        <div class="book-page"></div>
        <div class="leaf-shade"></div>
      </div>
    </div>`;
  bookSpread.appendChild(turnOverlay);
  const turnLeafEl = turnOverlay.querySelector(".turn-leaf");
  const leafFrontPage = turnOverlay.querySelector(".leaf-front .book-page");
  const leafBackPage = turnOverlay.querySelector(".leaf-back .book-page");
  let activeTurnFinish = null;
  let activeTurnTimer = null;
  let turnToken = 0;

  function settleActiveTurn() {
    turnToken += 1;
    if (activeTurnTimer) {
      clearTimeout(activeTurnTimer);
      activeTurnTimer = null;
    }
    if (activeTurnFinish) {
      const fn = activeTurnFinish;
      activeTurnFinish = null;
      fn();
    }
  }

  function turnStory(dir) {
    // Allow snappy rapid clicking: immediately settle any in-flight turn before starting the next
    if (isTurningPage) settleActiveTurn();

    const target = state.storyIndex + dir;
    if (target < 0 || target >= STORY_SPREADS.length) return;
    const fromSpread = STORY_SPREADS[state.storyIndex];
    const toSpread = STORY_SPREADS[target];
    state.storyIndex = target;

    const useFade = reducedMotionQuery.matches || window.innerWidth <= 720;
    if (useFade) {
      isTurningPage = true;
      playPaperTurnSound(0.75);
      bookSpread.classList.add("mobile-fade");
      activeTurnFinish = () => {
        applyLeftPage(toSpread);
        applyRightPage(toSpread);
        updateStoryChrome();
        bookSpread.classList.remove("mobile-fade");
        isTurningPage = false;
      };
      activeTurnTimer = setTimeout(settleActiveTurn, 180);
      return;
    }

    isTurningPage = true;
    playPaperTurnSound();

    const dirClass = dir > 0 ? "forward" : "backward";
    leafFrontPage.className = `book-page ${dir > 0 ? "book-right" : "book-left"}`;
    leafBackPage.className = `book-page ${dir > 0 ? "book-left" : "book-right"}`;
    leafFrontPage.innerHTML = dir > 0 ? rightPageMarkup(fromSpread) : leftPageMarkup(fromSpread);
    leafBackPage.innerHTML = dir > 0 ? leftPageMarkup(toSpread) : rightPageMarkup(toSpread);

    // Swap underneath immediately on the lifting side; landing side waits until leaf settles
    if (dir > 0) applyRightPage(toSpread);
    else applyLeftPage(toSpread);
    updateStoryChrome();

    // Reset animation state & launch instantaneously on frame 0 (no double-rAF lag!)
    turnOverlay.className = `turn-overlay active ${dirClass}`;
    turnLeafEl.className = `turn-leaf ${dirClass}`;
    void turnOverlay.offsetWidth;
    turnOverlay.classList.add("flipping");

    const myToken = ++turnToken;
    activeTurnFinish = () => {
      applyLeftPage(toSpread);
      applyRightPage(toSpread);
      turnOverlay.className = "turn-overlay";
      turnLeafEl.className = "turn-leaf";
      isTurningPage = false;
    };

    const onEnd = () => { if (myToken === turnToken) settleActiveTurn(); };
    turnLeafEl.addEventListener("animationend", onEnd, { once: true });
    activeTurnTimer = setTimeout(() => {
      turnLeafEl.removeEventListener("animationend", onEnd);
      if (myToken === turnToken) settleActiveTurn();
    }, 500);
  }

  renderStory(0);

  btnStoryPrev.addEventListener("click", () => turnStory(-1));
  btnStoryNext.addEventListener("click", () => turnStory(1));

  // Click directly on left/right page to turn like a real book
  let pointerStartX = null;
  let draggedBook = false;
  bookSpread.addEventListener("pointerdown", (e) => {
    pointerStartX = e.clientX;
    draggedBook = false;
  });
  bookSpread.addEventListener("pointermove", (e) => {
    if (pointerStartX !== null && Math.abs(e.clientX - pointerStartX) > 12) draggedBook = true;
  });
  bookSpread.addEventListener("pointerup", (e) => {
    if (pointerStartX === null) return;
    const dx = e.clientX - pointerStartX;
    pointerStartX = null;
    if (dx < -45) { turnStory(1); draggedBook = true; }
    else if (dx > 45) { turnStory(-1); draggedBook = true; }
  });
  bookLeftEl.addEventListener("click", () => {
    if (!draggedBook && state.storyIndex > 0) turnStory(-1);
  });
  bookRightEl.addEventListener("click", () => {
    if (!draggedBook && state.storyIndex < STORY_SPREADS.length - 1) turnStory(1);
  });

  // ---------- Our Dreams (Dandelion) ----------
  const blowBtn = $("#btn-blow");
  const blowLabel = $("#blow-label");
  const dreamsSub = $("#dreams-sub");
  const dreamSlipArea = $("#dream-slip-area");
  const dreamCollection = $("#dream-collection");

  function blowDandelion() {
    if (state.dreamsRevealed >= DREAMS.length) {
      // Reset dandelion & re-blow
      state.dreamsRevealed = 0;
      document.querySelectorAll(".d-seed").forEach((s) => s.classList.remove("blown"));
      dreamSlipArea.innerHTML = "";
      dreamCollection.innerHTML = "";
      dreamsSub.textContent = "Each seed carries one of our dreams.";
      blowLabel.textContent = "Blow the dandelion";
      return;
    }

    const idx = state.dreamsRevealed;
    const seeds = Array.from(document.querySelectorAll(".d-seed:not(.blown)"));
    const perClick = idx === DREAMS.length - 1 ? seeds.length : 6;
    seeds.slice(0, perClick).forEach((s, i) => {
      setTimeout(() => s.classList.add("blown"), i * 65);
    });

    const slip = document.createElement("div");
    slip.className = "dream-slip";
    slip.style.setProperty("--slip-tilt", `${idx % 2 === 0 ? -1.8 : 1.6}deg`);
    slip.textContent = DREAMS[idx];
    dreamSlipArea.innerHTML = "";
    dreamSlipArea.appendChild(slip);

    const chip = document.createElement("span");
    chip.className = "dream-chip";
    chip.textContent = DREAMS[idx];
    dreamCollection.appendChild(chip);

    state.dreamsRevealed += 1;
    dreamsSub.textContent = `Dream ${state.dreamsRevealed} of ${DREAMS.length}`;
    blowLabel.textContent = state.dreamsRevealed >= DREAMS.length ? "Blow again" : "Blow the next dream";
    triggerPetalGust(6);
  }
  blowBtn.addEventListener("click", blowDandelion);

  // ---------- Our Song (Real Audio + Vinyl Spin + Header Popover) ----------
  const turntable = $("#turntable");
  const vinylDisc = $("#vinyl-disc");
  const btnToggleSpin = $("#btn-toggle-spin");
  const spinStatusText = $("#spin-status-text");
  const songAudio = $("#song-audio");
  const songPopover = $("#song-popover");
  const btnSongPop = $("#btn-song-pop");
  const btnPopPlay = $("#btn-pop-play");
  const popPlayGlyph = $("#pop-play-glyph");
  const songPopState = $("#song-pop-state");
  const songPopVinyl = $(".song-pop-vinyl");
  const songPopBar = $("#song-pop-bar");
  const songInlineBar = $("#song-inline-bar");
  const songPopProgress = $("#song-pop-progress");
  const songInlineProgress = $("#song-progress-inline");
  const songPopCur = $("#song-pop-cur");
  const songPopDur = $("#song-pop-dur");
  const btnMiniPlay = $("#btn-mini-play");
  const miniPlayGlyph = $("#mini-play-glyph");
  const miniVinylIcon = $("#mini-song-card .mini-vinyl-icon");

  function fmtTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, "0")}`;
  }

  function syncSongUI(playing, errMsg = "") {
    state.vinylSpinning = playing;
    turntable.classList.toggle("playing", playing);
    vinylDisc.classList.toggle("spinning", playing);
    btnToggleSpin.classList.toggle("playing", playing);
    btnSongPop.classList.toggle("is-playing", playing);
    if (songPopVinyl) songPopVinyl.classList.toggle("spinning", playing);
    if (miniVinylIcon) miniVinylIcon.classList.toggle("spinning", playing);
    popPlayGlyph.textContent = playing ? "❚❚" : "▶";
    if (miniPlayGlyph) {
      miniPlayGlyph.textContent = playing ? "❚❚" : "▶";
      miniPlayGlyph.classList.toggle("is-playing", playing);
    }
    const label = playing ? "Pause Rathinamo - Female Version" : "Play Rathinamo - Female Version";
    btnPopPlay.setAttribute("aria-label", label);
    if (btnMiniPlay) btnMiniPlay.setAttribute("aria-label", label);
    if (errMsg) {
      spinStatusText.textContent = errMsg;
      songPopState.textContent = errMsg;
    } else {
      spinStatusText.textContent = playing ? "Now playing · Tap to pause" : "Paused · Tap to play";
      songPopState.textContent = playing ? "Now playing" : "Tap play to listen";
    }
  }

  function syncSongDuration() {
    if (songAudio && Number.isFinite(songAudio.duration) && songAudio.duration > 0) {
      songPopDur.textContent = fmtTime(songAudio.duration);
    }
  }

  function bindSeekBar(el) {
    if (!el || !songAudio) return;
    el.addEventListener("click", (e) => {
      const dur = songAudio.duration;
      if (!Number.isFinite(dur) || dur <= 0) return;
      const rect = el.getBoundingClientRect();
      const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      songAudio.currentTime = ratio * dur;
    });
    el.addEventListener("keydown", (e) => {
      const dur = songAudio.duration;
      if (!Number.isFinite(dur) || dur <= 0) return;
      if (e.key === "ArrowRight") { e.preventDefault(); songAudio.currentTime = Math.min(dur, songAudio.currentTime + 5); }
      if (e.key === "ArrowLeft") { e.preventDefault(); songAudio.currentTime = Math.max(0, songAudio.currentTime - 5); }
    });
  }
  bindSeekBar(songPopProgress);
  bindSeekBar(songInlineProgress);

  function toggleSongPlayback() {
    if (!songAudio) return;
    if (!songAudio.paused && !songAudio.ended) {
      songAudio.pause();
      syncSongUI(false);
    } else {
      // Stop ambient music box so both audio sources never clash
      if (state.soundOn) setSound(false);
      songAudio.muted = false;
      songAudio.volume = 1;
      const p = songAudio.play();
      if (p && typeof p.then === "function") {
        p.then(() => { syncSongDuration(); syncSongUI(true); }).catch(() => {
          syncSongUI(false, "Tap play again or Open on Spotify");
        });
      } else {
        syncSongDuration();
        syncSongUI(true);
      }
    }
  }

  if (songAudio) {
    songAudio.addEventListener("loadedmetadata", syncSongDuration);
    songAudio.addEventListener("durationchange", syncSongDuration);
    if (songAudio.readyState >= 1) syncSongDuration();
    songAudio.addEventListener("timeupdate", () => {
      const dur = songAudio.duration;
      if (!Number.isFinite(dur) || dur <= 0) return;
      const pct = Math.min(100, (songAudio.currentTime / dur) * 100);
      songPopBar.style.width = `${pct}%`;
      if (songInlineBar) songInlineBar.style.width = `${pct}%`;
      if (songPopProgress) songPopProgress.setAttribute("aria-valuenow", String(Math.round(pct)));
      if (songInlineProgress) songInlineProgress.setAttribute("aria-valuenow", String(Math.round(pct)));
      songPopCur.textContent = fmtTime(songAudio.currentTime);
    });
    songAudio.addEventListener("play", () => syncSongUI(true));
    songAudio.addEventListener("pause", () => syncSongUI(false));
    songAudio.addEventListener("error", () => syncSongUI(false, "Tap Open on Spotify"));
  }

  vinylDisc.addEventListener("click", toggleSongPlayback);
  vinylDisc.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggleSongPlayback(); }
  });
  btnToggleSpin.addEventListener("click", toggleSongPlayback);
  btnPopPlay.addEventListener("click", toggleSongPlayback);
  if (btnMiniPlay) btnMiniPlay.addEventListener("click", toggleSongPlayback);

  function openSongPopover(open) {
    const show = typeof open === "boolean" ? open : songPopover.hidden;
    songPopover.hidden = !show;
    btnSongPop.setAttribute("aria-expanded", String(show));
    if (show) closeDrawer();
  }
  btnSongPop.addEventListener("click", (e) => {
    e.stopPropagation();
    openSongPopover();
  });
  $("#btn-pop-close").addEventListener("click", () => openSongPopover(false));
  $("#btn-pop-open-scene").addEventListener("click", () => { openSongPopover(false); goTo("song"); });

  // ---------- Our Places (Offline Vintage / Live Map Toggle) ----------
  const btnToggleMap = $("#btn-toggle-map");
  const liveMapFrame = $("#live-map-frame");
  btnToggleMap.addEventListener("click", () => {
    const showLive = liveMapFrame.hidden;
    if (showLive && !state.liveMapLoaded) {
      liveMapFrame.src = "https://www.openstreetmap.org/export/embed.html?bbox=80.197%2C13.076%2C80.223%2C13.095&layer=mapnik&marker=13.0850%2C80.2101";
      state.liveMapLoaded = true;
    }
    liveMapFrame.hidden = !showLive;
    btnToggleMap.textContent = showLive ? "Back to keepsake map" : "Switch to live map";
  });

  // ---------- Polaroid Lightbox ----------
  const lightbox = $("#photo-lightbox");
  const lbImg = $("#lb-img");
  const lbCaption = $("#lb-caption");
  const lbCounter = $("#lb-counter");

  function updateLightbox() {
    const ph = PHOTOS[state.lightboxIndex];
    lbImg.src = ph.src;
    lbImg.alt = ph.caption;
    lbCaption.innerHTML = decorateHerNames(ph.caption);
    lbCounter.textContent = `${state.lightboxIndex + 1} / ${PHOTOS.length}`;
  }
  function openLightbox(idx) {
    state.lightboxIndex = idx;
    updateLightbox();
    if (typeof lightbox.showModal === "function") lightbox.showModal();
    else lightbox.setAttribute("open", "");
  }
  function closeLightbox() {
    if (typeof lightbox.close === "function" && lightbox.open) lightbox.close();
    else lightbox.removeAttribute("open");
  }
  $("#btn-lb-close").addEventListener("click", closeLightbox);
  $("#lightbox-backdrop").addEventListener("click", closeLightbox);
  $("#btn-lb-prev").addEventListener("click", () => {
    state.lightboxIndex = (state.lightboxIndex - 1 + PHOTOS.length) % PHOTOS.length;
    updateLightbox();
  });
  $("#btn-lb-next").addEventListener("click", () => {
    state.lightboxIndex = (state.lightboxIndex + 1) % PHOTOS.length;
    updateLightbox();
  });

  // ---------- Gentle Ambient Music Box (Web Audio API) ----------
  let audioCtx = null;
  let audioTimer = null;
  const NOTES = [261.63, 329.63, 392.00, 493.88, 523.25, 493.88, 392.00, 329.63,
                 220.00, 261.63, 329.63, 392.00, 440.00, 392.00, 329.63, 261.63,
                 174.61, 220.00, 261.63, 329.63, 349.23, 329.63, 261.63, 220.00,
                 196.00, 246.94, 293.66, 392.00, 349.23, 329.63, 293.66, 246.94];
  let noteStep = 0;

  function playNote(freq) {
    if (!audioCtx || !state.soundOn) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const osc2 = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.value = freq;
    osc2.type = "triangle";
    osc2.frequency.value = freq * 2;

    const subGain = audioCtx.createGain();
    subGain.gain.value = 0.08;

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.055, now + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.3);

    osc.connect(gain);
    osc2.connect(subGain);
    subGain.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc2.start(now);
    osc.stop(now + 2.4);
    osc2.stop(now + 2.4);
  }

  function setSound(on) {
    state.soundOn = on;
    const btn = $("#btn-sound");
    btn.setAttribute("aria-pressed", String(on));
    $("#sound-label").textContent = on ? "Sound on" : "Tap to hear";
    if (on) {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === "suspended") audioCtx.resume();
      playNote(NOTES[noteStep % NOTES.length]);
      noteStep += 1;
      clearInterval(audioTimer);
      audioTimer = setInterval(() => {
        playNote(NOTES[noteStep % NOTES.length]);
        noteStep += 1;
      }, 680);
    } else {
      clearInterval(audioTimer);
    }
  }
  $("#btn-sound").addEventListener("click", () => setSound(!state.soundOn));

  // ---------- Atmosphere & Settings Drawer ----------
  const drawer = $("#settings-drawer");
  const btnMenu = $("#btn-menu");
  const toggleLightBtn = $("#toggle-light");
  const togglePetalsBtn = $("#toggle-petals");

  function applyAtmosphere() {
    app.dataset.light = state.candleLight ? "candle" : "day";
    app.dataset.petals = state.petalsOn ? "on" : "off";
    toggleLightBtn.classList.toggle("active", state.candleLight);
    toggleLightBtn.setAttribute("aria-pressed", String(state.candleLight));
    togglePetalsBtn.classList.toggle("active", state.petalsOn);
    togglePetalsBtn.setAttribute("aria-pressed", String(state.petalsOn));
  }
  applyAtmosphere();

  function openDrawer(open) {
    drawer.hidden = !open;
    btnMenu.setAttribute("aria-expanded", String(open));
  }
  function closeDrawer() { openDrawer(false); }

  btnMenu.addEventListener("click", (e) => {
    e.stopPropagation();
    openDrawer(drawer.hidden);
  });
  $("#btn-drawer-close").addEventListener("click", closeDrawer);
  toggleLightBtn.addEventListener("click", () => {
    state.candleLight = !state.candleLight;
    applyAtmosphere();
    persist();
  });
  togglePetalsBtn.addEventListener("click", () => {
    state.petalsOn = !state.petalsOn;
    applyAtmosphere();
    persist();
  });
  $("#btn-open-finale").addEventListener("click", () => { closeDrawer(); goTo("finale"); });
  $("#btn-reset-progress").addEventListener("click", () => {
    state.visited.clear();
    state.miniHidden = false;
    persist();
    closeDrawer();
    goTo("cover");
  });

  // ---------- Navigation & Dock Sync ----------
  const dock = $("#bloom-dock");
  const dockBack = $("#btn-dock-back");
  const dockTitle = $("#dock-title");
  const dockPips = $("#dock-pips");
  const dockCount = $("#dock-count");
  const dockNextEyebrow = $("#dock-next-eyebrow");
  const dockNextLabel = $("#dock-next-label");
  const dockChevron = $("#btn-dock-chevron");
  const miniSongCard = $("#mini-song-card");

  function toggleDockPopover(open) {
    const show = typeof open === "boolean" ? open : dockPopoverEl.hidden;
    dockPopoverEl.hidden = !show;
    dockChevron.classList.toggle("open", show);
    $("#btn-dock-menu").setAttribute("aria-expanded", String(show));
  }
  $("#btn-dock-menu").addEventListener("click", (e) => { e.stopPropagation(); toggleDockPopover(); });
  dockChevron.addEventListener("click", (e) => { e.stopPropagation(); toggleDockPopover(); });

  function syncUI() {
    app.dataset.scene = state.scene;
    document.querySelectorAll(".scene").forEach((el) => {
      const isAct = el.id === `scene-${state.scene}`;
      el.classList.toggle("active", isAct);
      el.inert = !isAct;
    });

    // Update visited badges
    document.querySelectorAll(".table-obj-btn").forEach((btn) => {
      btn.classList.toggle("visited", state.visited.has(btn.dataset.chapter));
    });
    document.querySelectorAll(".drawer-chap-btn, .pop-item").forEach((btn) => {
      const id = btn.dataset.chapter;
      btn.classList.toggle("current", id === state.scene);
      const mark = btn.querySelector(".dc-mark, .pi-mark");
      if (mark) mark.textContent = state.visited.has(id) ? "✓" : "";
    });

    // Mini song card appears on table after visiting Song
    miniSongCard.hidden = !(state.scene === "table" && state.visited.has("song") && !state.miniHidden);

    // Bottom Dock visibility & content
    const hideDock = state.scene === "cover" || state.scene === "finale";
    dock.hidden = hideDock;
    if (hideDock) { toggleDockPopover(false); return; }

    dockPips.innerHTML = "";
    CHAPTERS.forEach((ch) => {
      const pip = document.createElement("span");
      pip.className = "dock-pip";
      if (state.visited.has(ch.id)) pip.classList.add("visited");
      if (ch.id === state.scene) pip.classList.add("current");
      dockPips.appendChild(pip);
    });

    if (state.scene === "table") {
      dockBack.classList.add("hidden");
      dockTitle.textContent = "Everything on this table is yours";
      dockCount.textContent = `${state.visited.size} of ${CHAPTERS.length} opened`;
      dockNextEyebrow.textContent = "TO KEEP";
      dockNextLabel.textContent = "With love";
    } else {
      const idx = CHAPTERS.findIndex((c) => c.id === state.scene);
      dockBack.classList.remove("hidden");
      dockTitle.textContent = CHAPTERS[idx].title;
      dockCount.textContent = `${idx + 1} of ${CHAPTERS.length}`;
      if (idx < CHAPTERS.length - 1) {
        dockNextEyebrow.textContent = "NEXT";
        dockNextLabel.textContent = CHAPTERS[idx + 1].title;
      } else {
        dockNextEyebrow.textContent = "NEXT";
        dockNextLabel.textContent = "The table";
      }
    }
  }

  function goTo(sceneId, opts = {}) {
    if (!opts.silent && sceneId !== state.scene && PAPER_SCENES.has(sceneId)) {
      playPaperTurnSound(0.68);
    }
    state.scene = sceneId;
    if (CHAPTERS.some((c) => c.id === sceneId)) {
      state.visited.add(sceneId);
      persist();
    }
    if (sceneId === "letter") {
      const sc = $("#letter-scroll");
      if (sc) sc.scrollTop = 0;
    }
    toggleDockPopover(false);
    syncUI();
    if (sceneId === "reasons") requestAnimationFrame(positionTwine);
    announce(`Showing ${sceneId}`);
  }

  // ---------- Envelope Opening Choreography ----------
  let opening = false;
  function openEnvelope() {
    if (opening) return;
    opening = true;
    playPaperTurnSound(0.8);
    const cover = $("#scene-cover");
    const flap = $("#env-flap");
    cover.classList.add("opening");
    triggerPetalGust(16);
    setTimeout(() => flap.classList.add("behind"), 340);
    setTimeout(() => {
      goTo("letter", { silent: true });
      setTimeout(() => {
        cover.classList.remove("opening");
        flap.classList.remove("behind");
        opening = false;
      }, 600);
    }, 1050);
  }

  $("#btn-open-letter").addEventListener("click", openEnvelope);
  $("#btn-seal").addEventListener("click", (e) => { e.stopPropagation(); openEnvelope(); });
  $("#envelope").addEventListener("click", openEnvelope);
  $("#envelope").addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openEnvelope(); }
  });

  // ---------- Global Navigation Listeners ----------
  $("#btn-home").addEventListener("click", () => goTo("cover"));
  dockBack.addEventListener("click", () => goTo("table"));
  $("#btn-dock-next").addEventListener("click", () => {
    if (state.scene === "table") {
      goTo("finale");
    } else {
      const idx = CHAPTERS.findIndex((c) => c.id === state.scene);
      if (idx >= 0 && idx < CHAPTERS.length - 1) goTo(CHAPTERS[idx + 1].id);
      else goTo("table");
    }
  });
  $("#btn-finale-close").addEventListener("click", () => goTo("table"));
  $("#btn-read-whole").addEventListener("click", () => goTo("letter"));
  $("#btn-open-again").addEventListener("click", () => goTo("cover"));
  $("#btn-mini-open-song").addEventListener("click", () => goTo("song"));
  $("#btn-mini-close").addEventListener("click", () => { state.miniHidden = true; miniSongCard.hidden = true; });

  // Close menus on outside click
  document.addEventListener("click", (e) => {
    if (!drawer.hidden && !drawer.contains(e.target) && !btnMenu.contains(e.target)) closeDrawer();
    if (!songPopover.hidden && !songPopover.contains(e.target) && !btnSongPop.contains(e.target)) openSongPopover(false);
    if (!dockPopoverEl.hidden && !dockPopoverEl.contains(e.target) && !dock.contains(e.target)) toggleDockPopover(false);
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if (lightbox.open) {
      if (e.key === "ArrowLeft") { state.lightboxIndex = (state.lightboxIndex - 1 + PHOTOS.length) % PHOTOS.length; updateLightbox(); }
      if (e.key === "ArrowRight") { state.lightboxIndex = (state.lightboxIndex + 1) % PHOTOS.length; updateLightbox(); }
      if (e.key === "Escape") closeLightbox();
      return;
    }
    if (e.key === "Escape") { closeDrawer(); openSongPopover(false); toggleDockPopover(false); }
    if (state.scene === "story") {
      if (e.key === "ArrowLeft") turnStory(-1);
      if (e.key === "ArrowRight") turnStory(1);
    }
  });

  // Initial render
  syncUI();
})();
