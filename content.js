/* ============================================================
   REPOFINDBS — EDIT THIS FILE ONLY
   All text, the follow link and every guide card live here.
   After editing, refresh the page. No build step needed.
   ============================================================ */

window.SITE = {
  // "dark" (brand purple) | "warm" | "light" | "bold"
  theme: "cream",

  brand: {
    handle: "@repofindss",
    name: "RepoFindss",
    verified: false,          // kept false as you asked
    followUrl: "https://www.instagram.com/repofindss/",
    followLabel: "Follow @repofindss",
    platform: "instagram",    // instagram | youtube | telegram | x | globe | mail

    // Hero headline. The **part** between stars gets the moving shine.
    line1: "Free guides,",
    line2: "**roz naye** 🔥",

    // English + Hinglish copy
    lead: 'Reel dekha? Poori guide yahan hai. Sab PDF <b>free</b>, simple Hinglish me.',
    steps: ["Reel me keyword dekho", "Yahan search karo", "Guide kholo"],
    searchPlaceholder: "Jaise REEL",
    emptyText: 'Is keyword ki guide abhi nahi hai. Naya guide jaldi aayega.',
    resultWord: "guide",
    tip: 'PDF na khule to upar <b>⋮</b> menu se <b>Open in browser</b> dabao.',
    footLine: "Naye resources roz 🔥",
    copyLabel: "Copy link",
    copiedLabel: "Copied!",

    // Shown before every PDF opens
    gate: {
      title: "Pehle follow kar lo!",
      text: "Pehle <b>@repofindss</b> ko follow karo — Instagram khulega aur PDF apne aap khul jayegi.",
      followLabel: "Follow karke PDF kholo"
    }
  },

  // Small pills under the hero. Guide count is filled in automatically.
  extras: [
    { value: "🎬", label: "Free PDF guides" },
    { value: "📱", label: "Phone friendly" }
  ],

  /* ------------------------------------------------------------
     GUIDE CARDS
     Copy a block below to add a new guide. Fields:

     id        : one short lowercase word. Used for #deep links.
     keyword   : BIG word shown on the card (also used by search)
     title     : guide title
     desc      : 1-2 lines. Use **text** to highlight a phrase.
     file      : path to PDF .b64 text file inside "files" (or leave "")
     fileSize  : shown under the buttons
     link      : external URL (optional). Shows a second button.
     linkLabel : label for that second button
     emoji     : small icon on the app tile
     pages     : e.g. "7 pages"
     device    : e.g. "Laptop / Phone"
     badge     : "NEW" to show a badge, or ""
     color     : tile background color (hex). Leave "" for default.
     showFrom  : ISO date — card appears only after this time. Optional.
     ------------------------------------------------------------ */
  cards: [
    {
      id: "skill",
      keyword: "SKILL",
      logo: "assets/logos/claude.svg",
      title: "Kaagaz Lab Jaisi Cartoon Kahani — Claude Skill (Comment SKILL)",
      desc: "**Cartoon skill** setup + story, thumbnail aur title prompts — exact skill link comment SKILL par DM mein milega.",
      file: "files/010.pdf.b64",
      fileLabel: "Download PDF",
      fileSize: "PDF · 0.09 MB · 3 pages",
      link: "",
      linkLabel: "",
      emoji: "🎬",
      pages: "3 pages",
      device: "Laptop / Phone",
      badge: "NEW",
      color: "#D95F26",
      showFrom: ""
    },
    {
      id: "tube",
      keyword: "TUBE",
      logo: "assets/logos/claude.svg",
      title: "Claude Ko YouTube Se Jodo — 12 Skills (Comment TUBE)",
      desc: "**Drop-off Doctor** samet 12 free Claude skills: script, title+thumbnail, Shorts, comments aur SEO — exact GitHub link comment TUBE par DM mein milega.",
      file: "files/009.pdf.b64",
      fileLabel: "Download PDF",
      fileSize: "PDF · 0.06 MB · 3 pages",
      link: "",
      linkLabel: "",
      emoji: "▶️",
      pages: "3 pages",
      device: "Laptop",
      badge: "NEW",
      color: "#FF0000",
      showFrom: ""
    },
    {
      id: "studio",
      keyword: "STUDIO",
      logo: "assets/logos/claude.svg",
      title: "Phone Par Claude Reel Studio (Zip Setup, Free Plan)",
      desc: "**Zip ki teen file** Claude mein upload karo, ek line likho — script, animation aur caption wala reel setup taiyaar. Zip file comment STUDIO par DM mein milegi.",
      file: "files/008.pdf.b64",
      fileLabel: "Download PDF",
      fileSize: "PDF · 0.1 MB · 3 pages",
      link: "",
      linkLabel: "",
      emoji: "🎬",
      pages: "3 pages",
      device: "Phone / Laptop",
      badge: "NEW",
      color: "#D97757",
      showFrom: ""
    },
    {
      id: "gemini",
      keyword: "GEMINI",
      logo: "assets/logos/gemini.svg",
      title: "Gemini Se Poora YouTube Channel Chalao (Comment YOUTUBE)",
      desc: "**Cloud Console setup + master prompt**: Gemini videos/views padhe, trending Shorts, titles-hooks, hafte ka schedule aur purane titles viral — comment mein YOUTUBE likho.",
      file: "files/007.pdf.b64",
      fileLabel: "Download PDF",
      fileSize: "PDF · 0.09 MB · 3 pages",
      link: "",
      linkLabel: "",
      emoji: "✨",
      pages: "3 pages",
      device: "Laptop",
      badge: "NEW",
      color: "#9B72CB",
      showFrom: ""
    },
    {
      id: "auto",
      keyword: "AUTO",
      logo: "assets/logos/instagram.svg",
      title: "Claude Ko Instagram Se Connect Karo (AUTO Connector)",
      desc: "**AUTO connector** se Claude ko Instagram se connect karo — profile breakdown, content calendar aur ready copy-paste prompts, bina coding.",
      file: "files/006.pdf.b64",
      fileLabel: "Download PDF",
      fileSize: "PDF · 0.1 MB · 3 pages",
      link: "",
      linkLabel: "",
      emoji: "📸",
      pages: "3 pages",
      device: "Laptop",
      badge: "NEW",
      color: "#E1306C",
      showFrom: ""
    },
    {
      id: "crazy",
      keyword: "CRAZY",
      logo: "assets/logos/claude.svg",
      title: "Claude Se Game Banao, CrazyGames Par Daalo (Comment GAME)",
      desc: "**Bina coding** HTML5 game banao, CrazyGames par submit karo, ads ki kamai ka hissa — poori step-by-step guide, comment mein GAME likho.",
      file: "files/005.pdf.b64",
      fileLabel: "Download PDF",
      fileSize: "PDF · 0.25 MB · 3 pages",
      link: "",
      linkLabel: "",
      emoji: "🎮",
      pages: "3 pages",
      device: "Laptop",
      badge: "NEW",
      color: "#7C3AED",
      showFrom: ""
    },
    {
      id: "youtube",
      keyword: "YOUTUBE",
      logo: "assets/logos/claude.svg",
      title: "YouTube Channel 11 Skills Se Chalao (YouTube Agent Skill)",
      desc: "**11 free Claude skills**: 21 hook formulas se script, title+thumbnail, editing, comments, weekly plan aur virality — MIT licence.",
      file: "files/004.pdf.b64",
      fileLabel: "Download PDF",
      fileSize: "PDF · 0.4 MB · 3 pages",
      link: "",
      linkLabel: "",
      emoji: "▶️",
      pages: "3 pages",
      device: "Laptop",
      badge: "NEW",
      color: "#FF0000",
      showFrom: ""
    },
    {
      id: "game",
      keyword: "GAME",
      logo: "assets/logos/game.png.b64",
      title: "Ek line likho, pura game banao (Agent Sprite Forge)",
      desc: "Free skill pack: character, **saare animations**, map aur browser me khelne wala 2D game — Claude Code / Codex se.",
      file: "files/003.pdf.b64",
      fileLabel: "Download PDF",
      fileSize: "PDF · 0.4 MB · 3 pages",
      link: "",
      linkLabel: "",
      emoji: "🎮",
      pages: "3 pages",
      device: "Laptop",
      badge: "NEW",
      color: "#7C3AED",
      showFrom: ""
    },
    {
      id: "muse",
      logo: "assets/logos/muse.svg",
      keyword: "MUSE",
      title: "Meta Muse Ke 5 Asli Kaam — 5 Prompts (Copy-Paste)",
      desc: "**5 ready prompts**: Instagram analyse, 30 second ki reel, email draft, jobs research aur expense tracker — copy karo, Muse ko kaam par lagao.",
      file: "files/REPOFINDSS_5_ChatGPT_Prompts.pdf.b64",
      fileLabel: "Download PDF",
      fileSize: "PDF · 0.1 MB · 1 page",
      link: "",
      linkLabel: "",
      emoji: "✨",
      pages: "1 page",
      device: "Phone / Laptop",
      badge: "NEW",
      color: "#B07A4E",
      showFrom: ""
    },
    {
      id: "animate",
      keyword: "ANIMATE",
      logo: "assets/logos/claude.svg",
      title: "Animated Video Claude se FREE (56 Styles)",
      desc: "**56 animation styles** — 2D cartoon, 3D, anime, clay, motion graphics. Topic do, Claude script + visuals + captions khud banata hai.",
      file: "files/002.pdf.b64",
      fileLabel: "Download PDF",
      fileSize: "PDF · 0.1 MB · 3 pages",
      link: "",
      linkLabel: "",
      emoji: "🎬",
      pages: "3 pages",
      device: "Laptop",
      badge: "",
      color: "#D97757",
      showFrom: ""
    },
    {
      id: "uiux",
      keyword: "UIUX",
      logo: "assets/logos/uiux.png.b64",
      title: "UI UX Pro Max Setup Guide",
      desc: "Free Claude Code **design skill**: 80 UI styles, 194 color palettes aur 74 font pairings — 2 commands me pro design system.",
      file: "files/ui-ux-pro-max-setup-guide.pdf.b64",
      fileLabel: "Download PDF",
      fileSize: "PDF · 0.1 MB · 3 pages",
      link: "",
      linkLabel: "",
      emoji: "🎨",
      pages: "3 pages",
      device: "Laptop",
      badge: "",
      color: "#8B5CF6",
      showFrom: ""
    },
    {
      id: "antigravity",
      keyword: "ANTIGRAVITY",
      logo: "assets/logos/antigravity.svg",
      title: "AI Reel Editing Starter Kit (Antigravity)",
      desc: "**Google Antigravity + HyperFrames** se raw videos edit karo — cut, caption, zoom aur transition sab AI. Free plan me step-by-step setup.",
      file: "files/AI-Reel-Editing-Starter-Kit.pdf.b64",
      fileLabel: "Download PDF",
      fileSize: "PDF · 0.4 MB · 7 pages",
      link: "",
      linkLabel: "",
      emoji: "🚀",
      pages: "7 pages",
      device: "Laptop",
      badge: "",
      color: "#4285F4",
      showFrom: ""
    },
    {
      id: "film",
      logo: "assets/logos/muse.svg",
      keyword: "MUSE AI",
      title: "AI Film Production Master Prompt",
      desc: "Hollywood-level **cinematic direction framework**: storyboard, camera work, character consistency, audio aur 9:16 Reels output — ek master prompt.",
      file: "files/REPOFINDSS_AI_Film_Production_Master_Prompt.pdf.b64",
      fileLabel: "Download PDF",
      fileSize: "PDF · 0.1 MB · 3 pages",
      link: "",
      linkLabel: "",
      emoji: "🎬",
      pages: "3 pages",
      device: "Laptop",
      badge: "",
      color: "#8B5E3C",
      showFrom: ""
    },
    {
      id: "insta",
      logo: "assets/logos/instagram.svg",
      keyword: "INSTA",
      title: "Instagram Agent Skill — 13 Claude Skills",
      desc: "**13 free Claude skills** (MIT license) + setup guide, install commands aur copy-paste prompts for Instagram.",
      file: "files/REPOFINDSS_Instagram_Agent_Skill_Guide.pdf.b64",
      fileLabel: "Download PDF",
      fileSize: "PDF · 0.1 MB · 3 pages",
      link: "",
      linkLabel: "",
      emoji: "📸",
      pages: "3 pages",
      device: "Laptop",
      badge: "",
      color: "#D62976",
      showFrom: ""
    },
    {
      id: "otto",
      logo: "assets/logos/otto.svg",
      keyword: "OTTO",
      title: "Claude + Instagram Mega Prompt (Otto)",
      desc: "**Otto connector** setup + copy-paste mega prompt: account audit, competitor research aur brand profile — sab Claude me.",
      file: "files/REPOFINDSS_Claude_Instagram_Mega_Prompt.pdf.b64",
      fileLabel: "Download PDF",
      fileSize: "PDF · 0.1 MB · 2 pages",
      link: "",
      linkLabel: "",
      emoji: "🧠",
      pages: "2 pages",
      device: "Laptop",
      badge: "",
      color: "#8B5E3C",
      showFrom: ""
    },
    {
      id: "chatgpt",
      logo: "assets/logos/openai.svg",
      keyword: "CHATGPT",
      title: "ChatGPT + Instagram Setup Guide (Otto)",
      desc: "**Otto** ko ChatGPT se custom MCP server se connect karo, Instagram safely authorize karo + **copy-paste prompts** for account review aur Reels analysis.",
      file: "files/REPOFINDSS_ChatGPT_Instagram_Setup_Guide.pdf.b64",
      fileLabel: "Download PDF",
      fileSize: "PDF · 0.2 MB · 5 pages",
      link: "",
      linkLabel: "",
      emoji: "💬",
      pages: "5 pages",
      device: "Laptop",
      badge: "",
      color: "#C13584",
      showFrom: ""
    },
    {
      id: "nararouter",
      logo: "assets/logos/nararouter.svg",
      keyword: "NARAROUTER",
      title: "NaraRouter: Claude Code FREE me roz 70 lakh tokens",
      desc: "**7M tokens/roz**, 15 requests/min, ₹0 free plan. Google se signup karo, API key banao, Claude Code me base URL set karo.",
      file: "files/repofindss_nararouter_guide.pdf.b64",
      fileLabel: "Download PDF",
      fileSize: "PDF · 0.1 MB · 5 pages",
      link: "",
      linkLabel: "",
      emoji: "🆓",
      pages: "5 pages",
      device: "Laptop",
      badge: "",
      color: "#1FA7A0",
      showFrom: ""
    },
    {
      id: "reel",
      logo: "assets/logos/claude.svg",
      keyword: "REEL",
      title: "ZIP do, reel lo: ek line, poori reel",
      desc: "Ready reel folder **extract** karo, Claude Code me kholo, do line likho — script, AI voice, har scene animate aur captions.",
      file: "files/repofindss_guide.pdf.b64",
      fileLabel: "Download PDF",
      fileSize: "PDF 0.6 MB (7 pages) · ZIP 0.8 MB",
      link: "files/repofindss-reel-kit.zip.b64",
      linkLabel: "Download ZIP",
      emoji: "🎬",
      pages: "7 pages",
      device: "Laptop",
      badge: "",
      color: "#B07A4E",
      showFrom: ""
    }
  ]
};
