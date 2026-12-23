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
    heroBg: "https://limbuscompany.wiki.gg/images/Battle_A_Dark_Forest_BG.png?e46b19",
    heroBgFallback: "https://limbuscompany.wiki.gg/images/Battle_A_Dark_Forest_BG.png?e46b19"
  },

  /**
   * One iconic Battle Background from every Canto (Prologue + Cantos I–X)
   * Randomly selected on each visit for the landing page backdrop.
   */
  cantoBackgrounds: [
    {
      canto: "Prologue",
      title: "A Dark Forest",
      url: "https://limbuscompany.wiki.gg/images/Battle_A_Dark_Forest_BG.png?e46b19"
    },
    {
      canto: "Canto I",
      title: "Central Front in the Smoke War",
      url: "https://limbuscompany.wiki.gg/images/Battle_Central_Front_in_the_Smoke_War_1_BG.png?be3bbf"
    },
    {
      canto: "Canto II",
      title: "District 10 Casino, 3F",
      url: "https://limbuscompany.wiki.gg/images/Battle_Casino_3F_BG.png?a34b3b"
    },
    {
      canto: "Canto III",
      title: "Calw Town Square",
      url: "https://limbuscompany.wiki.gg/images/Battle_Calw_Town_Square_BG.png?f64281"
    },
    {
      canto: "Canto IV",
      title: "Effloresced E.G.O :: Spicebush",
      url: "https://limbuscompany.wiki.gg/images/Battle_Dongbaek_E.G.O_Spicebush_BG.png?c4f753"
    },
    {
      canto: "Canto V",
      title: "Aboard Mephistopheles's Deck",
      url: "https://limbuscompany.wiki.gg/images/Battle_Aboard_Mephistopheles%27s_Deck_BG.png?307082"
    },
    {
      canto: "Canto VI",
      title: "Wuthering Heights Rooftop",
      url: "https://limbuscompany.wiki.gg/images/Battle_Erlking_Heathcliff_Rooftop_BG.png?dfde41"
    },
    {
      canto: "Canto VII",
      title: "La Manchaland Carnival Parade",
      url: "https://limbuscompany.wiki.gg/images/Battle_Carnival_Parade_1_BG.png?259eb1"
    },
    {
      canto: "Canto VIII",
      title: "Bridge to Tiekan Temple",
      url: "https://limbuscompany.wiki.gg/images/Battle_Bridge_to_Tiekan_Temple_BG.png?b92e00"
    },
    {
      canto: "Canto IX",
      title: "House of Spiders Burning Rooftop",
      url: "https://limbuscompany.wiki.gg/images/Battle_House_of_Spiders_Burning_Rooftop_BG.png?e8aff6"
    },
    {
      canto: "Canto X",
      title: "Boutique de Rouge, 3F",
      url: "https://limbuscompany.wiki.gg/images/Battle_Boutique_de_Rouge%2C_3F_BG.png?656ac3"
    }
  ],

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
    "MIRROR DISCLAIMER: Limbus Company assumes zero liability for E.G.O. corrosion, involuntary Identity overwriting, or sudden Threadspin IV bankruptcy triggered by this test.",
    "LCE PROTOCOL: Sinner No. 10 is strictly reserved for the Executive Manager. Attempting to extract a Clockhead Identity voids your dental plan.",
    "EXTRACTION WARNING: If a Sinner emerges from Mephistopheles wearing YOUR Mirror Identity, please do not stare directly into their eyes or demand royalties.",
    "GESELLSCHAFT NOTICE: Faust already observed your Mirror World outcome across twelve branches and quietly sighed at all of them.",
    "SANITY ADVISORY: Complimentary breakroom Enkephalin does not cure -45 SP Corrosion. Keep your distance from oscillating Golden Boughs."
  ],

  processingLogs: [
    "Spinning Mephistopheles Mirror Extraction Engine...",
    "Scanning Candidate psyche across 12 Sinner wavelengths...",
    "Calculating Identity [000] vs. E.G.O. Manifestation polarity...",
    "Consulting Faust... [STATUS: Mirror branch confirmed. 'Predictable.']",
    "Checking Corrosion liability with Vergilius... [STATUS: Crimson Glare]",
    "Printing Official Extraction Ticket // Form 13-B..."
  ],

  /**
   * All 12 Playable LCB Sinners — Mirror Identity & E.G.O. Extraction Dossiers
   * (Canonical numbering: No. 01–09, 11–13; No. 10 is Dante)
   */
  sinners: {
    yisang: {
      id: "yisang",
      number: "01",
      name: "Yi Sang",
      epithet: "The Idealist in the Mirror",
      sinAffinity: "Gloom / Sloth",
      accentColor: "#9eb3c2",
      identityTitle: "[000] Glass-Wing Mirror Archivist",
      egoRisk: "HE",
      egoTitle: "Fracture of the Ideal",
      corrosionWarning: "CORROSION RISK (-45 SP): Subject recites mournful couplets at reflective surfaces until physically carried back to Mephistopheles.",
      extractionTier: "Uptie IV Cleared · Threadspin III · Low Sanity Drain",
      quote: "“Whether I wear thy reflection or thou wearest mine... the mirror shows something ideal.”",
      fullImage: "https://static.wikia.nocookie.net/limbuscompany/images/9/9c/LCB_Sinner_Yi_Sang_Full.png/revision/latest?cb=20230325001933",
      idPhoto: "https://static.wikia.nocookie.net/limbuscompany/images/e/e9/LCB_Sinner_Yi_Sang.png/revision/latest?cb=20240712085907",
      profileImage: "https://static.wikia.nocookie.net/limbuscompany/images/2/2e/LCB_Sinner_Yi_Sang_Profile.png/revision/latest?cb=20230310001735",
      iconImage: "https://static.wikia.nocookie.net/limbuscompany/images/a/a2/Yi_Sang_Icon.png/revision/latest?cb=20230310043522",
      personality:
        "Quietly brilliant, deeply introspective, and perpetually viewing the City through fractured glass. Your psyche resonates with Yi Sang's detached clarity, gentle sincerity, and refusal to let numbness erase your longing for something genuinely meaningful.",
      verdictStamp: "IDEAL EXTRACTION",
      verdictHeadline: "LCE Verdict: Unusually Stable Mirror Resonance (Excessive Poetic Monologuing)",
      verdictBody:
        "Your Mirror wavelength aligns cleanly with Yi Sang's Mirror technology itself—meaning the extraction pod barely even rattled. Expect razor-sharp passive skills, serene Gloom synergy, and combat animations that pause for four dramatic seconds to contemplate a fluttering feather.",
      hrMemo:
        "LCE NOTE FROM FAUST: 'Mirror synchronization is remarkably smooth. Recommend monitoring both subjects for expired dairy consumption post-extraction.'",
      bestSynergy: "faust",
      worstSynergy: "don",
      metrics: [
        { label: "Mirror Sync Stability", value: 94 },
        { label: "Melancholic Poetic Drift", value: 96 },
        { label: "E.G.O. Corrosion Risk", value: 22 }
      ]
    },

    faust: {
      id: "faust",
      number: "02",
      name: "Faust",
      epithet: "She Who Knows All Outcomes",
      sinAffinity: "Pride / Gloom",
      accentColor: "#d6cfe0",
      identityTitle: "[000] Gesellschaft Resonance Proxy",
      egoRisk: "WAW",
      egoTitle: "Omniscient Chalkboard",
      corrosionWarning: "CORROSION RISK (-45 SP): Subject speaks exclusively in clinical third-person critiques that inflict -30 SP on allies.",
      extractionTier: "Uptie IV Verified · Gesellschaft Channel Active",
      quote: "“Faust knew this extraction outcome before the pod door unsealed.”",
      fullImage: "https://static.wikia.nocookie.net/limbuscompany/images/9/9b/LCB_Sinner_Faust_Full.png/revision/latest?cb=20230325001935",
      idPhoto: "https://static.wikia.nocookie.net/limbuscompany/images/a/a8/LCB_Sinner_Faust.png/revision/latest?cb=20230314110407",
      profileImage: "https://static.wikia.nocookie.net/limbuscompany/images/5/51/LCB_Sinner_Faust_Profile.png/revision/latest?cb=20230309063034",
      iconImage: "https://static.wikia.nocookie.net/limbuscompany/images/d/dd/Faust_Icon.png/revision/latest?cb=20230310043601",
      personality:
        "Analytical, fiercely composed, and quietly certain you've already mapped out every variable before anyone else finished panicking. Your mind shares Faust's cool detachment, dry precision, and knack for holding the real blueprint behind a serene poker face.",
      verdictStamp: "OUTCOME CALCULATED",
      verdictHeadline: "LCE Verdict: Suspiciously High Sync — Possible Unauthorized Gesellschaft Access",
      verdictBody:
        "Mephistopheles flagged an anomaly: the extraction terminal finished calculating your result before you clicked question ten. Whoever equips this Identity or E.G.O. gains devastating team-wide SP control—along with an irresistible urge to answer simple questions with cryptic riddles.",
      hrMemo:
        "LCE NOTE FROM DANTE: '<Tick-Tock: Wait—if Faust extracts your Identity, does that mean there are now TWO people staring at me like I missed the obvious?>'",
      bestSynergy: "yisang",
      worstSynergy: "heathcliff",
      metrics: [
        { label: "Mirror Sync Stability", value: 98 },
        { label: "Omniscient Deadpan", value: 97 },
        { label: "E.G.O. Corrosion Risk", value: 19 }
      ]
    },

    don: {
      id: "don",
      number: "03",
      name: "Don Quixote",
      epithet: "The Relentless Fixer Fanatic",
      sinAffinity: "Lust / Wrath",
      accentColor: "#f2c14e",
      identityTitle: "[000] Unyielding Lantern Errant",
      egoRisk: "WAW",
      egoTitle: "Impossible Dream — Lance of Dawn",
      corrosionWarning: "CORROSION RISK (-45 SP): Subject declares the nearest corporate skyscraper a wicked giant and charges at Mach 1.",
      extractionTier: "Uptie IV (Acoustic Dampeners Mandatory)",
      quote: "“BEHOLD!! MIRROR RESONANCE HATH FORGED AN IDENTITY MOST VALIANT!”",
      fullImage: "https://static.wikia.nocookie.net/limbuscompany/images/2/2c/LCB_Sinner_Don_Quixote_Full.png/revision/latest?cb=20230325001935",
      idPhoto: "https://static.wikia.nocookie.net/limbuscompany/images/5/55/LCB_Sinner_Don_Quixote.png/revision/latest?cb=20230310193701",
      profileImage: "https://static.wikia.nocookie.net/limbuscompany/images/9/9e/LCB_Sinner_Don_Quixote_Profile.png/revision/latest?cb=20230309063117",
      iconImage: "https://static.wikia.nocookie.net/limbuscompany/images/a/a2/Don_Quixote_Icon.png/revision/latest?cb=20230310043648",
      personality:
        "Fiercely idealistic, emotionally unstoppable, and stubbornly unwilling to let cynicism extinguish what you believe is right. Beneath theatrical momentum beats a blazing conviction capable of dragging an entire hopeless room back onto its feet.",
      verdictStamp: "VOLUME OVERLOAD",
      verdictHeadline: "LCE Verdict: Maximum Haste Output — Extreme Collateral Heroism Warning",
      verdictBody:
        "The Mirror Engine practically rattled off its bolts during extraction. This Identity/E.G.O. kit rolls absurdly high clash numbers fueled by sheer righteous momentum—though Management warns that equipping it permanently disables your indoor voice and triples district fine liability.",
      hrMemo:
        "LCE NOTE FROM VERGILIUS: 'If this extraction causes one more unapproved heroic charge inside a Nest, I am unplugging the Mirror myself.'",
      bestSynergy: "rodion",
      worstSynergy: "meursault",
      metrics: [
        { label: "Mirror Sync Stability", value: 61 },
        { label: "Righteous Momentum", value: 100 },
        { label: "E.G.O. Corrosion Risk", value: 93 }
      ]
    },

    ryoshu: {
      id: "ryoshu",
      number: "04",
      name: "Ryōshū",
      epithet: "The Avant-Garde Esthete of Violence",
      sinAffinity: "Wrath / Lust",
      accentColor: "#dc3545",
      identityTitle: "[000] Crimson Canvas Executioner",
      egoRisk: "WAW",
      egoTitle: "Four-Letter Masterpiece",
      corrosionWarning: "CORROSION RISK (-45 SP): Subject reduces all verbal communication to terrifying acronyms and aggressively 're-composes' the room.",
      extractionTier: "Uptie IV · Threadspin IV · Sinclair Translator Required",
      quote: "“A.R.T. — Acceptable Resonance Transfer. Don't make this Identity dull.”",
      fullImage: "https://static.wikia.nocookie.net/limbuscompany/images/e/ef/LCB_Sinner_Ry%C5%8Dsh%C5%AB_Full.png/revision/latest?cb=20230325001933",
      idPhoto: "https://static.wikia.nocookie.net/limbuscompany/images/d/da/LCB_Sinner_Ry%C5%8Dsh%C5%AB.png/revision/latest?cb=20230313183627",
      profileImage: "https://static.wikia.nocookie.net/limbuscompany/images/0/02/LCB_Sinner_Ry%C5%8Dsh%C5%AB_Profile.png/revision/latest?cb=20230309063210",
      iconImage: "https://static.wikia.nocookie.net/limbuscompany/images/f/f9/Ryoshu_Icon.png/revision/latest?cb=20230310043735",
      personality:
        "Uncompromising, razor-decisive, and deeply allergic to pretentious half-measures. You possess intense personal standards, cut straight past hollow politeness, and prefer clean, devastating clarity over drawn-out excuses.",
      verdictStamp: "S.A.N.G.R.I.A.",
      verdictHeadline: "LCE Verdict: Lethal Glass-Cannon Extraction (HR Compliance: 0%)",
      verdictBody:
        "Extraction diagnostics caught fire briefly—which Ryōshū rated an 8 out of 10. This Mirror synchronization yields brutally fast slash-heavy bursts and zero wasted frames, though LCE cannot guarantee the resulting Identity won't ignore boring tactical briefings.",
      hrMemo:
        "LCE NOTE FROM SINCLAIR: 'She looked at your Mirror file and said \"N.B.A.\" — \"Not Boring At-all.\" I swear that's the highest praise she's given anyone this quarter!'",
      bestSynergy: "sinclair",
      worstSynergy: "honglu",
      metrics: [
        { label: "Mirror Sync Stability", value: 68 },
        { label: "Lethal Decisiveness", value: 98 },
        { label: "E.G.O. Corrosion Risk", value: 91 }
      ]
    },

    meursault: {
      id: "meursault",
      number: "05",
      name: "Meursault",
      epithet: "The Literal Executor of Orders",
      sinAffinity: "Sloth / Pride",
      accentColor: "#5b82bd",
      identityTitle: "[000] Zero-Deviation Executor",
      egoRisk: "HE",
      egoTitle: "Blinding Noon — Unmoved Pillar",
      corrosionWarning: "CORROSION RISK (-45 SP): Subject interprets figurative Manager idioms with catastrophic, building-leveling literalism.",
      extractionTier: "Uptie IV Standard · Zero Drift Detected",
      quote: "“Extraction parameters verified. State the directive for this Identity.”",
      fullImage: "https://static.wikia.nocookie.net/limbuscompany/images/3/36/LCB_Sinner_Meursault_Full.png/revision/latest?cb=20230325001935",
      idPhoto: "https://static.wikia.nocookie.net/limbuscompany/images/1/11/LCB_Sinner_Meursault.png/revision/latest?cb=20230310193810",
      profileImage: "https://static.wikia.nocookie.net/limbuscompany/images/d/d5/LCB_Sinner_Meursault_Profile.png/revision/latest?cb=20230309063307",
      iconImage: "https://static.wikia.nocookie.net/limbuscompany/images/1/13/Meursault_Icon.png/revision/latest?cb=20230310043754",
      personality:
        "Radically grounded, emotionally minimalist, and impervious to collective panic. While everyone else drowns in melodrama, your psyche filters reality down to exact, verifiable facts and executes the task without a single wasted motion.",
      verdictStamp: "ZERO DEVIATION",
      verdictHeadline: "LCE Verdict: Textbook Mirror Compliance — Immovable Tank Archetype",
      verdictBody:
        "The Mirror Engine produced a completely flat, rock-steady sine wave—our engineers had never seen a graph that straight. Whoever equips this Identity or E.G.O. becomes an unshakeable wall capable of shrugging off eldritch dread simply by declining to be impressed by it.",
      hrMemo:
        "LCE NOTE FROM MEURSAULT: 'The Mirror transfer lasted 3.4 seconds. The cabin temperature dropped by 1.2 degrees. The Identity functions as specified.'",
      bestSynergy: "ishmael",
      worstSynergy: "don",
      metrics: [
        { label: "Mirror Sync Stability", value: 100 },
        { label: "Unflappable Objectivity", value: 99 },
        { label: "E.G.O. Corrosion Risk", value: 9 }
      ]
    },

    honglu: {
      id: "honglu",
      number: "06",
      name: "Hong Lu",
      epithet: "The Blissfully Sheltered Heir",
      sinAffinity: "Lust / Gluttony",
      accentColor: "#53c4c9",
      identityTitle: "[000] Jade-Eyed Illusionist",
      egoRisk: "HE",
      egoTitle: "Porcelain Banquet of Calamity",
      corrosionWarning: "CORROSION RISK (-45 SP): Subject smiles gently while casually rearranging the battlefield like an ornate family garden.",
      extractionTier: "Uptie IV · High Coin-Flip Variance · Surprisingly Deadly",
      quote: "“Oh my—what a fascinating Mirror World! Shall we see what this Identity can do?”",
      fullImage: "https://static.wikia.nocookie.net/limbuscompany/images/1/1a/LCB_Sinner_Hong_Lu_Full.png/revision/latest?cb=20230325001935",
      idPhoto: "https://static.wikia.nocookie.net/limbuscompany/images/9/94/LCB_Sinner_Hong_Lu.png/revision/latest?cb=20230310193739",
      profileImage: "https://static.wikia.nocookie.net/limbuscompany/images/9/90/LCB_Sinner_Hong_Lu_Profile.png/revision/latest?cb=20230309053254",
      iconImage: "https://static.wikia.nocookie.net/limbuscompany/images/2/23/Hong_Lu_Icon.png/revision/latest?cb=20230310043820",
      personality:
        "Serenely detached, effortlessly disarming, and able to meet utter absurdity with an unbothered smile. Beneath that breezy composure lives a quietly perceptive observer who understands far more about people's illusions than anyone gives you credit for.",
      verdictStamp: "SERENELY UNHINGED",
      verdictHeadline: "LCE Verdict: Deceptively Graceful Multi-Coin Powerhouse",
      verdictBody:
        "LCE sensors registered zero heart-rate spikes during extraction—even while the Mirror pod sparked violet. This Identity/E.G.O. glides straight through horrifying anomalies with effortless poise, baffling enemies who expect their victims to at least look mildly stressed.",
      hrMemo:
        "LCE NOTE FROM HEATHCLIFF: 'Terrific—another posh Mirror reflection grinning like we're at afternoon tea while the alarms are blaring.'",
      bestSynergy: "rodion",
      worstSynergy: "heathcliff",
      metrics: [
        { label: "Mirror Sync Stability", value: 88 },
        { label: "Unbothered Poise", value: 97 },
        { label: "E.G.O. Corrosion Risk", value: 37 }
      ]
    },

    heathcliff: {
      id: "heathcliff",
      number: "07",
      name: "Heathcliff",
      epithet: "The Volatile Battering Ram",
      sinAffinity: "Wrath / Envy",
      accentColor: "#8c6bc4",
      identityTitle: "[000] Stormfront Debt Collector",
      egoRisk: "WAW",
      egoTitle: "Mourning Thunder — Unburied Vow",
      corrosionWarning: "CORROSION RISK (-45 SP): Subject shatters both enemy guards and nearby corporate drywall (Mephistopheles repair deposit forfeited).",
      extractionTier: "Uptie IV · Counter-Heavy Bruiser · High Volatile Power",
      quote: "“Mirror World or not, if I'm wearin' this scrap of soul, nobody's touchin' my side.”",
      fullImage: "https://static.wikia.nocookie.net/limbuscompany/images/4/46/LCB_Sinner_Heathcliff_Full.png/revision/latest?cb=20230325001935",
      idPhoto: "https://static.wikia.nocookie.net/limbuscompany/images/7/77/LCB_Sinner_Heathcliff.png/revision/latest?cb=20230309183656",
      profileImage: "https://static.wikia.nocookie.net/limbuscompany/images/2/29/LCB_Sinner_Heathcliff_Profile.png/revision/latest?cb=20230309063337",
      iconImage: "https://static.wikia.nocookie.net/limbuscompany/images/b/b1/Heathcliff_Icon.png/revision/latest?cb=20230310043842",
      personality:
        "Fiercely protective, blunt to the bone, and immune to fake status games. You carry raw pride and a thunderstorm's worth of unfinished resolve—quick to bristle at disrespect, yet willing to walk straight through hell for the people who genuinely matter to you.",
      verdictStamp: "POD GLASS CRACKED",
      verdictHeadline: "LCE Verdict: Explosive Wrath Resonance — Reinforce Extraction Chamber",
      verdictBody:
        "The Mirror pod suffered minor structural dents before sync even hit 80%. This Identity/E.G.O. thrives when the odds look ugly, converting bruised pride and sheer stubbornness into devastating blunt counters that leave smug opponents rethinking their career choices.",
      hrMemo:
        "LCE NOTE FROM VERGILIUS: 'Budget for replacement Mirror glass has been tripled. Keep this Identity well away from Hong Lu's deployment slot.'",
      bestSynergy: "ishmael",
      worstSynergy: "honglu",
      metrics: [
        { label: "Mirror Sync Stability", value: 64 },
        { label: "Stormfront Resolve", value: 97 },
        { label: "E.G.O. Corrosion Risk", value: 94 }
      ]
    },

    ishmael: {
      id: "ishmael",
      number: "08",
      name: "Ishmael",
      epithet: "The Overprepared Pragmatist",
      sinAffinity: "Gloom / Wrath",
      accentColor: "#e67e3b",
      identityTitle: "[000] Iron-Compass Navigator",
      egoRisk: "WAW",
      egoTitle: "Obsession's Harpoon — Blind Horizon",
      corrosionWarning: "CORROSION RISK (-45 SP): Subject locks onto a single target or unfinished task and refuses rest, mercy, or retreat until it sinks.",
      extractionTier: "Uptie IV · High Clash Reliability · Anti-Chaos Passive",
      quote: "“At least this Mirror Identity comes with a compass and someone who checks the charts.”",
      fullImage: "https://static.wikia.nocookie.net/limbuscompany/images/2/21/LCB_Sinner_Ishmael_Full.png/revision/latest?cb=20230325001936",
      idPhoto: "https://static.wikia.nocookie.net/limbuscompany/images/8/81/LCB_Sinner_Ishmael.png/revision/latest?cb=20230309183548",
      profileImage: "https://static.wikia.nocookie.net/limbuscompany/images/9/9b/LCB_Sinner_Ishmael_Profile.png/revision/latest?cb=20230309063416",
      iconImage: "https://static.wikia.nocookie.net/limbuscompany/images/c/ca/Ishmael_Icon.png/revision/latest?cb=20230310043907",
      personality:
        "Razor-pragmatic, hyper-vigilant, and fiercely driven once you lock onto a horizon. You despise reckless improvisation, quietly carry the logistics others ignore, and possess a relentless inner compass that refuses to fold under impossible pressure.",
      verdictStamp: "COURSE LOCKED",
      verdictHeadline: "LCE Verdict: Dependable Anchor Identity (Warning: Intense Tunnel Vision)",
      verdictBody:
        "One of the few extractions that actually read its own safety waiver before stepping out of the Mirror. Expect ultra-consistent clash wins and clinical crisis management—just don't let Sanity dip too low, or hyper-focus turns into an unstoppable one-track vendetta.",
      hrMemo:
        "LCE NOTE FROM DANTE: '<Tick-Tock: Thank goodness—an extraction that actually checks our supplies and tells me when the rest of the squad is doing something suicidal.>'",
      bestSynergy: "meursault",
      worstSynergy: "heathcliff",
      metrics: [
        { label: "Mirror Sync Stability", value: 91 },
        { label: "Obsessive Lock-On", value: 96 },
        { label: "E.G.O. Corrosion Risk", value: 41 }
      ]
    },

    rodion: {
      id: "rodion",
      number: "09",
      name: "Rodion",
      epithet: "The High-Rolling Heart of the Bus",
      sinAffinity: "Gluttony / Pride",
      accentColor: "#c44560",
      identityTitle: "[000] Velvet-Stakes High Roller",
      egoRisk: "HE",
      egoTitle: "Gilded Frost — Unpaid Wager",
      corrosionWarning: "CORROSION RISK (-45 SP): Subject bets LCB's entire Enkephalin reserve on an all-or-nothing heads flip—and stares coldly until it lands.",
      extractionTier: "Uptie IV · High-Stakes Coin Burst · Morale Aura",
      quote: "“Ooh, a brand-new Mirror Identity? Let's take it for a spin and raise the stakes!”",
      fullImage: "https://static.wikia.nocookie.net/limbuscompany/images/7/74/LCB_Sinner_Rodion_Full.png/revision/latest?cb=20230325001932",
      idPhoto: "https://static.wikia.nocookie.net/limbuscompany/images/3/32/LCB_Sinner_Rodion.png/revision/latest?cb=20230310193833",
      profileImage: "https://static.wikia.nocookie.net/limbuscompany/images/4/48/LCB_Sinner_Rodion_Profile.png/revision/latest?cb=20230309063521",
      iconImage: "https://static.wikia.nocookie.net/limbuscompany/images/a/a7/Rodion_Icon.png/revision/latest?cb=20230310044118",
      personality:
        "Warm, charismatic, and magnetically drawn to high stakes and meaningful moments. You wrap deep ambition—and quieter doubts about whether you're truly 'special'—inside generous humor, bold gambles, and fierce loyalty to the people at your table.",
      verdictStamp: "ALL-IN WAGER",
      verdictHeadline: "LCE Verdict: High-Impact Gluttony Kit (Accounting Put a Hold on Your Card)",
      verdictBody:
        "Extraction probability spiked the moment you stopped playing it safe. This Mirror Identity/E.G.O. brings massive heavy-hitting swings and infectious team-wide morale boosts—even if LCB Accounting insists on auditing the suspiciously lavish dinner tab attached to the Threadspin receipt.",
      hrMemo:
        "LCE NOTE FROM ACCOUNTING: 'Please stop funding Uptie IV promotions via District 10 back-alley poker winnings.'",
      bestSynergy: "gregor",
      worstSynergy: "outis",
      metrics: [
        { label: "Mirror Sync Stability", value: 82 },
        { label: "High-Roller Grit", value: 98 },
        { label: "E.G.O. Corrosion Risk", value: 58 }
      ]
    },

    sinclair: {
      id: "sinclair",
      number: "11",
      name: "Sinclair",
      epithet: "The Anxious Pendulum",
      sinAffinity: "Envy / Wrath",
      accentColor: "#a9c458",
      identityTitle: "[000] Fractured Pendulum Vanguard",
      egoRisk: "WAW",
      egoTitle: "Wax-Sealed Awakening",
      corrosionWarning: "CORROSION RISK (-45 SP): Polite restraint shatters completely—negative coin power skyrockets to apocalyptic levels.",
      extractionTier: "Uptie IV · Negative-Coin Specialist · High Ceiling",
      quote: "“W-Wait, the Mirror locked onto this wavelength?! I—I won't waste this power!”",
      fullImage: "https://static.wikia.nocookie.net/limbuscompany/images/a/ab/LCB_Sinner_Sinclair_Full.png/revision/latest?cb=20230325001933",
      idPhoto: "https://static.wikia.nocookie.net/limbuscompany/images/f/f2/LCB_Sinner_Sinclair.png/revision/latest?cb=20230318012203",
      profileImage: "https://static.wikia.nocookie.net/limbuscompany/images/e/ec/LCB_Sinner_Sinclair_Profile.png/revision/latest?cb=20230309063628",
      iconImage: "https://static.wikia.nocookie.net/limbuscompany/images/4/4e/Sinclair_Icon.png/revision/latest?cb=20230310044135",
      personality:
        "Conscientious, hyper-empathetic, and torn between wanting peace and harboring a white-hot fury against cruelty. People underestimate your quiet hesitation—right up until a moral line breaks and your latent intensity catches the entire room off guard.",
      verdictStamp: "NEGATIVE COIN ALERT",
      verdictHeadline: "LCE Verdict: Deceptively Gentle Exterior — Catastrophic Low-SP Spike",
      verdictBody:
        "Our sensors initially read this extraction as polite, nervous, and harmless—until Sanity dipped and damage numbers tripled overnight. Just like Sinclair's strongest Identities, your Mirror wavelength swings like a pendulum between earnest restraint and jaw-dropping clutch fury.",
      hrMemo:
        "LCE NOTE FROM RYŌSHŪ: 'S.P.I.K.E. — Surprisingly Potent Intensity, Kid. Excellent.'",
      bestSynergy: "ryoshu",
      worstSynergy: "outis",
      metrics: [
        { label: "Mirror Sync Stability", value: 71 },
        { label: "Latent Awakening Spike", value: 96 },
        { label: "E.G.O. Corrosion Risk", value: 84 }
      ]
    },

    outis: {
      id: "outis",
      number: "12",
      name: "Outis",
      epithet: "The Ruthlessly Sycophantic Tactician",
      sinAffinity: "Pride / Sloth",
      accentColor: "#6d8f66",
      identityTitle: "[000] Classified Strategist of the Long March",
      egoRisk: "HE",
      egoTitle: "Hollow Horse — Unforgiven Orders",
      corrosionWarning: "CORROSION RISK (-45 SP): Subject assumes unilateral command of the bus, redacts mission transcripts, and issues ruthless flanking drills.",
      extractionTier: "Uptie IV · Tactical Commander · 7 Pages Redacted",
      quote: "“A peerless extraction, Executive Manager! This Identity shall secure total victory!”",
      fullImage: "https://static.wikia.nocookie.net/limbuscompany/images/3/32/LCB_Sinner_Outis_Full.png/revision/latest?cb=20230325001935",
      idPhoto: "https://static.wikia.nocookie.net/limbuscompany/images/3/37/LCB_Sinner_Outis.png/revision/latest?cb=20230310193822",
      profileImage: "https://static.wikia.nocookie.net/limbuscompany/images/a/a1/LCB_Sinner_Outis_Profile.png/revision/latest?cb=20230309063733",
      iconImage: "https://static.wikia.nocookie.net/limbuscompany/images/1/17/Outis_Icon.png/revision/latest?cb=20230310044149",
      personality:
        "Disciplined, shrewd, and perpetually calculating three turns ahead on the tactical board. You respect decisive execution, despise sloppy improvisation, and guard your real history behind immaculate professionalism and relentless mission focus.",
      verdictStamp: "FILE REDACTED",
      verdictHeadline: "LCE Verdict: Hyper-Efficient Commander Extraction (Past Clearance: Classified)",
      verdictBody:
        "Half the Mirror World origin log came back inked out in solid black bars—which LCE considers a promising sign of veteran utility. This Identity/E.G.O. dominates clash control and punishes disorganized targets, while aggressively complimenting upper management between strikes.",
      hrMemo:
        "LCE NOTE FROM BACKGROUND AUDIT: 'We attempted to trace the Mirror World this Identity came from. Our terminal replied [ACCESS DENIED]. Deploy anyway.'",
      bestSynergy: "meursault",
      worstSynergy: "rodion",
      metrics: [
        { label: "Mirror Sync Stability", value: 93 },
        { label: "Tactical Ruthlessness", value: 97 },
        { label: "E.G.O. Corrosion Risk", value: 34 }
      ]
    },

    gregor: {
      id: "gregor",
      number: "13",
      name: "Gregor",
      epithet: "The Exhausted Veteran Survivor",
      sinAffinity: "Sloth / Gluttony",
      accentColor: "#a67c52",
      identityTitle: "[000] Shell-Scarred Rearguard",
      egoRisk: "TETH",
      egoTitle: "Residual Metamorphosis",
      corrosionWarning: "CORROSION RISK (-45 SP): Subject exhales wearily, mutates just enough to terrify HR, and keeps holding the front line anyway.",
      extractionTier: "Uptie IV · Self-Sustain Survivor · Veteran Grit",
      quote: "“Look, I didn't ask to pull another Mirror Identity—but hey, at least we're still standing.”",
      fullImage: "https://static.wikia.nocookie.net/limbuscompany/images/a/a2/LCB_Sinner_Gregor_Full.png/revision/latest?cb=20230325001935",
      idPhoto: "https://static.wikia.nocookie.net/limbuscompany/images/6/6c/LCB_Sinner_Gregor.png/revision/latest?cb=20230310193714",
      profileImage: "https://static.wikia.nocookie.net/limbuscompany/images/2/2a/LCB_Sinner_Gregor_Profile.png/revision/latest?cb=20230309063745",
      iconImage: "https://static.wikia.nocookie.net/limbuscompany/images/a/ad/Gregor_Icon.png/revision/latest?cb=20230310044208",
      personality:
        "Self-deprecating, quietly resilient, and grounded in hard-earned empathy. You don't chase flashy titles or grand myths—you crack a dry joke to cut the dread, absorb the hits so rookies don't have to, and somehow keep clocking in intact.",
      verdictStamp: "SURVIVOR GRADE",
      verdictHeadline: "LCE Verdict: Unkillable Sustainer Identity (Chronic Fatigue Included)",
      verdictBody:
        "Even when the Mirror Engine flickered, this extraction simply shrugged and stepped out ready for the shift. Expect rugged self-healing passives, reliable clutch survivability, and a mild aura of weary older-sibling reassurance that stops the rest of the team from snapping.",
      hrMemo:
        "LCE NOTE FROM HR WELLNESS: 'Extraction exhibits unusually high endurance and a persistent phantom scent of cheap tobacco. Pablo rated it 10/10.'",
      bestSynergy: "rodion",
      worstSynergy: "outis",
      metrics: [
        { label: "Mirror Sync Stability", value: 90 },
        { label: "Hard-Earned Endurance", value: 99 },
        { label: "E.G.O. Corrosion Risk", value: 26 }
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
      hrNote: "Final Check: Signing below authorizes LCE to extract your Mirror Identity or E.G.O. without royalties.",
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
