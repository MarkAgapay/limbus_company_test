/**
 * Limbus Company Sinner Compatibility Test — Lore, Dossiers, Assets & Quiz Matrix
 * Unofficial Management Evaluation Form 13-B (LCE / LCB Department)
 */

window.LIMBUS_DATA = {
  brandAssets: {
    logo: "https://static.wikia.nocookie.net/limbuscompany/images/e/e6/Site-logo.png/revision/latest?cb=20231107040937",
    logoFallback: "https://limbuscompany.wiki.gg/images/Limbus_Company_Logo.png?9d81e0",
    mephistophelesSide: "https://static.wikia.nocookie.net/limbuscompany/images/7/71/Mephistophelese_side_view_TGS.png/revision/latest?cb=20231206223834",
    mephistophelesSideFallback: "https://limbuscompany.wiki.gg/images/Mephistopheles_Side.png?d576d6",
    heroBg: "https://static.wikia.nocookie.net/limbuscompany/images/c/ca/Story_servicecenter_outside_bus.png/revision/latest?cb=20231129210446",
    heroBgFallback: "https://limbuscompany.wiki.gg/images/Prologue_Stage_Select_BG.png?d457b0"
  },

  /**
   * Publicly available classical & melancholic MP3 tracks from Internet Archive
   * paired with an onboard Web Audio API Mephistopheles Clockwork Synth fallback.
   */
  musicTracks: [
    {
      id: "gnossienne-1",
      title: "Gnossienne No. 1",
      artist: "Erik Satie",
      cabinLabel: "Mephistopheles Midnight Idle",
      url: "https://archive.org/download/erik-satie-gnossienne-no.-1/Erik_Satie_Gnossienne_No.1.mp3",
      source: "Internet Archive (Public Domain)"
    },
    {
      id: "chopin-nocturne-20",
      title: "Nocturne in C# Minor (No. 20)",
      artist: "Frédéric Chopin",
      cabinLabel: "LCE Corridor Contemplation",
      url: "https://archive.org/download/chopin-nocturne-in-c-sharp-minor-no.-20_202505/Chopin%20-%20Nocturne%20in%20C%20Sharp%20Minor%20%28No.%2020%29.mp3",
      source: "Internet Archive (Public Domain)"
    },
    {
      id: "chopin-prelude-em",
      title: "Prelude in E Minor, Op. 28 No. 4",
      artist: "Frédéric Chopin (Lonely Piano)",
      cabinLabel: "District 4 Rainy Transit",
      url: "https://archive.org/download/jamendo-609592/01-2267281-Lonely%20Piano-Chopin%20E%20minor%20prelude.mp3",
      source: "Internet Archive / Jamendo"
    },
    {
      id: "danse-macabre",
      title: "Danse Macabre, Op. 40",
      artist: "Camille Saint-Saëns (Abydos Music)",
      cabinLabel: "Golden Bough Waltz",
      url: "https://archive.org/download/jamendo-449840/01-1873672-Abydos%20Music-Danse%20Macabre%20by%20Saint%20Saens.mp3",
      source: "Internet Archive / Jamendo"
    },
    {
      id: "clair-de-lune",
      title: "Clair de Lune",
      artist: "Claude Debussy",
      cabinLabel: "Backstreets Moonlit Corridor",
      url: "https://archive.org/download/claude-debussy-clair-de-lune/CLAUDE%20DEBUSSY%20CLAIR%20DE%20LUNE.mp3",
      source: "Internet Archive (Public Domain)"
    },
    {
      id: "gnossienne-3",
      title: "Gnossienne No. 3",
      artist: "Erik Satie (perf. Gregory Tait)",
      cabinLabel: "Backstreets Rain & Static",
      url: "https://archive.org/download/jamendo-556803/01-2147778-Gregory%20Tait-Satie%20Gnossienne%203.mp3",
      source: "Internet Archive / Jamendo"
    },
    {
      id: "gymnopedie-1",
      title: "Gymnopédie No. 1",
      artist: "Erik Satie (perf. Gregory Tait)",
      cabinLabel: "Archival Daylight Filing",
      url: "https://archive.org/download/jamendo-556803/04-2147775-Gregory%20Tait-Satie%20Gymnopedie%201.mp3",
      source: "Internet Archive / Jamendo"
    },
    {
      id: "gymnopedie-3",
      title: "Gymnopédie No. 3",
      artist: "Erik Satie (perf. Gregory Tait)",
      cabinLabel: "Late-Shift HR Filing Room",
      url: "https://archive.org/download/jamendo-556803/02-2147777-Gregory%20Tait-Satie%20Gymnopedie%203.mp3",
      source: "Internet Archive / Jamendo"
    },
    {
      id: "bus-synth",
      title: "Mephistopheles Engine & Clock",
      artist: "LCE Onboard Synth (Offline Ready)",
      cabinLabel: "Dante's Pendulum Drone",
      url: null,
      isSynth: true,
      source: "Procedural Web Audio Engine"
    }
  ],

  corporateDisclaimers: [
    "NOTICE: Limbus Company assumes zero liability for sudden E.G.O. corrosion, spontaneous acronym usage, or compulsive Fixer merch spending triggered by this evaluation.",
    "HR REMINDER: Sinner No. 10 is strictly reserved for the Executive Manager. Do not ask what happened to their original head.",
    "MEPHISTOPHELES SAFETY BRIEFING: Please keep all limbs inside the bus while Charon practices 'vroom-vroom' cornering maneuvers.",
    "CONFIDENTIALITY CLAUSE: Your answers will be reviewed by Faust (who already knew them) and Vergilius (who is already disappointed).",
    "ENKEPHALIN ADVISORY: Complimentary breakroom refreshments may or may not contain trace quantities of mirror-world anomalies."
  ],

  processingLogs: [
    "Initializing LCB Personnel Resonance Scanner...",
    "Cross-referencing Sin Affinities against Golden Bough baseline...",
    "Consulting Faust... [STATUS: She sighed and said 'As expected.']",
    "Submitting preliminary file to Vergilius... [STATUS: Crimson Glare Detected]",
    "Translating Dante's clock chimes... [<Tick-Tock: Wait, seriously?!>]",
    "Stamping Official Compatibility Verdict // Form 13-B..."
  ],

  /**
   * All 12 Playable LCB Sinners (Canonical numbering: No. 01–09, 11–13; No. 10 is Dante)
   */
  sinners: {
    yisang: {
      id: "yisang",
      number: "01",
      name: "Yi Sang",
      epithet: "The Idealist in the Mirror",
      sinAffinity: "Gloom / Sloth",
      accentColor: "#9eb3c2",
      seat: "Back Window — Seat 1B (Staring at the Rain)",
      quote: "“That which is broken may yet reflect something... ideal.”",
      fullImage: "https://static.wikia.nocookie.net/limbuscompany/images/9/9c/LCB_Sinner_Yi_Sang_Full.png/revision/latest?cb=20230325001933",
      idPhoto: "https://static.wikia.nocookie.net/limbuscompany/images/e/e9/LCB_Sinner_Yi_Sang.png/revision/latest?cb=20240712085907",
      profileImage: "https://static.wikia.nocookie.net/limbuscompany/images/2/2e/LCB_Sinner_Yi_Sang_Profile.png/revision/latest?cb=20230310001735",
      iconImage: "https://static.wikia.nocookie.net/limbuscompany/images/a/a2/Yi_Sang_Icon.png/revision/latest?cb=20230310043522",
      personality:
        "Quietly brilliant, deeply introspective, and perpetually three layers deep in poetic overthinking. You notice subtleties everyone else stomps right past, value authentic connection over loud corporate theater, and possess a gentle, eccentric sincerity that surprises people once you finally speak up.",
      verdictStamp: "IDEALLY BROODING",
      verdictHeadline: "Management Verdict: Approved for Quiet Contemplation & Strange Inventions",
      verdictBody:
        "HR confirms you and Yi Sang would form the calmest, most weirdly poetic two-person corner on Mephistopheles. Expect long comfortable silences interrupted by deeply earnest puns and mild concern over whether the carton of milk in your bag expired three districts ago. Dante appreciates that neither of you yells during briefings.",
      hrMemo:
        "MEMO FROM FAUST: 'Both subjects display elevated melancholic bandwidth. Recommend assigning away from Don Quixote to prevent acoustic shock.'",
      bestSynergy: "faust",
      worstSynergy: "don",
      metrics: [
        { label: "Dante Headache Index", value: 18 },
        { label: "Poetic Overthinking", value: 96 },
        { label: "HR Incident Probability", value: 14 }
      ]
    },

    faust: {
      id: "faust",
      number: "02",
      name: "Faust",
      epithet: "She Who Knows All Outcomes",
      sinAffinity: "Pride / Gloom",
      accentColor: "#d6cfe0",
      seat: "Front Diagnostic Console — Beside Mephistopheles's Core",
      quote: "“Faust knows all outcomes. You, however, are welcome to guess.”",
      fullImage: "https://static.wikia.nocookie.net/limbuscompany/images/9/9b/LCB_Sinner_Faust_Full.png/revision/latest?cb=20230325001935",
      idPhoto: "https://static.wikia.nocookie.net/limbuscompany/images/a/a8/LCB_Sinner_Faust.png/revision/latest?cb=20230314110407",
      profileImage: "https://static.wikia.nocookie.net/limbuscompany/images/5/51/LCB_Sinner_Faust_Profile.png/revision/latest?cb=20230309063034",
      iconImage: "https://static.wikia.nocookie.net/limbuscompany/images/d/dd/Faust_Icon.png/revision/latest?cb=20230310043601",
      personality:
        "Razor-analytical, fiercely composed, and quietly confident that you've already solved the problem five minutes before anyone finished reading the prompt. You prefer efficiency over drama, carry an impeccably dry sense of humor, and occasionally forget that mere mortals don't share your mental spreadsheet.",
      verdictStamp: "OUTCOME FORESEEN",
      verdictHeadline: "Management Verdict: Suspiciously Competent (Please Do Not Unionize)",
      verdictBody:
        "Faust already predicted this compatibility result 72 hours before you opened the website. Working together means zero wasted words, crisp execution, and shared deadpan side-eyes whenever a coworker tries to fight a vending machine. Just don't ask how she knows what you ate for breakfast.",
      hrMemo:
        "MEMO FROM DANTE: '<Tick-Tock: Honestly, having two people who actually understand how the bus works might save my sanity. Probably.>'",
      bestSynergy: "yisang",
      worstSynergy: "heathcliff",
      metrics: [
        { label: "Dante Headache Index", value: 22 },
        { label: "Omniscient Smugness", value: 98 },
        { label: "HR Incident Probability", value: 19 }
      ]
    },

    don: {
      id: "don",
      number: "03",
      name: "Don Quixote",
      epithet: "The Relentless Fixer Fanatic",
      sinAffinity: "Lust / Wrath",
      accentColor: "#f2c14e",
      seat: "Standing in the Aisle (Seatbelt Refused in the Name of Justice)",
      quote: "“MANAGER ESQUIRE!! FEAR NOT, FOR VALIANT COMPATIBILITY HATH ARRIVED!”",
      fullImage: "https://static.wikia.nocookie.net/limbuscompany/images/2/2c/LCB_Sinner_Don_Quixote_Full.png/revision/latest?cb=20230325001935",
      idPhoto: "https://static.wikia.nocookie.net/limbuscompany/images/5/55/LCB_Sinner_Don_Quixote.png/revision/latest?cb=20230310193701",
      profileImage: "https://static.wikia.nocookie.net/limbuscompany/images/9/9e/LCB_Sinner_Don_Quixote_Profile.png/revision/latest?cb=20230309063117",
      iconImage: "https://static.wikia.nocookie.net/limbuscompany/images/a/a2/Don_Quixote_Icon.png/revision/latest?cb=20230310043648",
      personality:
        "Unstoppably passionate, fiercely idealistic, and operating at 240% volume even on Monday mornings. Beneath the theatrical flair and chaotic enthusiasm beats an unwaveringly loyal heart that refuses to let cynicism win—even when reality desperately tries to humble you.",
      verdictStamp: "INDOOR VOICE: 0%",
      verdictHeadline: "Management Verdict: Hazardously Heroic (Earplugs Issued Immediately)",
      verdictBody:
        "Congratulations! You and Don Quixote are now legally barred from entering any Nest district without Vergilius holding a leash. Your combined enthusiasm can power Mephistopheles for six blocks, though HR strongly advises against letting either of you negotiate with Syndicate landlords.",
      hrMemo:
        "MEMO FROM VERGILIUS: 'If I hear one more dramatic speech about Fixer magazines before District 11, both of you are walking behind the bus.'",
      bestSynergy: "rodion",
      worstSynergy: "meursault",
      metrics: [
        { label: "Dante Headache Index", value: 97 },
        { label: "Heroic Delusion", value: 100 },
        { label: "HR Incident Probability", value: 94 }
      ]
    },

    ryoshu: {
      id: "ryoshu",
      number: "04",
      name: "Ryōshū",
      epithet: "The Avant-Garde Esthete of Violence",
      sinAffinity: "Wrath / Lust",
      accentColor: "#dc3545",
      seat: "Back Smoking Row (Ash Tray Officially Confiscated Twice)",
      quote: "“P.E.R.F. — Passably Entertaining Result, Fool. Don't bore me.”",
      fullImage: "https://static.wikia.nocookie.net/limbuscompany/images/e/ef/LCB_Sinner_Ry%C5%8Dsh%C5%AB_Full.png/revision/latest?cb=20230325001933",
      idPhoto: "https://static.wikia.nocookie.net/limbuscompany/images/d/da/LCB_Sinner_Ry%C5%8Dsh%C5%AB.png/revision/latest?cb=20230313183627",
      profileImage: "https://static.wikia.nocookie.net/limbuscompany/images/0/02/LCB_Sinner_Ry%C5%8Dsh%C5%AB_Profile.png/revision/latest?cb=20230309063210",
      iconImage: "https://static.wikia.nocookie.net/limbuscompany/images/f/f9/Ryoshu_Icon.png/revision/latest?cb=20230310043735",
      personality:
        "Unapologetically sharp, fiercely aesthetic, and allergic to mediocrity and corporate small talk. You have strong taste, decisive instincts, and zero patience for people who take twenty minutes to say something that could be expressed in three terrifying letters.",
      verdictStamp: "S.A.N.G.R.I.A.",
      verdictHeadline: "Management Verdict: Artistically Lethal — Sinclair Assigned as Translator",
      verdictBody:
        "Ryōshū only respects people who aren't painfully dull, which means HR is simultaneously impressed and deeply alarmed by your test score. Together you will ruthlessly critique the composition of every ambush, ignore every compliance seminar, and somehow finish the mission ahead of schedule.",
      hrMemo:
        "MEMO FROM SINCLAIR: 'Um, she said your result was C.A.N.V.A.S. — \"Capable, Acceptable, Not Very Annoying, Surprisingly.\" I think that's a huge compliment!'",
      bestSynergy: "sinclair",
      worstSynergy: "honglu",
      metrics: [
        { label: "Dante Headache Index", value: 84 },
        { label: "Acronym Fluency", value: 95 },
        { label: "HR Incident Probability", value: 92 }
      ]
    },

    meursault: {
      id: "meursault",
      number: "05",
      name: "Meursault",
      epithet: "The Literal Executor of Orders",
      sinAffinity: "Sloth / Pride",
      accentColor: "#5b82bd",
      seat: "Row 3 Aisle — Sitting at an Exact 90-Degree Posture",
      quote: "“Your compatibility score is optimal. State the next directive.”",
      fullImage: "https://static.wikia.nocookie.net/limbuscompany/images/3/36/LCB_Sinner_Meursault_Full.png/revision/latest?cb=20230325001935",
      idPhoto: "https://static.wikia.nocookie.net/limbuscompany/images/1/11/LCB_Sinner_Meursault.png/revision/latest?cb=20230310193810",
      profileImage: "https://static.wikia.nocookie.net/limbuscompany/images/d/d5/LCB_Sinner_Meursault_Profile.png/revision/latest?cb=20230309063307",
      iconImage: "https://static.wikia.nocookie.net/limbuscompany/images/1/13/Meursault_Icon.png/revision/latest?cb=20230310043754",
      personality:
        "Unflappably grounded, brilliantly literal, and immune to office panic. While everyone else spirals into existential melodrama, you calmly evaluate the facts, execute the assignment with surgical reliability, and wonder why people keep adding exclamation marks to straightforward emails.",
      verdictStamp: "ORDER RECEIVED",
      verdictHeadline: "Management Verdict: Peak Compliance — Zero Emotional Overhead",
      verdictBody:
        "Limbus Company HR wept actual tears of joy reading your file. You and Meursault can hold an entire two-hour partnership without a single wasted syllable, awkward pleasantry, or unnecessary detour. Just remember to phrase instructions very specifically, or he will dismantle the entire building as requested.",
      hrMemo:
        "MEMO FROM MEURSAULT: 'The evaluation was completed in ten steps. The lighting was adequate. I have no further complaints.'",
      bestSynergy: "ishmael",
      worstSynergy: "don",
      metrics: [
        { label: "Dante Headache Index", value: 8 },
        { label: "Deadpan Literalism", value: 100 },
        { label: "HR Incident Probability", value: 11 }
      ]
    },

    honglu: {
      id: "honglu",
      number: "06",
      name: "Hong Lu",
      epithet: "The Blissfully Sheltered Heir",
      sinAffinity: "Lust / Gluttony",
      accentColor: "#53c4c9",
      seat: "Window Seat With a Velvet Cushion Nobody Knows Where He Got",
      quote: "“Oh, how delightful! A personality test? Back home we only had poison tasters!”",
      fullImage: "https://static.wikia.nocookie.net/limbuscompany/images/1/1a/LCB_Sinner_Hong_Lu_Full.png/revision/latest?cb=20230325001935",
      idPhoto: "https://static.wikia.nocookie.net/limbuscompany/images/9/94/LCB_Sinner_Hong_Lu.png/revision/latest?cb=20230310193739",
      profileImage: "https://static.wikia.nocookie.net/limbuscompany/images/9/90/LCB_Sinner_Hong_Lu_Profile.png/revision/latest?cb=20230309053254",
      iconImage: "https://static.wikia.nocookie.net/limbuscompany/images/2/23/Hong_Lu_Icon.png/revision/latest?cb=20230310043820",
      personality:
        "Effortlessly charming, perpetually serene, and capable of smiling warmly through situations that would hospitalize normal people. You radiate breezy curiosity and disarming kindness, yet beneath that easygoing exterior lies a surprisingly sharp, quietly empathetic observer of human nature.",
      verdictStamp: "BLISSFULLY UNBOTHERED",
      verdictHeadline: "Management Verdict: High Morale, Questionable Financial Realism",
      verdictBody:
        "You and Hong Lu could walk straight into a collapsing Backstreets dungeon and treat it like an exciting boutique sightseeing tour. Coworkers can never tell whether your comments are deeply profound wisdom or hilariously out-of-touch luxury anecdotes—and honestly, that's your superpower.",
      hrMemo:
        "MEMO FROM HEATHCLIFF: 'Great. Another posh git smiling while we're knee-deep in slime. Keep 'em both away from my side of the bus.'",
      bestSynergy: "rodion",
      worstSynergy: "heathcliff",
      metrics: [
        { label: "Dante Headache Index", value: 44 },
        { label: "Unflappable Serenity", value: 97 },
        { label: "HR Incident Probability", value: 38 }
      ]
    },

    heathcliff: {
      id: "heathcliff",
      number: "07",
      name: "Heathcliff",
      epithet: "The Volatile Battering Ram",
      sinAffinity: "Wrath / Envy",
      accentColor: "#8c6bc4",
      seat: "Back Corner — Feet Up, Bat Resting Within Swinging Range",
      quote: "“Oi, don't give me that smarmy corporate grin—just tell me who needs clobberin'.”",
      fullImage: "https://static.wikia.nocookie.net/limbuscompany/images/4/46/LCB_Sinner_Heathcliff_Full.png/revision/latest?cb=20230325001935",
      idPhoto: "https://static.wikia.nocookie.net/limbuscompany/images/7/77/LCB_Sinner_Heathcliff.png/revision/latest?cb=20230309183656",
      profileImage: "https://static.wikia.nocookie.net/limbuscompany/images/2/29/LCB_Sinner_Heathcliff_Profile.png/revision/latest?cb=20230309063337",
      iconImage: "https://static.wikia.nocookie.net/limbuscompany/images/b/b1/Heathcliff_Icon.png/revision/latest?cb=20230310043842",
      personality:
        "Blunt, fiercely passionate, and refreshingly allergic to fake corporate politeness. Sure, your fuse is slightly shorter than HR recommends—but once someone earns your trust, you'll charge headfirst through a literal thunderstorm without hesitation to have their back.",
      verdictStamp: "PROPERTY DAMAGE WARNING",
      verdictHeadline: "Management Verdict: Ride-or-Die Loyalty (Reinforce Nearby Drywall)",
      verdictBody:
        "Nobody fakes niceties in this partnership. You and Heathcliff would bond instantly by complaining about pretentious management, accidentally breaking a conference table, and then proving yourselves the most fiercely dependable duo when the mission actually hits the fan.",
      hrMemo:
        "MEMO FROM VERGILIUS: 'Budget allocation for replacement doors has been preemptively tripled following this match.'",
      bestSynergy: "ishmael",
      worstSynergy: "honglu",
      metrics: [
        { label: "Dante Headache Index", value: 89 },
        { label: "Ride-or-Die Devotion", value: 96 },
        { label: "HR Incident Probability", value: 95 }
      ]
    },

    ishmael: {
      id: "ishmael",
      number: "08",
      name: "Ishmael",
      epithet: "The Overprepared Pragmatist",
      sinAffinity: "Gloom / Wrath",
      accentColor: "#e67e3b",
      seat: "Mid-Cabin Window — Surrounded by Highlighted Field Manuals",
      quote: "“Wait... you actually read the mission briefing? Thank god. Pull up a chair.”",
      fullImage: "https://static.wikia.nocookie.net/limbuscompany/images/2/21/LCB_Sinner_Ishmael_Full.png/revision/latest?cb=20230325001936",
      idPhoto: "https://static.wikia.nocookie.net/limbuscompany/images/8/81/LCB_Sinner_Ishmael.png/revision/latest?cb=20230309183548",
      profileImage: "https://static.wikia.nocookie.net/limbuscompany/images/9/9b/LCB_Sinner_Ishmael_Profile.png/revision/latest?cb=20230309063416",
      iconImage: "https://static.wikia.nocookie.net/limbuscompany/images/c/ca/Ishmael_Icon.png/revision/latest?cb=20230310043907",
      personality:
        "Sharp-witted, hyper-prepared, and quietly carrying the entire group project on your back while glaring at everyone who forgot the deadline. You value competence, despise reckless nonsense, and—when you truly lock onto a goal—nothing on land or sea can steer you off course.",
      verdictStamp: "READ THE HANDBOOK",
      verdictHeadline: "Management Verdict: Sole Functioning Adults on the Bus",
      verdictBody:
        "Ishmael is genuinely relieved to meet another human being who checks the map before sprinting into an Abnormality nest. Together you'll maintain immaculate survival checklists, vent furiously about coworkers' nonsense over coffee, and occasionally need someone to remind you to unclench your jaw.",
      hrMemo:
        "MEMO FROM DANTE: '<Tick-Tock: Finally, a second person who checks our supplies before we disembark! Please never transfer departments.>'",
      bestSynergy: "meursault",
      worstSynergy: "heathcliff",
      metrics: [
        { label: "Dante Headache Index", value: 31 },
        { label: "Competence Exhaustion", value: 97 },
        { label: "HR Incident Probability", value: 27 }
      ]
    },

    rodion: {
      id: "rodion",
      number: "09",
      name: "Rodion",
      epithet: "The High-Rolling Heart of the Bus",
      sinAffinity: "Gluttony / Pride",
      accentColor: "#c44560",
      seat: "Center Row — Passing Out Snacks & Running an Illegal Betting Pool",
      quote: "“Heya, partner! Ditch the dreary paperwork—let's grab dinner and roll the dice!”",
      fullImage: "https://static.wikia.nocookie.net/limbuscompany/images/7/74/LCB_Sinner_Rodion_Full.png/revision/latest?cb=20230325001932",
      idPhoto: "https://static.wikia.nocookie.net/limbuscompany/images/3/32/LCB_Sinner_Rodion.png/revision/latest?cb=20230310193833",
      profileImage: "https://static.wikia.nocookie.net/limbuscompany/images/4/48/LCB_Sinner_Rodion_Profile.png/revision/latest?cb=20230309063521",
      iconImage: "https://static.wikia.nocookie.net/limbuscompany/images/a/a7/Rodion_Icon.png/revision/latest?cb=20230310044118",
      personality:
        "Magnetic, generous, and instinctively drawn to warmth, big stakes, and making sure everyone around you actually enjoys being alive. You carry a bold, playful charm that lights up even the bleakest Backstreets tavern—even if you sometimes hide heavier ambitions behind a grin.",
      verdictStamp: "EXPENSE REPORT FLAGGED",
      verdictHeadline: "Management Verdict: Peak Team Morale (Confiscate Company Credit Card)",
      verdictBody:
        "Every mission with Rodion feels 300% more livable—and 400% more expensive for Accounting. You two would turn mandatory overtime into a feast, invent ridiculous side-bets on who dies first before Dante's rewind, and look out for each other when the mood actually turns serious.",
      hrMemo:
        "MEMO FROM LCB ACCOUNTING: 'Under no circumstances is this duo permitted access to petty cash near a District 10 casino.'",
      bestSynergy: "gregor",
      worstSynergy: "outis",
      metrics: [
        { label: "Dante Headache Index", value: 62 },
        { label: "Charisma & Appetite", value: 98 },
        { label: "HR Incident Probability", value: 66 }
      ]
    },

    sinclair: {
      id: "sinclair",
      number: "11",
      name: "Sinclair",
      epithet: "The Anxious Pendulum",
      sinAffinity: "Envy / Wrath",
      accentColor: "#a9c458",
      seat: "Mid-Front Seat — Trying Very Hard Not to Make Eye Contact With Vergilius",
      quote: "“W-Wait, we're partnered together?! I promise I'll do my absolute best!”",
      fullImage: "https://static.wikia.nocookie.net/limbuscompany/images/a/ab/LCB_Sinner_Sinclair_Full.png/revision/latest?cb=20230325001933",
      idPhoto: "https://static.wikia.nocookie.net/limbuscompany/images/f/f2/LCB_Sinner_Sinclair.png/revision/latest?cb=20230318012203",
      profileImage: "https://static.wikia.nocookie.net/limbuscompany/images/e/ec/LCB_Sinner_Sinclair_Profile.png/revision/latest?cb=20230309063628",
      iconImage: "https://static.wikia.nocookie.net/limbuscompany/images/4/4e/Sinclair_Icon.png/revision/latest?cb=20230310044135",
      personality:
        "Conscientious, empathetic, and trying earnestly to keep the peace in a world that refuses to stop screaming. People often underestimate your gentleness—right up until a line is crossed and they discover the startling, white-hot resolve simmering beneath your polite exterior.",
      verdictStamp: "HANDLE WITH CARE",
      verdictHeadline: "Management Verdict: Sweetest Duo Alive (Until Sanity Hits -45)",
      verdictBody:
        "You and Sinclair would spend 90% of the workday apologizing to each other for bumping elbows and nervously decoding Ryōshū's cryptic threats—and the remaining 10% pulling off shockingly clutch comebacks that leave veteran Sinners staring in stunned silence.",
      hrMemo:
        "MEMO FROM RYŌSHŪ: 'S.K.I.D. — Surprisingly Kept It Decent. Don't cry about it.'",
      bestSynergy: "ryoshu",
      worstSynergy: "outis",
      metrics: [
        { label: "Dante Headache Index", value: 49 },
        { label: "Latent Berserk Potential", value: 94 },
        { label: "HR Incident Probability", value: 36 }
      ]
    },

    outis: {
      id: "outis",
      number: "12",
      name: "Outis",
      epithet: "The Ruthlessly Sycophantic Tactician",
      sinAffinity: "Pride / Sloth",
      accentColor: "#6d8f66",
      seat: "Front Row — Exactly Two Inches Behind the Executive Manager",
      quote: "“An impeccable assessment, Executive Manager! Clearly this candidate possesses tactical genius!”",
      fullImage: "https://static.wikia.nocookie.net/limbuscompany/images/3/32/LCB_Sinner_Outis_Full.png/revision/latest?cb=20230325001935",
      idPhoto: "https://static.wikia.nocookie.net/limbuscompany/images/3/37/LCB_Sinner_Outis.png/revision/latest?cb=20230310193822",
      profileImage: "https://static.wikia.nocookie.net/limbuscompany/images/a/a1/LCB_Sinner_Outis_Profile.png/revision/latest?cb=20230309063733",
      iconImage: "https://static.wikia.nocookie.net/limbuscompany/images/1/17/Outis_Icon.png/revision/latest?cb=20230310044149",
      personality:
        "Disciplined, shrewd, and perpetually three moves ahead on the tactical chessboard. You respect decisive leadership, have zero tolerance for sloppy amateurism, and know exactly how to navigate institutional politics—even if your peers occasionally wonder what classified secrets are in your resume.",
      verdictStamp: "PROMOTION PENDING",
      verdictHeadline: "Management Verdict: Aggressively Competent & Suspiciously Flattering",
      verdictBody:
        "Outis immediately drafted a 14-page operational doctrine welcoming you to the vanguard—and subtly checked your background file twice. Together you'll run the tightest strategic operation on Mephistopheles, flatter the Executive Manager shamelessly, and terrify slackers into compliance.",
      hrMemo:
        "MEMO FROM LCB BACKGROUND CHECKS: 'Seven pages of this pairing's prior service record are redacted in black ink. Carry on.'",
      bestSynergy: "meursault",
      worstSynergy: "rodion",
      metrics: [
        { label: "Dante Headache Index", value: 29 },
        { label: "Manager Flattery Output", value: 100 },
        { label: "HR Incident Probability", value: 33 }
      ]
    },

    gregor: {
      id: "gregor",
      number: "13",
      name: "Gregor",
      epithet: "The Exhausted Veteran Survivor",
      sinAffinity: "Sloth / Gluttony",
      accentColor: "#a67c52",
      seat: "Back Aisle — Slouched Next to the Emergency Exit With Pablo",
      quote: "“Look, buddy, we survived another workday without losing our minds. I call that a win.”",
      fullImage: "https://static.wikia.nocookie.net/limbuscompany/images/a/a2/LCB_Sinner_Gregor_Full.png/revision/latest?cb=20230325001935",
      idPhoto: "https://static.wikia.nocookie.net/limbuscompany/images/6/6c/LCB_Sinner_Gregor.png/revision/latest?cb=20230310193714",
      profileImage: "https://static.wikia.nocookie.net/limbuscompany/images/2/2a/LCB_Sinner_Gregor_Profile.png/revision/latest?cb=20230309063745",
      iconImage: "https://static.wikia.nocookie.net/limbuscompany/images/a/ad/Gregor_Icon.png/revision/latest?cb=20230310044208",
      personality:
        "Warm, self-deprecating, and quietly resilient in the way only seasoned survivors understand. You don't chase glory or corporate buzzwords—you just crack a dry joke, look out for the rookies, and keep showing up reliably even when you're running on stale coffee and sheer stubborn kindness.",
      verdictStamp: "RELUCTANTLY RELIABLE",
      verdictHeadline: "Management Verdict: Designated Chill Older Sibling of Mephistopheles",
      verdictBody:
        "Congratulations—you matched with the single most down-to-earth guy on this nightmare bus. Expect smoke-break venting sessions, genuinely solid life advice, and mutual bewilderment over how either of you ended up signing a Limbus Company contract. Pablo approves of you immediately.",
      hrMemo:
        "MEMO FROM HR WELLNESS: 'Subjects are reminded that sighing loudly during morning briefings does not count as cardio.'",
      bestSynergy: "rodion",
      worstSynergy: "outis",
      metrics: [
        { label: "Dante Headache Index", value: 24 },
        { label: "Weary Older-Bro Energy", value: 99 },
        { label: "HR Incident Probability", value: 21 }
      ]
    }
  },

  /**
   * 10 Subtle, Psychologically Driven Limbus Company Scenario Questions
   * Mathematically balanced: Every Sinner appears on 9/10 questions with
   * exactly 4x (+3), 3x (+2), 2x (+1) = 20 max points across the quiz.
   * Option display order is additionally randomized each playthrough.
   */
  questions: [
    {
      id: 1,
      code: "PROTOCOL 01 // LONG-HAUL TRANSIT",
      location: "Outer Backstreets Highway — 02:14 AM",
      bgImage: "https://static.wikia.nocookie.net/limbuscompany/images/c/ca/Story_servicecenter_outside_bus.png/revision/latest?cb=20231129210446",
      bgFallback: "https://limbuscompany.wiki.gg/images/Prologue_Stage_Select_BG.png?d457b0",
      prompt:
        "Twelve hours remain until your unit reaches the next District. The cabin engine hums, the overhead strip flickers, and nobody has broken the silence yet. How do you naturally pass the ride?",
      hrNote: "HR Note: Seatbelts are decorative. Complaining about legroom voids your commuter stipend.",
      options: [
        {
          key: "A",
          text: "Rest against the cold glass watching blurred streetlamps drift past, letting old memories surface without trying to tidy them up.",
          scores: { yisang: 3, gregor: 2, sinclair: 1 }
        },
        {
          key: "B",
          text: "Study the route packet, spot every weak link in the unit's current layout, and quietly map out what will break first.",
          scores: { outis: 3, ishmael: 3, faust: 2 }
        },
        {
          key: "C",
          text: "Break the tension with lively banter across the aisle—dead silence on a long haul just gives everyone too much time to dread what's ahead.",
          scores: { don: 3, rodion: 2, honglu: 1 }
        },
        {
          key: "D",
          text: "Claim an isolated corner and keep conversation strictly minimal. People drain enough energy on the clock without rehearsing small talk.",
          scores: { heathcliff: 3, ryoshu: 2, meursault: 1 }
        }
      ]
    },
    {
      id: 2,
      code: "PROTOCOL 02 // UNMARKED SUPPLY AUDIT",
      location: "Mephistopheles Provision Locker — Zone B",
      bgImage: "https://static.wikia.nocookie.net/limbuscompany/images/3/32/Story_basement_laboratory.png/revision/latest?cb=20240406094401",
      bgFallback: "https://limbuscompany.wiki.gg/images/Canto_I_Stage_Select_BG.png?46d64f",
      prompt:
        "An unlabeled metallic canister sits on the supply counter with half its warning sticker torn off. Your teammates are bickering over whether to open it, toss it, or file a report. What's your first instinct?",
      hrNote: "LCB Logistics: 'Do not lick unlabeled Wing property.' (Yes, this clause exists for a reason.)",
      options: [
        {
          key: "A",
          text: "Leave it untouched, note the exact time and condition it was found, and wait for verified clearance before moving it.",
          scores: { meursault: 3, ishmael: 2, outis: 1 }
        },
        {
          key: "B",
          text: "Examine it out of genuine curiosity—the most interesting things in the City rarely come with polite instructions.",
          scores: { honglu: 3, yisang: 2, don: 1 }
        },
        {
          key: "C",
          text: "Pop the latch and end the debate in five seconds. Standing around agonizing over a mystery tin all night is worse than whatever's inside.",
          scores: { rodion: 3, gregor: 2, heathcliff: 1 }
        },
        {
          key: "D",
          text: "Hang back two paces and watch how everyone else handles it. You learn far more from people's carelessness than from the canister itself.",
          scores: { faust: 3, sinclair: 2, ryoshu: 1 }
        }
      ]
    },
    {
      id: 3,
      code: "PROTOCOL 03 // COGNITIVE HAZARD CORRIDOR",
      location: "Decommissioned Wing Facility — Sub-Level 4",
      bgImage: "https://static.wikia.nocookie.net/limbuscompany/images/a/ab/Story_sinclair_b1_lobotomy.png/revision/latest?cb=20230505035226",
      bgFallback: "https://limbuscompany.wiki.gg/images/Canto_II_Stage_Select_BG.png?f3f989",
      prompt:
        "Deep inside a derelict branch, an anomaly begins mimicking familiar voices from your past—replaying every regret you thought you buried. The corridor narrows. How do you move through it?",
      hrNote: "LCE Advisory: Auditory hallucinations do not qualify for overtime hazard pay.",
      options: [
        {
          key: "A",
          text: "Cut straight through the noise with zero patience. Anything that hides behind cheap emotional parlor tricks deserves a swift, clean end.",
          scores: { ryoshu: 3, heathcliff: 2, don: 1 }
        },
        {
          key: "B",
          text: "Feel your pulse spike and nearly freeze—then grit your teeth and push ahead anyway, refusing to let old ghosts keep you pinned down.",
          scores: { sinclair: 3, gregor: 2, ishmael: 1 }
        },
        {
          key: "C",
          text: "Classify the voices as a predictable psychological deterrent, trace the emission pattern, and dismantle its source methodically.",
          scores: { outis: 3, faust: 2 }
        },
        {
          key: "D",
          text: "Let the echoes pass right through you without fighting them. Pretending the past never happened only makes its voice sharper.",
          scores: { yisang: 3, honglu: 2, rodion: 1 }
        }
      ]
    },
    {
      id: 4,
      code: "PROTOCOL 04 // THE 400,000 AHN AUDIT",
      location: "LCB Management Desk — Quarterly Review",
      bgImage: "https://static.wikia.nocookie.net/limbuscompany/images/a/ae/Story_broken_laboratory_v4.png/revision/latest?cb=20240501130453",
      bgFallback: "https://limbuscompany.wiki.gg/images/Canto_III_Stage_Select_BG.png?38f53a",
      prompt:
        "Upper Management slides a brutal 400,000 Ahn property-damage invoice from your unit's latest contract across the desk and demands accountability. How do you handle the room?",
      hrNote: "HR Reminder: Avoiding eye contact with senior management increases audit duration by 40%.",
      options: [
        {
          key: "A",
          text: "Hold your head up with disarming optimism—if the outcome protected people who mattered, a shattered wall is hardly the real tragedy.",
          scores: { don: 3, honglu: 2, rodion: 1 }
        },
        {
          key: "B",
          text: "Skip the groveling corporate routine. Management hired field operatives to survive ugly situations, not tiptoe around pricey drywall.",
          scores: { heathcliff: 3, ryoshu: 2 }
        },
        {
          key: "C",
          text: "Walk line-by-line through the sequence of events and verifiable facts so responsibility lands strictly where the evidence puts it.",
          scores: { ishmael: 3, meursault: 2, faust: 1 }
        },
        {
          key: "D",
          text: "Feel your stomach drop first, then work quickly to cool the room down before someone's paycheck—or sanity—gets crushed over red tape.",
          scores: { gregor: 3, sinclair: 3, yisang: 1 }
        }
      ]
    },
    {
      id: 5,
      code: "PROTOCOL 05 // SIGNAL LOSS UNDER FIRE",
      location: "District 11 Perimeter — Comms Scrambled",
      bgImage: "https://static.wikia.nocookie.net/limbuscompany/images/6/65/Chapter4_StoryDungeon.png/revision/latest?cb=20231106225531",
      bgFallback: "https://limbuscompany.wiki.gg/images/Canto_IV_Stage_Select_BG.png?b49cdc",
      prompt:
        "Static swallows the squad channel mid-operation. Half the team missed the latest directive and seconds are ticking away. What role do you instinctively slip into?",
      hrNote: "LCB Comms Policy: Clear, concise coordination is encouraged. Panicked shouting is billed separately.",
      options: [
        {
          key: "A",
          text: "Drop the polite phrasing—fire off clipped, unmistakable cues and expect everyone else to read the urgency on the fly.",
          scores: { ryoshu: 3, sinclair: 2 }
        },
        {
          key: "B",
          text: "Stay eerily composed, read the hidden rhythm in the chaos, and offer one sharp observation that reframes the entire standoff.",
          scores: { faust: 3, yisang: 2, honglu: 1 }
        },
        {
          key: "C",
          text: "Anchor to the last verified objective and execute your assigned lane cleanly without freelancing beyond the parameters.",
          scores: { meursault: 3, outis: 2 }
        },
        {
          key: "D",
          text: "Keep morale from cracking—call out to your teammates loudly and commit to a bold, high-stakes push to break the deadlock.",
          scores: { rodion: 3, don: 2, heathcliff: 1 }
        }
      ]
    },
    {
      id: 6,
      code: "PROTOCOL 06 // UNSUPERVISED LEAVE",
      location: "Nest District — 12-Hour Clerical Miracle",
      bgImage: "https://static.wikia.nocookie.net/limbuscompany/images/3/37/Story_boat_sunset.png/revision/latest?cb=20231229064716",
      bgFallback: "https://limbuscompany.wiki.gg/images/Canto_V_Stage_Select_BG.png?899615",
      prompt:
        "Through a bizarre payroll glitch, HR grants everyone a fully funded evening off in a quiet Nest district with zero surveillance. How do you actually unwind?",
      hrNote: "Accounting Notice: Receipts will still be reviewed. 'Emotional nourishment' is not a tax category.",
      options: [
        {
          key: "A",
          text: "Make a night of it—order generously for the whole table, chase good company, and savor every ounce of warmth while the luck holds.",
          scores: { rodion: 3, honglu: 3 }
        },
        {
          key: "B",
          text: "Slip away from the noise to somewhere modest and uncrowded; you just want cool air, zero expectations, and an hour to breathe.",
          scores: { gregor: 3, yisang: 2 }
        },
        {
          key: "C",
          text: "Enjoy a decent meal, sure—but quietly restock supplies and double-check tomorrow's transit details so nobody walks in blind.",
          scores: { ishmael: 3, outis: 2, sinclair: 1 }
        },
        {
          key: "D",
          text: "Keep your personal routine untouched: eat something simple in peace, focus on your own craft, and skip the forced bonding.",
          scores: { meursault: 3, faust: 2, ryoshu: 2 }
        }
      ]
    },
    {
      id: 7,
      code: "PROTOCOL 07 // GOLDEN BOUGH RESONANCE",
      location: "Mirror Chamber — Solo Exposure Test",
      bgImage: "https://static.wikia.nocookie.net/limbuscompany/images/9/9c/Story_B3_Fathoms_of_the_Ego_3.png/revision/latest?cb=20230820123111",
      bgFallback: "https://limbuscompany.wiki.gg/images/Canto_VI_Stage_Select_BG.png?224aae",
      prompt:
        "Brief solo exposure to a humming Golden Bough reveals a vivid mirage of what you secretly ache for most. Which vision holds your gaze before it fades?",
      hrNote: "LCE Safety Warning: Do not attempt to negotiate with, adopt, or hug the Golden Bough.",
      options: [
        {
          key: "A",
          text: "A quiet refuge where nothing you build gets twisted or stolen, shared with a handful of kindred minds who truly see you.",
          scores: { yisang: 3, sinclair: 2, faust: 1 }
        },
        {
          key: "B",
          text: "Reaching the end of an obsessive, storm-battered pursuit—finally settling the one unfinished debt that never stopped burning.",
          scores: { heathcliff: 3, ishmael: 2, gregor: 1 }
        },
        {
          key: "C",
          text: "Stepping into the spotlight as someone genuinely unforgettable—undeniable proof that your life was meant to leave a dazzling mark.",
          scores: { don: 3, rodion: 3 }
        },
        {
          key: "D",
          text: "Closing the final ledger of a grueling campaign with every duty discharged, finally earning the quiet right to go home.",
          scores: { outis: 3, meursault: 2 }
        }
      ]
    },
    {
      id: 8,
      code: "PROTOCOL 08 // CABIN MELTDOWN",
      location: "Transit Hallway — Equipment Failure Alarm",
      bgImage: "https://static.wikia.nocookie.net/limbuscompany/images/1/1b/Story_drilling_vessel_entrance.png/revision/latest?cb=20231126062252",
      bgFallback: "https://limbuscompany.wiki.gg/images/Canto_VII_Stage_Select_BG.png?ab1415",
      prompt:
        "A power surge sends sparks flying across the common cabin, two teammates immediately start blaming each other at top volume, and the siren won't shut off. What happens in your first three seconds?",
      hrNote: "Maintenance Log: Cabin wiring is rated for mild anomalies, not interpersonal yelling.",
      options: [
        {
          key: "A",
          text: "Contain the physical hazard first, cut through the finger-pointing sharply, and silently tally who actually stayed competent.",
          scores: { ishmael: 3, outis: 2, meursault: 1 }
        },
        {
          key: "B",
          text: "Stay strangely buoyant amid the sparks—meeting absolute mayhem with bright, unbothered energy while everyone else panics.",
          scores: { honglu: 3, don: 2 }
        },
        {
          key: "C",
          text: "Step straight between the arguing teammates to keep the room from imploding, absorbing the stress yourself so nobody gets hurt.",
          scores: { sinclair: 3, gregor: 3, yisang: 1 }
        },
        {
          key: "D",
          text: "Snap fast—either somebody kills that siren and fixes the mess right now, or you're solving the problem the blunt way.",
          scores: { ryoshu: 3, heathcliff: 2 }
        }
      ]
    },
    {
      id: 9,
      code: "PROTOCOL 09 // CONFIDENTIAL FRICTION SURVEY",
      location: "HR Soundproof Booth — Boom Mic Slightly Visible",
      bgImage: "https://static.wikia.nocookie.net/limbuscompany/images/4/4f/Story_distant_mansion.png/revision/latest?cb=20240330134057",
      bgFallback: "https://limbuscompany.wiki.gg/images/Canto_VIII_Stage_Select_BG.png?2c91d8",
      prompt:
        "Strictly off the record: what single habit in other people drains your patience faster than anything else in the City?",
      hrNote: "HR Disclaimer: This booth is definitely soundproof. Please speak clearly toward the potted fern.",
      options: [
        {
          key: "A",
          text: "Smug entitlement—people born insulated from consequence looking down on folks who had to fight tooth and nail just to endure.",
          scores: { heathcliff: 3, rodion: 2, gregor: 1 }
        },
        {
          key: "B",
          text: "Sloppy mediocrity—people who chatter endlessly while producing uninspired, half-baked work and wasting everyone's time.",
          scores: { ryoshu: 3, faust: 3, outis: 1 }
        },
        {
          key: "C",
          text: "Emotional impulsiveness—tossing aside clear facts or agreed procedures simply because someone got carried away in the moment.",
          scores: { meursault: 3, ishmael: 2 }
        },
        {
          key: "D",
          text: "Cold indifference to cruelty—watching the powerful trample vulnerable people while bystanders shrug and keep walking.",
          scores: { don: 3, sinclair: 3, honglu: 2 }
        }
      ]
    },
    {
      id: 10,
      code: "PROTOCOL 10 // FINAL WAIVER INSCRIPTION",
      location: "LCB Archival Desk — Red Ink Signature Required",
      bgImage: "https://static.wikia.nocookie.net/limbuscompany/images/e/eb/Story_mansion_rooftop.png/revision/latest?cb=20240518071320",
      bgFallback: "https://limbuscompany.wiki.gg/images/Canto_IX_Stage_Select_BG.png?5fe26f",
      prompt:
        "One blank line remains at the bottom of Form 13-B: 'Personal principle you hold onto when the odds turn impossible.' What do you scrawl in red ink?",
      hrNote: "Final Check: Signing below confirms you accept whichever Sinner HR assigns you—no transfers.",
      options: [
        {
          key: "A",
          text: "'I never asked for a grand destiny—just let me survive the shift on my own terms and keep the people beside me intact.'",
          scores: { gregor: 3, rodion: 2, ryoshu: 1 }
        },
        {
          key: "B",
          text: "'Observe without illusion. Even inside a fractured system, clear sight is the one anchor that refuses to lie.'",
          scores: { faust: 3, yisang: 3, meursault: 2 }
        },
        {
          key: "C",
          text: "'If the road is absurd anyway, I'd rather meet it with wide-open eyes and an unbroken spirit than turn hollow.'",
          scores: { honglu: 3, don: 2 }
        },
        {
          key: "D",
          text: "'Never yield ground once you've committed. Loyalty and stubborn resolve outlast every storm the City throws at us.'",
          scores: { outis: 3, heathcliff: 2, ishmael: 1 }
        }
      ]
    }
  ]
};
