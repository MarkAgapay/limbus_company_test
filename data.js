/**
 * Limbus Company Sinner Compatibility Test: Lore, Dossiers, Assets & Quiz Matrix
 * Unofficial Management Evaluation Form 13-B (LCE / LCB Department)
 */

window.LIMBUS_DATA = {
  brandAssets: {
    logo: "https://static.wikia.nocookie.net/limbuscompany/images/e/e6/Site-logo.png/revision/latest?cb=20231107040937",
    logoFallback: "https://limbuscompany.wiki.gg/images/Limbus_Company_Logo.png?9d81e0",
    mephistophelesSide: "https://limbuscompany.wiki.gg/images/Mephistopheles_Side.png?d576d6",
    mephistophelesSideFallback: "https://static.wikia.nocookie.net/limbuscompany/images/7/71/Mephistophelese_side_view_TGS.png/revision/latest?cb=20231206223834",
    heroBg: "https://limbuscompany.wiki.gg/images/Battle_A_Dark_Forest_BG.png?e46b19",
    heroBgFallback: "https://limbuscompany.wiki.gg/images/Battle_A_Dark_Forest_BG.png?e46b19"
  },

  /**
   * One iconic Battle Background from every Canto (Prologue + Cantos I to X)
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
   * All 12 Playable LCB Sinners: Mirror Identity & E.G.O. Extraction Dossiers
   * (Canonical numbering: No. 01 to 09, 11 to 13; No. 10 is Dante)
   */
  sinners: {
    yisang: {
      id: "yisang",
      number: "01",
      name: "Yi Sang",
      epithet: "Bearer of Broken Wings",
      sinAffinity: "Gloom / Sloth",
      accentColor: "#9eb3c2",
      identityTitle: "[000] Glass-Wing Mirror Archivist",
      egoRisk: "HE",
      egoTitle: "Fracture of the Ideal",
      corrosionWarning: "CORROSION RISK (-45 SP): Subject recites mournful couplets at reflective surfaces until physically carried back to Mephistopheles.",
      extractionTier: "Low Sanity Drain · Reflective Mirror Sync",
      quote: "“Whether I wear thy reflection or thou wearest mine... the mirror shows something ideal.”",
      fullImage: "https://static.wikia.nocookie.net/limbuscompany/images/9/9c/LCB_Sinner_Yi_Sang_Full.png/revision/latest?cb=20230325001933",
      idPhoto: "https://static.wikia.nocookie.net/limbuscompany/images/e/e9/LCB_Sinner_Yi_Sang.png/revision/latest?cb=20240712085907",
      profileImage: "https://static.wikia.nocookie.net/limbuscompany/images/2/2e/LCB_Sinner_Yi_Sang_Profile.png/revision/latest?cb=20230310001735",
      iconImage: "https://static.wikia.nocookie.net/limbuscompany/images/a/a2/Yi_Sang_Icon.png/revision/latest?cb=20230310043522",
      standingSprite: "https://static.wikia.nocookie.net/limbuscompany/images/0/0d/Yi_Sang_StandingSprite.png/revision/latest?cb=20230602112011",
      standingSpriteFallback: "https://limbuscompany.wiki.gg/images/Yi_Sang_StandingSprite.png?192697",
      idleGif: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Yi_Sang_Idle_Animation.gif?7add9e",
      idleSprite: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Yi_Sang_Idle_Sprite.png?990cf9",
      voicelines: {
        extract: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Yi_Sang_Get.wav?8ba6cb",
        chat: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Yi_Sang_Chat_1.wav?ef6193",
        victory: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Yi_Sang_Clear_EX.wav?3a0de2",
        weakest: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Yi_Sang_Defeat.wav?1831b4"
      },
      personality:
        "Yi Sang is a quiet, poetic thinker who once invented Mirror technology and now views the City through a calm, melancholic lens. Beneath his reserved tone and gentle eccentricity is a deeply sincere mind that treasures genuine connection and refuses to let numbness erase his ideals.",
      verdictStamp: "IDEAL MATCH",
      verdictHeadline: "Quietly Intrigued and Sincerely Welcoming",
      verdictBody:
        "Yi Sang would study your Mirror match with gentle fascination rather than alarm, pleased to find a mind that shares his stillness and quiet resolve. Whether you step into his Identity or share an E.G.O., he would treat the bond respectfully and ask if you also find the silence strangely comforting.",
      hrMemo:
        "YI SANG: \"To share a reflection with one of like mind is no small comfort. Pray handle my wings with care, as I shall thine.\"",
      weakestSyncLine:
        "\"Our reflections scarcely overlap at all. Still, a quiet nod across the mirror is pleasant enough.\"",
      interactions: {
        action: "Tilts his head toward the faint shimmer of the Mirror, fingers resting lightly over his coat lapel.",
        modeLines: {
          CANDIDATE_WEARS_SINNER:
            "\"To share a reflection with one of like mind is no small comfort. Pray handle my wings with care, as I shall thine.\"",
          SINNER_WEARS_CANDIDATE:
            "\"How wondrous... to walk a mile wearing thy reflection instead of mine. Thy quiet habits sit far more gently upon my shoulders than I expected.\"",
          CANDIDATE_MANIFESTS_SINNER:
            "\"Thou hast drawn forth the glass itself as an E.G.O. Should the shards grow too sharp against thy mind, breathe slowly and look beyond the reflection.\"",
          SINNER_MANIFESTS_CANDIDATE:
            "\"Mephistopheles hath woven thy resolve directly into an E.G.O. around me. It feels strangely luminous... truly, this is ideal.\""
        },
        combatPrompt: "Ask for field advice",
        combatAction: "Traces a quiet line in the air as faint mirror fragments catch the cabin light.",
        combatReply:
          "\"Do not rush to strike merely because the clamor grows loud. Watch the spaces between movements; every foe reveals a fracture when thou remainest still enough to see it.\"",
        cabinPrompt: "Sit together on the bus",
        cabinAction: "Gestures softly toward the empty window seat beside him, already half lost in thought.",
        cabinReply:
          "\"Should the others grow overly boisterous, thou art welcome to share this window. We need not speak at all, though I would not mind hearing what thou thinkest of the passing clouds.\"",
        weakestAction: "Gazes calmly at the readout, blinks once, and offers a polite, faintly wistful bow.",
        weakestReason: "Your instincts lean far away from his still, inward looking melancholy.",
        weakestFollowupPrompt: "Ask if he minds",
        weakestFollowupAction: "A small, genuine smile touches the corner of his mouth.",
        weakestFollowupLine:
          "\"Not in the slightest. A mirror that only shows familiar shapes grows dull; differing minds keep the bus from drifting into stillness.\""
      }
    },

    faust: {
      id: "faust",
      number: "02",
      name: "Faust",
      epithet: "Voice of the Gesellschaft",
      sinAffinity: "Pride / Gloom",
      accentColor: "#d6cfe0",
      identityTitle: "[000] Gesellschaft Resonance Proxy",
      egoRisk: "WAW",
      egoTitle: "Omniscient Chalkboard",
      corrosionWarning: "CORROSION RISK (-45 SP): Subject speaks exclusively in clinical third-person critiques that inflict -30 SP on allies.",
      extractionTier: "Gesellschaft Channel Active · High Stability",
      quote: "“Faust knew this extraction outcome before the pod door unsealed.”",
      fullImage: "https://static.wikia.nocookie.net/limbuscompany/images/9/9b/LCB_Sinner_Faust_Full.png/revision/latest?cb=20230325001935",
      idPhoto: "https://static.wikia.nocookie.net/limbuscompany/images/a/a8/LCB_Sinner_Faust.png/revision/latest?cb=20230314110407",
      profileImage: "https://static.wikia.nocookie.net/limbuscompany/images/5/51/LCB_Sinner_Faust_Profile.png/revision/latest?cb=20230309063034",
      iconImage: "https://static.wikia.nocookie.net/limbuscompany/images/d/dd/Faust_Icon.png/revision/latest?cb=20230310043601",
      standingSprite: "https://static.wikia.nocookie.net/limbuscompany/images/9/99/Faust_StandingSprite.png/revision/latest?cb=20230228035212",
      standingSpriteFallback: "https://limbuscompany.wiki.gg/images/Faust_StandingSprite.png?92a087",
      idleGif: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Faust_Idle_Animation.gif?478cdc",
      idleSprite: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Faust_Idle_Sprite.png?184d9a",
      voicelines: {
        extract: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Faust_Get.wav?8002d9",
        chat: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Faust_Chat_1.wav?850d47",
        victory: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Faust_Clear_EX.wav?dfbd6a",
        weakest: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Faust_Defeat.wav?c58f84"
      },
      personality:
        "Faust is a brilliant, composed genius who designed Mephistopheles and speaks in detached third-person certainty. Cool, analytical, and subtly smug, she treats chaos like a solvable equation while keeping her true motives neatly guarded behind a calm exterior.",
      verdictStamp: "OUTCOME KNOWN",
      verdictHeadline: "Coolly Approving (and Already Three Steps Ahead)",
      verdictBody:
        "Faust would not look remotely surprised by your match; she would simply tilt her head and note that your analytical habits fit her Mirror wavelength cleanly. As an Identity or E.G.O. candidate, you earn a rare, understated nod of respect, though she will still refuse to tell you everything she knows.",
      hrMemo:
        "FAUST: \"An unexpectedly tidy resonance. Faust approves of this pairing, provided you do not attempt to ask follow-up questions.\"",
      weakestSyncLine:
        "\"Zero overlap detected. Faust strongly recommends you stay away from her Mirror controls, for everyone's sake.\"",
      interactions: {
        action: "Reviews the telemetry slate with calm precision, not a single hair out of place.",
        modeLines: {
          CANDIDATE_WEARS_SINNER:
            "\"An unexpectedly tidy resonance. Faust approves of this pairing, provided you do not attempt to ask unnecessary questions.\"",
          SINNER_WEARS_CANDIDATE:
            "\"Intriguing. Extracting your Identity yielded remarkably clean cognitive pathways. Faust finds your worldview efficient, if occasionally sentimental.\"",
          CANDIDATE_MANIFESTS_SINNER:
            "\"Manifesting Faust's E.G.O. requires composure above standard limits. Keep your calculations steady; the Gesellschaft is observing with mild interest.\"",
          SINNER_MANIFESTS_CANDIDATE:
            "\"Faust did not expect Mephistopheles to crystallize your psyche into an E.G.O. of this caliber. Naturally, Faust has already mastered its parameters.\""
        },
        combatPrompt: "Ask for tactical guidance",
        combatAction: "Closes the clipboard with a crisp snap and meets your gaze evenly.",
        combatReply:
          "\"Panic is merely poor arithmetic. Identify the decisive clash, ignore theatrical distractions, and allow the others to absorb the noise while you finish the equation.\"",
        cabinPrompt: "Ask about Mephistopheles",
        cabinAction: "Glances toward the humming engine compartment with quiet, unmistakable pride.",
        cabinReply:
          "\"You may observe the cabin systems from a respectful distance. Touching the dials without authorization remains prohibited, though Faust may permit you to pour the tea.\"",
        weakestAction: "Sets the file down neatly without looking up, radiating serene disapproval.",
        weakestReason: "Your spontaneous choices clashed sharply with her calculated detachment.",
        weakestFollowupPrompt: "Defend your instincts",
        weakestFollowupAction: "Tilts her head a fraction of an inch with a faint, unreadable smirk.",
        weakestFollowupLine:
          "\"Unpredictable variables do have occasional utility on the battlefield. Just kindly conduct your improvising at least three meters away from the engine.\""
      }
    },

    don: {
      id: "don",
      number: "03",
      name: "Don Quixote",
      epithet: "Dreamer of the Impossible",
      sinAffinity: "Lust / Wrath",
      accentColor: "#f2c14e",
      identityTitle: "[000] Unyielding Lantern Errant",
      egoRisk: "WAW",
      egoTitle: "Impossible Dream: Lance of Dawn",
      corrosionWarning: "CORROSION RISK (-45 SP): Subject declares the nearest corporate skyscraper a wicked giant and charges at Mach 1.",
      extractionTier: "High Momentum · Zero Indoor Voice",
      quote: "“BEHOLD!! MIRROR RESONANCE HATH FORGED AN IDENTITY MOST VALIANT!”",
      fullImage: "https://static.wikia.nocookie.net/limbuscompany/images/2/2c/LCB_Sinner_Don_Quixote_Full.png/revision/latest?cb=20230325001935",
      idPhoto: "https://static.wikia.nocookie.net/limbuscompany/images/5/55/LCB_Sinner_Don_Quixote.png/revision/latest?cb=20230310193701",
      profileImage: "https://static.wikia.nocookie.net/limbuscompany/images/9/9e/LCB_Sinner_Don_Quixote_Profile.png/revision/latest?cb=20230309063117",
      iconImage: "https://static.wikia.nocookie.net/limbuscompany/images/a/a2/Don_Quixote_Icon.png/revision/latest?cb=20230310043648",
      standingSprite: "https://static.wikia.nocookie.net/limbuscompany/images/5/50/Don_Quixote_StandingSprite.png/revision/latest?cb=20230228040804",
      standingSpriteFallback: "https://limbuscompany.wiki.gg/images/Don_Quixote_StandingSprite.png?33af39",
      idleGif: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Don_Quixote_Idle_Animation.gif?90f83c",
      idleSprite: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Don_Quixote_Idle_Sprite.png?879f2e",
      voicelines: {
        extract: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Don_Quixote_Get.wav?328ca5",
        chat: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Don_Quixote_Chat_1.wav?ee8524",
        victory: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Don_Quixote_Clear_EX.wav?9d7ad6",
        weakest: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Don_Quixote_Defeat.wav?5b60db"
      },
      personality:
        "Don Quixote is explosively passionate, theatrical, and fiercely devoted to justice and heroic Fixer ideals. Loud and reckless on the surface, she carries an unbreakable conviction that refuses to surrender to the City's cynicism.",
      verdictStamp: "VALIANT SYNC",
      verdictHeadline: "Overjoyed Beyond All Safe Decibel Limits",
      verdictBody:
        "Don Quixote would burst out of her seat cheering the moment your match appeared, immediately declaring you a kindred champion of justice. If you share her Identity or E.G.O., expect enthusiastic dramatic poses, unsolicited Fixer trivia, and an unstoppable urge to charge headfirst at bullies.",
      hrMemo:
        "DON QUIXOTE: \"HUZZAH!! A SOUL OF TRUE NOBLE FIRE! Together our Identity shall shine like the grandest Fixer tales of old!\"",
      weakestSyncLine:
        "\"WHAT?! Thou sharest no heroic wavelength with mine?! Worry not, citizen, I shall still defend thy honor from afar!\"",
      interactions: {
        action: "Leaps straight out of her seat, eyes sparkling as she raises her lance toward the bus ceiling.",
        modeLines: {
          CANDIDATE_WEARS_SINNER:
            "\"HUZZAH!! A SOUL OF TRUE NOBLE FIRE! Together our Identity shall shine like the grandest Fixer tales of old!\"",
          SINNER_WEARS_CANDIDATE:
            "\"OH, MOST MARVELOUS MIRACLE! To don THY gallant Identity and stride forth in thy boots! Pray tell, dost thou possess a signature battle cry I must memorize?!\"",
          CANDIDATE_MANIFESTS_SINNER:
            "\"BEHOLD!! Thou hast awakened mine very E.G.O.! Raise thy shining lance high and fear neither towering giants nor Vergilius's ominous glaring!\"",
          SINNER_MANIFESTS_CANDIDATE:
            "\"BY THE RED MIST'S GLORY! Thine own spirit hath forged an E.G.O. right into mine hands! I swear upon every badge on my coat to wield it with utmost valor!\""
        },
        combatPrompt: "Ask for heroic battle tips",
        combatAction: "Strikes a dramatic pose in the middle of the aisle, narrowly missing Meursault's shoulder.",
        combatReply:
          "\"First, announce thy righteous cause at maximum volume! Second, never falter when charging villainy! Third, should thy footing slip, declare it an intentional acrobatic feint!\"",
        cabinPrompt: "Trade Fixer stories",
        cabinAction: "Produces a stack of slightly crumpled Fixer magazines from nowhere and grins ear to ear.",
        cabinReply:
          "\"Sit right here, comrade! I have sorted my prized Fixer autographs by dramatic cape length, and after dinner we shall choreograph our grand entrance pose!\"",
        weakestAction: "Gasps in theatrical disbelief, clutching her chest before recovering with loud determination.",
        weakestReason: "Your measured answers kept both feet firmly on the ground instead of charging windmills.",
        weakestFollowupPrompt: "Calm her down",
        weakestFollowupAction: "Puffs her cheeks for half a second, then flashes a dazzling thumbs up.",
        weakestFollowupLine:
          "\"AHEM! Very well, every noble quest requires a sensible chronicler back at camp! Thou mayest hold my spare Fixer pins while I vanquish evildoers!\""
      }
    },

    ryoshu: {
      id: "ryoshu",
      number: "04",
      name: "Ryōshū",
      epithet: "Painter of Hell's Screen",
      sinAffinity: "Wrath / Lust",
      accentColor: "#dc3545",
      identityTitle: "[000] Crimson Canvas Executioner",
      egoRisk: "WAW",
      egoTitle: "Four-Letter Masterpiece",
      corrosionWarning: "CORROSION RISK (-45 SP): Subject reduces all verbal communication to terrifying acronyms and aggressively 're-composes' the room.",
      extractionTier: "High Edge · Sinclair Translation Recommended",
      quote: "“A.R.T.: Acceptable Resonance Transfer. Don't make this Identity dull.”",
      fullImage: "https://static.wikia.nocookie.net/limbuscompany/images/e/ef/LCB_Sinner_Ry%C5%8Dsh%C5%AB_Full.png/revision/latest?cb=20230325001933",
      idPhoto: "https://static.wikia.nocookie.net/limbuscompany/images/d/da/LCB_Sinner_Ry%C5%8Dsh%C5%AB.png/revision/latest?cb=20230313183627",
      profileImage: "https://static.wikia.nocookie.net/limbuscompany/images/0/02/LCB_Sinner_Ry%C5%8Dsh%C5%AB_Profile.png/revision/latest?cb=20230309063210",
      iconImage: "https://static.wikia.nocookie.net/limbuscompany/images/f/f9/Ryoshu_Icon.png/revision/latest?cb=20230310043735",
      standingSprite: "https://static.wikia.nocookie.net/limbuscompany/images/1/13/Ryoshu_StandingSprite.png/revision/latest?cb=20230228040836",
      standingSpriteFallback: "https://limbuscompany.wiki.gg/images/Ryoshu_StandingSprite.png?ebe297",
      idleGif: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Ry%C5%8Dsh%C5%AB_Idle_Animation.gif?daac79",
      idleSprite: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Ry%C5%8Dsh%C5%AB_Idle_Sprite.png?744573",
      voicelines: {
        extract: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Ry%C5%8Dsh%C5%AB_Get.wav?484bd9",
        chat: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Ry%C5%8Dsh%C5%AB_Chat_1.wav?12ec14",
        victory: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Ry%C5%8Dsh%C5%AB_Clear_EX.wav?2e9c51",
        weakest: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Ry%C5%8Dsh%C5%AB_Defeat.wav?47539d"
      },
      personality:
        "Ryōshū is fierce, sharp-tongued, and obsessed with her own ruthless sense of aesthetics, speaking in cryptic abbreviations and scorning anything bland or half-hearted. She has zero patience for excuses and respects only bold, decisive action.",
      verdictStamp: "S.A.N.G.R.I.A.",
      verdictHeadline: "Grudgingly Impressed (Which Is Basically High Praise)",
      verdictBody:
        "Ryōshū hates boring people above all else, so matching her as an Identity or E.G.O. candidate earns a rare, razor-thin smirk instead of a threat. She would test your nerve immediately and expect sharp, unapologetic execution with zero hesitation.",
      hrMemo:
        "RYŌSHŪ: \"N.B.A. Not Boring At-all. Don't embarrass my blade if you wear this Identity.\"",
      weakestSyncLine:
        "\"B.O.R.E. Boring, Ordinary, Really Empty. Keep your bland psyche off my Mirror shelf.\"",
      interactions: {
        action: "Flicks ash off her cigarette, narrows her crimson eyes at the readout, and lets out a sharp smirk.",
        modeLines: {
          CANDIDATE_WEARS_SINNER:
            "\"N.B.A. Not Boring At all. Don't embarrass my blade if you wear this Identity.\"",
          SINNER_WEARS_CANDIDATE:
            "\"Hmph. Wearing your skin isn't half bad. Sharp edges under a quiet coat... I can paint something decent with this.\"",
          CANDIDATE_MANIFESTS_SINNER:
            "\"Tch. You pulled my E.G.O. straight out of the brush. Commit to every stroke; half measures ruin the canvas.\"",
          SINNER_MANIFESTS_CANDIDATE:
            "\"Not bad. Your psyche burned cleanly into an E.G.O. on my grip. S.C.A.M. Surprisingly Crisp Artistic Material.\""
        },
        combatPrompt: "Ask about her technique",
        combatAction: "Rests her thumb against the hilt of her odachi, still sheathed, with casual lethality.",
        combatReply:
          "\"Stop overthinking the opener. Find the ugliest line in their stance and cut straight through it until the symmetry sings. Hesitate and you're wallpaper.\"",
        cabinPrompt: "Sit near her on the bus",
        cabinAction: "Leans against the back glass blowing a slow ribbon of smoke toward the ceiling vent.",
        cabinReply:
          "\"Sit where you want, just don't chatter like the loud blonde. If you actually understand my abbreviations without begging the kid to translate, maybe I won't throw you out the window.\"",
        weakestAction: "Glances at your low score for half a second, scoffs, and turns back toward the window.",
        weakestReason: "Your cautious restraint left almost zero common ground with her ruthless aesthetic.",
        weakestFollowupPrompt: "Ask Sinclair to translate",
        weakestFollowupAction: "Blows smoke past her shoulder without even turning her head.",
        weakestFollowupLine:
          "\"S.A.F.E. Soft, Average, Forgettable Existence. Relax... boring types usually live longer anyway.\""
      }
    },

    meursault: {
      id: "meursault",
      number: "05",
      name: "Meursault",
      epithet: "Stranger Beneath the Sun",
      sinAffinity: "Sloth / Pride",
      accentColor: "#5b82bd",
      identityTitle: "[000] Zero-Deviation Executor",
      egoRisk: "HE",
      egoTitle: "Blinding Noon: Unmoved Pillar",
      corrosionWarning: "CORROSION RISK (-45 SP): Subject interprets figurative Manager idioms with catastrophic, building-leveling literalism.",
      extractionTier: "Maximum Stability · Zero Drift",
      quote: "“Extraction parameters verified. State the directive for this Identity.”",
      fullImage: "https://static.wikia.nocookie.net/limbuscompany/images/3/36/LCB_Sinner_Meursault_Full.png/revision/latest?cb=20230325001935",
      idPhoto: "https://static.wikia.nocookie.net/limbuscompany/images/1/11/LCB_Sinner_Meursault.png/revision/latest?cb=20230310193810",
      profileImage: "https://static.wikia.nocookie.net/limbuscompany/images/d/d5/LCB_Sinner_Meursault_Profile.png/revision/latest?cb=20230309063307",
      iconImage: "https://static.wikia.nocookie.net/limbuscompany/images/1/13/Meursault_Icon.png/revision/latest?cb=20230310043754",
      standingSprite: "https://static.wikia.nocookie.net/limbuscompany/images/c/ca/Meursault_StandingSprite.png/revision/latest?cb=20230228040908",
      standingSpriteFallback: "https://limbuscompany.wiki.gg/images/Meursault_StandingSprite.png?4e94f2",
      idleGif: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Meursault_Idle_Animation.gif?7c4e26",
      idleSprite: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Meursault_Idle_Sprite.png?63fdba",
      voicelines: {
        extract: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Meursault_Get.wav?56e0da",
        chat: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Meursault_Chat_1.wav?f6856c",
        victory: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Meursault_Clear_EX.wav?ff9397",
        weakest: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Meursault_Defeat.wav?a5fafc"
      },
      personality:
        "Meursault is radically stoic, literal, and unbothered by drama or panic. He views events strictly as concrete facts, follows clear directives without embellishment, and stays immovable no matter how chaotic the room becomes.",
      verdictStamp: "ZERO DEVIATION",
      verdictHeadline: "Calmly Accepts Without a Single Wasted Word",
      verdictBody:
        "Meursault would look at your test result, give one crisp nod, and treat your shared Identity or E.G.O. as a straightforward operational fact. He appreciates that you do not drown simple decisions in melodrama, and will cooperate with total precision as long as instructions stay clear.",
      hrMemo:
        "MEURSAULT: \"The compatibility rate is sufficient. You do not appear prone to unnecessary panic. This is acceptable.\"",
      weakestSyncLine:
        "\"Our sync rate is negligible. We have nothing in common. I will now return to my seat.\"",
      interactions: {
        action: "Reads the Mirror report from top to bottom at a steady pace, then gives one crisp nod.",
        modeLines: {
          CANDIDATE_WEARS_SINNER:
            "\"The compatibility rate is sufficient. You do not appear prone to unnecessary panic. This is acceptable.\"",
          SINNER_WEARS_CANDIDATE:
            "\"I have extracted your Identity. Your habitual posture is slightly tense, yet your decision tree remains clear. I can operate under these parameters.\"",
          CANDIDATE_MANIFESTS_SINNER:
            "\"You have manifested my E.G.O. Maintain steady breathing and avoid excessive emotional drift. State when you are ready to proceed.\"",
          SINNER_MANIFESTS_CANDIDATE:
            "\"Your psyche has stabilized as an E.G.O. assigned to my frame. Output exceeds baseline projections by 14 percent. I await your directive.\""
        },
        combatPrompt: "Request combat instructions",
        combatAction: "Stands straight with hands folded calmly behind his back, gaze unwavering.",
        combatReply:
          "\"Block the primary impact, step inside their reach, and neutralize the threat directly. Avoid shouting explanations at opponents while swinging.\"",
        cabinPrompt: "Ask what he does off duty",
        cabinAction: "Checks the exact time on the dashboard clock before answering without inflection.",
        cabinReply:
          "\"I sit in row four, observe the road conditions, and conserve energy until the next stop. If you prefer silence during transit, the adjacent seat is unoccupied.\"",
        weakestAction: "Folds the evaluation sheet precisely along the center line and hands it back.",
        weakestReason: "Your expressive instincts diverged sharply from his literal, unmoved temperament.",
        weakestFollowupPrompt: "Ask for a real opinion",
        weakestFollowupAction: "Pauses for exactly two seconds, utterly unbothered.",
        weakestFollowupLine:
          "\"Low compatibility does not imply hostility. It merely indicates we reach the same destination through unrelated methods. That is all.\""
      }
    },

    honglu: {
      id: "honglu",
      number: "06",
      name: "Hong Lu",
      epithet: "Heir of the Red Chamber",
      sinAffinity: "Lust / Gluttony",
      accentColor: "#53c4c9",
      identityTitle: "[000] Jade-Eyed Illusionist",
      egoRisk: "HE",
      egoTitle: "Porcelain Banquet of Calamity",
      corrosionWarning: "CORROSION RISK (-45 SP): Subject smiles gently while casually rearranging the battlefield like an ornate family garden.",
      extractionTier: "Unbothered Poise · Calm Under Chaos",
      quote: "“Oh my, what a fascinating Mirror World! Shall we see what this Identity can do?”",
      fullImage: "https://static.wikia.nocookie.net/limbuscompany/images/1/1a/LCB_Sinner_Hong_Lu_Full.png/revision/latest?cb=20230325001935",
      idPhoto: "https://static.wikia.nocookie.net/limbuscompany/images/9/94/LCB_Sinner_Hong_Lu.png/revision/latest?cb=20230310193739",
      profileImage: "https://static.wikia.nocookie.net/limbuscompany/images/9/90/LCB_Sinner_Hong_Lu_Profile.png/revision/latest?cb=20230309053254",
      iconImage: "https://static.wikia.nocookie.net/limbuscompany/images/2/23/Hong_Lu_Icon.png/revision/latest?cb=20230310043820",
      standingSprite: "https://static.wikia.nocookie.net/limbuscompany/images/3/31/Hong_Lu_StandingSprite.png/revision/latest?cb=20230228041006",
      standingSpriteFallback: "https://limbuscompany.wiki.gg/images/Hong_Lu_StandingSprite.png?a6ee6d",
      idleGif: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Hong_Lu_Idle_Animation.gif?4810c4",
      idleSprite: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Hong_Lu_Idle_Sprite.png?e454c7",
      voicelines: {
        extract: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Hong_Lu_Get.wav?f0b497",
        chat: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Hong_Lu_Chat_1.wav?ecb1d3",
        victory: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Hong_Lu_Clear_EX.wav?b8227b",
        weakest: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Hong_Lu_Defeat.wav?98ed14"
      },
      personality:
        "Hong Lu is an easygoing, sheltered noble heir who greets even the bleakest City chaos with a warm smile and breezy curiosity. Beneath his hilariously out-of-touch charm, however, he is quietly observant and sees right through people's illusions.",
      verdictStamp: "DELIGHTED MATCH",
      verdictHeadline: "Warmly Amused and Eager to See What Happens",
      verdictBody:
        "Hong Lu would beam brightly at the idea of sharing an Identity or E.G.O. with you, treating the whole Mirror extraction like an exciting new pastime. He would gently ask what life in your world is like while staying completely unfazed if things suddenly catch fire.",
      hrMemo:
        "HONG LU: \"Oh, how wonderful! Seeing the world through your eyes sounds ever so lively. Do tell me if my habits feel strange!\"",
      weakestSyncLine:
        "\"Oh my, we didn't match at all! How refreshing! It must be quite cozy thinking so differently from me.\"",
      interactions: {
        action: "Claps his hands lightly with a serene smile, his glowing jade eye sparkling with genuine delight.",
        modeLines: {
          CANDIDATE_WEARS_SINNER:
            "\"Oh, how wonderful! Seeing the world through your eyes sounds ever so lively. Do tell me if my habits feel strange!\"",
          SINNER_WEARS_CANDIDATE:
            "\"My goodness, stepping into your Mirror Identity feels so delightfully down to earth! Is this really how normal folks budget their lunch money? How charming!\"",
          CANDIDATE_MANIFESTS_SINNER:
            "\"Oh my, you brought out my E.G.O. so effortlessly! Try not to let the pretty lights distract you when things start exploding around us, alright?\"",
          SINNER_MANIFESTS_CANDIDATE:
            "\"Hehe, your heart shaped itself into such a lovely E.G.O. for me! Even if the bus catches fire again, I'm sure we'll look graceful handling it.\""
        },
        combatPrompt: "Ask how he stays calm",
        combatAction: "Twirls his guandao with effortless grace as if holding a bamboo parasol.",
        combatReply:
          "\"When everyone starts panicking, their footsteps get terribly clumsy! Just smile, let the first blow glide past, and nudge them gently off balance. Works like a charm.\"",
        cabinPrompt: "Chat during bus stops",
        cabinAction: "Offers you a neatly wrapped candied treat from his sleeve with an airy laugh.",
        cabinReply:
          "\"You simply must show me your favorite street snacks at the next District! My family's chefs never served anything on a wooden skewer, and I hear those taste the best.\"",
        weakestAction: "Tilts his head with a warm, completely unfazed smile as if admiring an unusual teacup.",
        weakestReason: "Your grounded urgency sat miles apart from his breezy, detached poise.",
        weakestFollowupPrompt: "Ask if he's teasing",
        weakestFollowupAction: "Chuckles softly, his expression turning surprisingly sincere for a moment.",
        weakestFollowupLine:
          "\"Oh, not at all! People who actually take life seriously always look so interesting to me. Stay just as you are; the City needs folks who still care.\""
      }
    },

    heathcliff: {
      id: "heathcliff",
      number: "07",
      name: "Heathcliff",
      epithet: "Storm of Wuthering Heights",
      sinAffinity: "Wrath / Envy",
      accentColor: "#8c6bc4",
      identityTitle: "[000] Stormfront Debt Collector",
      egoRisk: "WAW",
      egoTitle: "Mourning Thunder: Unburied Vow",
      corrosionWarning: "CORROSION RISK (-45 SP): Subject shatters both enemy guards and nearby corporate drywall (Mephistopheles repair deposit forfeited).",
      extractionTier: "Volatile Power · Ride-or-Die Grit",
      quote: "“Mirror World or not, if I'm wearin' this scrap of soul, nobody's touchin' my side.”",
      fullImage: "https://static.wikia.nocookie.net/limbuscompany/images/4/46/LCB_Sinner_Heathcliff_Full.png/revision/latest?cb=20230325001935",
      idPhoto: "https://static.wikia.nocookie.net/limbuscompany/images/7/77/LCB_Sinner_Heathcliff.png/revision/latest?cb=20230309183656",
      profileImage: "https://static.wikia.nocookie.net/limbuscompany/images/2/29/LCB_Sinner_Heathcliff_Profile.png/revision/latest?cb=20230309063337",
      iconImage: "https://static.wikia.nocookie.net/limbuscompany/images/b/b1/Heathcliff_Icon.png/revision/latest?cb=20230310043842",
      standingSprite: "https://static.wikia.nocookie.net/limbuscompany/images/2/2c/Heathcliff_StandingSprite.png/revision/latest?cb=20230228041055",
      standingSpriteFallback: "https://limbuscompany.wiki.gg/images/Heathcliff_StandingSprite.png?7bc997",
      idleGif: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Heathcliff_Idle_Animation.gif?f8aa65",
      idleSprite: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Heathcliff_Idle_Sprite.png?465325",
      voicelines: {
        extract: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Heathcliff_Get.wav?6fb23c",
        chat: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Heathcliff_Chat_1.wav?f1c731",
        victory: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Heathcliff_Clear_EX.wav?fd4d24",
        weakest: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Heathcliff_Defeat.wav?2fa1ad"
      },
      personality:
        "Heathcliff is hot-tempered, blunt, and fiercely allergic to smug elitism and fake politeness. Behind the short fuse and bruised pride is someone intensely devoted who will charge headfirst through a storm for the people he refuses to lose.",
      verdictStamp: "RAW RESOLVE",
      verdictHeadline: "Suspicious at First, Then Ride-or-Die",
      verdictBody:
        "Heathcliff would grumble and scowl at the idea of anyone poking around in his head for an Identity or E.G.O., until he realizes you aren't some pretentious snob. Once he sees you've got real grit and don't back down, he'll grudgingly admit you're alright.",
      hrMemo:
        "HEATHCLIFF: \"Tch, fine. Least you don't talk like some posh git. Just don't go pullin' punches if you're usin' my strength.\"",
      weakestSyncLine:
        "\"Good. Last thing I need is some total stranger stomping around in my head anyway. Stay on your side.\"",
      interactions: {
        action: "Scowls at the Mirror readout, taps his bat against his shoulder, then cracks a crooked grin.",
        modeLines: {
          CANDIDATE_WEARS_SINNER:
            "\"Tch, fine. Least you don't talk like some posh git. Just don't go pullin' punches if you're usin' my strength.\"",
          SINNER_WEARS_CANDIDATE:
            "\"Oi, so I'm the one wearin' YOUR Identity? Bloody hell... alright, fair play, you've actually got more spine than half the lot on this bus.\"",
          CANDIDATE_MANIFESTS_SINNER:
            "\"Whoa, hold on... you dragged my whole E.G.O. out? Keep a tight grip on your temper, mate, 'cause once that storm starts it doesn't stop polite.\"",
          SINNER_MANIFESTS_CANDIDATE:
            "\"Well I'll be damned. That weird clock bus turned YOUR grit into an E.G.O. right on my bat. Feels heavy... I like it. Let's go bash some heads.\""
        },
        combatPrompt: "Ask how to hit harder",
        combatAction: "Rolls his shoulders and adjusts the strap of his bat with a fierce glint in his eye.",
        combatReply:
          "\"Forget all the fancy footwork Ishmael harps on about. Plant your boots, don't blink when they swing, and make sure the next hit lands twice as hard as theirs.\"",
        cabinPrompt: "Grab a seat nearby",
        cabinAction: "Kicks his feet off the empty chair next to him and mutters under his breath.",
        cabinReply:
          "\"Alright, sit down if you're gonna stand there loomingly. Don't expect polite teatime chatter, though... maybe we can nick some decent grub off Rodion when she isn't lookin'.\"",
        weakestAction: "Crosses his arms with a loud scoff, glaring sideways at the bottom of the chart.",
        weakestReason: "Your measured composure clashed head on with his raw, stormfront temper.",
        weakestFollowupPrompt: "Push back at him",
        weakestFollowupAction: "Blinks in surprise, then lets out a rough, grudging snort.",
        weakestFollowupLine:
          "\"Hmph... alright, at least you've got the nerve to talk back instead of hidin' behind HR forms. Maybe you're not a total snob after all.\""
      }
    },

    ishmael: {
      id: "ishmael",
      number: "08",
      name: "Ishmael",
      epithet: "Survivor of the Pale Sea",
      sinAffinity: "Gloom / Wrath",
      accentColor: "#e67e3b",
      identityTitle: "[000] Iron-Compass Navigator",
      egoRisk: "WAW",
      egoTitle: "Obsession's Harpoon: Blind Horizon",
      corrosionWarning: "CORROSION RISK (-45 SP): Subject locks onto a single target or unfinished task and refuses rest, mercy, or retreat until it sinks.",
      extractionTier: "High Reliability · Sharp Focus",
      quote: "“At least this Mirror Identity comes with a compass and someone who checks the charts.”",
      fullImage: "https://static.wikia.nocookie.net/limbuscompany/images/2/21/LCB_Sinner_Ishmael_Full.png/revision/latest?cb=20230325001936",
      idPhoto: "https://static.wikia.nocookie.net/limbuscompany/images/8/81/LCB_Sinner_Ishmael.png/revision/latest?cb=20230309183548",
      profileImage: "https://static.wikia.nocookie.net/limbuscompany/images/9/9b/LCB_Sinner_Ishmael_Profile.png/revision/latest?cb=20230309063416",
      iconImage: "https://static.wikia.nocookie.net/limbuscompany/images/c/ca/Ishmael_Icon.png/revision/latest?cb=20230310043907",
      standingSprite: "https://static.wikia.nocookie.net/limbuscompany/images/b/bb/Ishmael_StandingSprite.png/revision/latest?cb=20230228041151",
      standingSpriteFallback: "https://limbuscompany.wiki.gg/images/Ishmael_StandingSprite.png?aa5486",
      idleGif: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Ishmael_Idle_Animation.gif?f542e0",
      idleSprite: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Ishmael_Idle_Sprite.png?409e71",
      voicelines: {
        extract: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Ishmael_Get.wav?482e1e",
        chat: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Ishmael_Chat_1.wav?e42e5a",
        victory: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Ishmael_Clear_EX.wav?e748d0",
        weakest: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Ishmael_Defeat.wav?f1d739"
      },
      personality:
        "Ishmael is pragmatic, thorough, and perpetually exasperated by coworkers who ignore the plan. She is the steady voice of preparation on the bus, yet when something truly sets her off, her fierce determination turns into unstoppable tunnel vision.",
      verdictStamp: "COURSE LOCKED",
      verdictHeadline: "Genuinely Relieved to Sync With a Sensible Mind",
      verdictBody:
        "Ishmael would exhale in visible relief seeing that her Identity or E.G.O. candidate actually thinks before leaping into disaster. She'd immediately hand you a neat checklist of ground rules, quietly glad she finally matched with someone competent.",
      hrMemo:
        "ISHMAEL: \"Thank god, someone with common sense. Keep your head straight and check the gear, and we'll sync just fine.\"",
      weakestSyncLine:
        "\"Honestly? Thank god. Sharing an E.G.O. with someone whose instincts are the exact opposite of mine sounds like a shipwreck.\"",
      interactions: {
        action: "Exhales in genuine relief, double checks your resonance chart, and tucks a loose curl behind her ear.",
        modeLines: {
          CANDIDATE_WEARS_SINNER:
            "\"Thank god, someone with common sense. Keep your head straight and check the gear, and we'll sync just fine.\"",
          SINNER_WEARS_CANDIDATE:
            "\"Wait, I'm extracting YOUR Identity? ...Huh. Actually, your habits are shockingly organized. You have no idea how refreshing that is on this bus.\"",
          CANDIDATE_MANIFESTS_SINNER:
            "\"You manifested my E.G.O. cleanly, which means you know how to focus. Just promise me you won't let obsession steer you straight into the rocks.\"",
          SINNER_MANIFESTS_CANDIDATE:
            "\"Your wavelength anchored right onto me as an E.G.O. Steady footing, clear heading... honestly, it feels like finally sailing with a reliable compass.\""
        },
        combatPrompt: "Ask for survival tips",
        combatAction: "Taps her shield strap and rattles off the essentials like a seasoned first mate.",
        combatReply:
          "\"Check your exits before the fight starts, guard the flank nobody else is watching, and never assume the loudest person in the room read the briefing.\"",
        cabinPrompt: "Plan the next stop",
        cabinAction: "Spreads a neatly annotated District map across the seat table with a wry sigh.",
        cabinReply:
          "\"Finally, someone who won't use the itinerary as origami! Help me pick a supply shop before Don drags everyone into a tourist trap, and coffee's on me.\"",
        weakestAction: "Pinches the bridge of her nose with a long, exasperated sigh.",
        weakestReason: "Your freewheeling choices set off every single alarm on her contingency checklist.",
        weakestFollowupPrompt: "Promise you read the manual",
        weakestFollowupAction: "Raises one skeptical eyebrow, though the corner of her mouth softens slightly.",
        weakestFollowupLine:
          "\"Sure you did. Look, I'll still throw you a lifeline if things go sideways out there, just please don't make me regret it.\""
      }
    },

    rodion: {
      id: "rodion",
      number: "09",
      name: "Rodion",
      epithet: "Heart of Frost and Fortune",
      sinAffinity: "Gluttony / Pride",
      accentColor: "#c44560",
      identityTitle: "[000] Velvet-Stakes High Roller",
      egoRisk: "HE",
      egoTitle: "Gilded Frost: Unpaid Wager",
      corrosionWarning: "CORROSION RISK (-45 SP): Subject bets LCB's entire Enkephalin reserve on an all-or-nothing heads flip, and stares coldly until it lands.",
      extractionTier: "High Stakes · Big-Hearted Energy",
      quote: "“Ooh, a brand-new Mirror Identity? Let's take it for a spin and raise the stakes!”",
      fullImage: "https://static.wikia.nocookie.net/limbuscompany/images/7/74/LCB_Sinner_Rodion_Full.png/revision/latest?cb=20230325001932",
      idPhoto: "https://static.wikia.nocookie.net/limbuscompany/images/3/32/LCB_Sinner_Rodion.png/revision/latest?cb=20230310193833",
      profileImage: "https://static.wikia.nocookie.net/limbuscompany/images/4/48/LCB_Sinner_Rodion_Profile.png/revision/latest?cb=20230309063521",
      iconImage: "https://static.wikia.nocookie.net/limbuscompany/images/a/a7/Rodion_Icon.png/revision/latest?cb=20230310044118",
      standingSprite: "https://static.wikia.nocookie.net/limbuscompany/images/9/9c/Rodion_StandingSprite.png/revision/latest?cb=20230228041230",
      standingSpriteFallback: "https://limbuscompany.wiki.gg/images/Rodion_StandingSprite.png?56bac0",
      idleGif: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Rodion_Idle_Animation.gif?5a8f70",
      idleSprite: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Rodion_Idle_Sprite.png?ad82b9",
      voicelines: {
        extract: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Rodion_Get.wav?8b615f",
        chat: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Rodion_Chat_1.wav?4b0616",
        victory: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Rodion_Clear_EX.wav?11362e",
        weakest: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Rodion_Defeat.wav?4b5a1a"
      },
      personality:
        "Rodion is warm, bold, and charismatic, always chasing good food, big gambles, and ways to keep everyone's spirits alive. Beneath the loud laughter and generosity lies a quiet hunger to matter and prove she was meant to be special.",
      verdictStamp: "ALL-IN MATCH",
      verdictHeadline: "Instantly Thrilled and Ready to Celebrate",
      verdictBody:
        "Rodion would throw an arm over your shoulder with a huge grin, thrilled that her Identity or E.G.O. landed on someone with real flair and heart. She would treat the match as an instant excuse to grab dinner and make a ridiculous wager on how strong you'll be together.",
      hrMemo:
        "RODION: \"Heya, partner! Now THAT is a match with style! Come on, let's celebrate before Accounting notices!\"",
      weakestSyncLine:
        "\"Aww, dead last? Don't take it personally, pal! Means we'd probably ruin each other's luck at the table anyway.\"",
      interactions: {
        action: "Grins wide, slings a friendly arm over your shoulder, and holds up the Mirror ticket like a winning hand.",
        modeLines: {
          CANDIDATE_WEARS_SINNER:
            "\"Heya, partner! Now THAT is a match with style! Come on, let's celebrate before Accounting notices!\"",
          SINNER_WEARS_CANDIDATE:
            "\"Ooh, look at that, I pulled YOUR Identity! Gotta say, pal, you've got great taste and way more charm than you let on. Watch me put it to good use!\"",
          CANDIDATE_MANIFESTS_SINNER:
            "\"Whoa, you brought out my E.G.O.?! Talk about going all in! Just keep that fire warm, partner... don't let the frost bite back when the chips get low.\"",
          SINNER_MANIFESTS_CANDIDATE:
            "\"Jackpot! Mephistopheles turned your whole spirit into an E.G.O. just for me! Feels like holding four aces... let's go put on a show!\""
        },
        combatPrompt: "Ask for her game plan",
        combatAction: "Rests her axe lightly over one shoulder with a playful wink.",
        combatReply:
          "\"Read the room, trust your gut, and swing big when the odds tip your way! Nobody ever changed their fortune by playing scared in the back row.\"",
        cabinPrompt: "Grab dinner after work",
        cabinAction: "Already pulling out a dog eared list of Backstreets restaurants with unmistakable glee.",
        cabinReply:
          "\"We are definitely hitting that skewer place in District 10! Winner of a quick card game picks dessert, and hey... no telling Vergilius where the petty cash went.\"",
        weakestAction: "Shrugs cheerfully and flashes a warm, teasing grin from across the aisle.",
        weakestReason: "Your cautious restraint was the total opposite of her high stakes bravado.",
        weakestFollowupPrompt: "Ask for a rematch",
        weakestFollowupAction: "Laughs brightly and tosses a shiny coin between her fingers.",
        weakestFollowupLine:
          "\"Hah, now THAT'S the spirit! Even if our Mirrors don't click, you're still invited for noodles after the mission. Nobody eats alone on my watch, pal!\""
      }
    },

    sinclair: {
      id: "sinclair",
      number: "11",
      name: "Sinclair",
      epithet: "Child of Two Worlds",
      sinAffinity: "Envy / Wrath",
      accentColor: "#a9c458",
      identityTitle: "[000] Fractured Pendulum Vanguard",
      egoRisk: "WAW",
      egoTitle: "Wax-Sealed Awakening",
      corrosionWarning: "CORROSION RISK (-45 SP): Polite restraint shatters completely, sending negative coin power skyrocketing to apocalyptic levels.",
      extractionTier: "Gentle Exterior · Sudden Power Spike",
      quote: "“W-Wait, the Mirror locked onto this wavelength?! I... I won't waste this power!”",
      fullImage: "https://static.wikia.nocookie.net/limbuscompany/images/a/ab/LCB_Sinner_Sinclair_Full.png/revision/latest?cb=20230325001933",
      idPhoto: "https://static.wikia.nocookie.net/limbuscompany/images/f/f2/LCB_Sinner_Sinclair.png/revision/latest?cb=20230318012203",
      profileImage: "https://static.wikia.nocookie.net/limbuscompany/images/e/ec/LCB_Sinner_Sinclair_Profile.png/revision/latest?cb=20230309063628",
      iconImage: "https://static.wikia.nocookie.net/limbuscompany/images/4/4e/Sinclair_Icon.png/revision/latest?cb=20230310044135",
      standingSprite: "https://static.wikia.nocookie.net/limbuscompany/images/a/a7/Sinclair_StandingSprite.png/revision/latest?cb=20230228041304",
      standingSpriteFallback: "https://limbuscompany.wiki.gg/images/Sinclair_StandingSprite.png?643776",
      idleGif: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Sinclair_Idle_Animation.gif?91a8f0",
      idleSprite: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Sinclair_Idle_Sprite.png?ffad14",
      voicelines: {
        extract: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Sinclair_Get.wav?5fe902",
        chat: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Sinclair_Chat_1.wav?78d8aa",
        victory: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Sinclair_Clear_EX.wav?6cb91c",
        weakest: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Sinclair_Defeat.wav?68951d"
      },
      personality:
        "Sinclair is earnest, conscientious, and often anxious as he tries to hold onto decency in a harsh world. Yet beneath his polite hesitation sits a fierce latent intensity that erupts whenever cruelty pushes him past his limit.",
      verdictStamp: "AWAKENED SYNC",
      verdictHeadline: "Nervous at First, Then Deeply Earnest",
      verdictBody:
        "Sinclair would blink in flustered surprise at syncing with you, immediately apologizing in case his E.G.O. feels overwhelming. Once he realizes you understand that quiet tug-of-war between doubt and courage, he'll look genuinely reassured and promise to give it his all.",
      hrMemo:
        "SINCLAIR: \"Oh, we matched! I'll do my absolute best not to let you down, and please tell me if my E.G.O. gets too intense!\"",
      weakestSyncLine:
        "\"Oh! Um, we barely synced at all... honestly, considering how chaotic my E.G.O. gets, that might actually be safer for you!\"",
      interactions: {
        action: "Blinks twice at the Mirror display, straightens his collar nervously, and offers an earnest smile.",
        modeLines: {
          CANDIDATE_WEARS_SINNER:
            "\"Oh, we matched! I'll do my absolute best not to let you down, and please tell me if my power ever feels too intense!\"",
          SINNER_WEARS_CANDIDATE:
            "\"Wait, I'm borrowing YOUR Identity?! Um... thank you! Stepping into your shoes actually feels strangely reassuring, like I can finally steady my hands.\"",
          CANDIDATE_MANIFESTS_SINNER:
            "\"You manifested my E.G.O.?! Please be careful... it gets really loud inside my head when things get scary, so lean on me if the weight starts pulling too hard!\"",
          SINNER_MANIFESTS_CANDIDATE:
            "\"Your resolve became an E.G.O. around me... I can feel how much you care about doing what's right. I promise I won't waste a single ounce of it!\""
        },
        combatPrompt: "Ask how to stay steady",
        combatAction: "Grips his halberd firmly, nervousness giving way to a quiet, focused resolve.",
        combatReply:
          "\"It's okay if your hands shake at first. Just remember who you're trying to protect, take one deep breath, and swing with everything you've got when the moment comes.\"",
        cabinPrompt: "Check in on the bus",
        cabinAction: "Smiles sheepishly while clutching a small notebook full of Ryōshū translations.",
        cabinReply:
          "\"If the bus gets too chaotic, we can sit near the middle seats and catch our breath. Oh, and if Ryōshū starts tossing four letter acronyms at you, just glance my way and I'll whisper what she means!\"",
        weakestAction: "Waves both hands apologetically, looking relieved and slightly sheepish at once.",
        weakestReason: "Your steady nerves rarely swung to the anxious extremes that fuel his resonance.",
        weakestFollowupPrompt: "Reassure him",
        weakestFollowupAction: "Relaxes visibly and gives a grateful, bright nod.",
        weakestFollowupLine:
          "\"Ah, thank you for saying that! Even if our wavelengths don't match, it really helps knowing someone steady is watching my back on the bus.\""
      }
    },

    outis: {
      id: "outis",
      number: "12",
      name: "Outis",
      epithet: "Commander of the Long Odyssey",
      sinAffinity: "Pride / Sloth",
      accentColor: "#6d8f66",
      identityTitle: "[000] Classified Strategist of the Long March",
      egoRisk: "HE",
      egoTitle: "Hollow Horse: Unforgiven Orders",
      corrosionWarning: "CORROSION RISK (-45 SP): Subject assumes unilateral command of the bus, redacts mission transcripts, and issues ruthless flanking drills.",
      extractionTier: "Tactical Discipline · Classified History",
      quote: "“A peerless extraction, Executive Manager! This Identity shall secure total victory!”",
      fullImage: "https://static.wikia.nocookie.net/limbuscompany/images/3/32/LCB_Sinner_Outis_Full.png/revision/latest?cb=20230325001935",
      idPhoto: "https://static.wikia.nocookie.net/limbuscompany/images/3/37/LCB_Sinner_Outis.png/revision/latest?cb=20230310193822",
      profileImage: "https://static.wikia.nocookie.net/limbuscompany/images/a/a1/LCB_Sinner_Outis_Profile.png/revision/latest?cb=20230309063733",
      iconImage: "https://static.wikia.nocookie.net/limbuscompany/images/1/17/Outis_Icon.png/revision/latest?cb=20230310044149",
      standingSprite: "https://static.wikia.nocookie.net/limbuscompany/images/9/97/Outis_StandingSprite.png/revision/latest?cb=20230228041421",
      standingSpriteFallback: "https://limbuscompany.wiki.gg/images/Outis_StandingSprite.png?9f233f",
      idleGif: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Outis_Idle_Animation.gif?6d3111",
      idleSprite: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Outis_Idle_Sprite.png?16e01c",
      voicelines: {
        extract: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Outis_Get.wav?f7d047",
        chat: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Outis_Chat_1.wav?4e9d84",
        victory: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Outis_Clear_EX.wav?1d917d",
        weakest: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Outis_Defeat.wav?4037f7"
      },
      personality:
        "Outis is a sharp, disciplined military strategist with zero patience for sloppiness and an aggressively flattering streak toward authority. Shrewd and fiercely guarded about her past, she treats every situation like a campaign to be won decisively.",
      verdictStamp: "VANGUARD CLEARED",
      verdictHeadline: "Crisply Approving (After a Secret Background Check)",
      verdictBody:
        "Outis would size you up like a veteran officer inspecting a new recruit, then break into brisk approval once she recognizes your tactical edge. She'd proudly endorse your Identity or E.G.O. resonance while quietly ensuring you never step out of formation.",
      hrMemo:
        "OUTIS: \"Sharp instincts and zero sentimentality. A commendable resonance, candidate! See that you maintain discipline.\"",
      weakestSyncLine:
        "\"Abysmal resonance. Do not expect to serve in my vanguard, candidate. Dismissed.\"",
      interactions: {
        action: "Inspects your evaluation with a hawkish glance, then snaps into brisk, approving posture.",
        modeLines: {
          CANDIDATE_WEARS_SINNER:
            "\"Sharp instincts and zero sentimentality. A commendable resonance, candidate! See that you maintain discipline.\"",
          SINNER_WEARS_CANDIDATE:
            "\"Extracting your Identity was a sound strategic decision. Your instincts are surprisingly shrewd... I shall deploy your talents with utmost precision!\"",
          CANDIDATE_MANIFESTS_SINNER:
            "\"You have manifested my E.G.O. directly. Good! Keep your sightlines clear, exploit every weakness, and never show hesitation before the enemy.\"",
          SINNER_MANIFESTS_CANDIDATE:
            "\"Magnificent! Your psyche has forged a formidable E.G.O. in my hands. Naturally, under my command, it shall perform beyond all expectations!\""
        },
        combatPrompt: "Ask for battle doctrine",
        combatAction: "Taps her timepiece sharply and lowers her voice to a crisp tactical tone.",
        combatReply:
          "\"Never fight fair when positioning can win the battle in ten seconds. Isolate their strongest piece, control the tempo, and always keep an escape route nobody else knows exists.\"",
        cabinPrompt: "Ask about her strategy",
        cabinAction: "Glances briefly toward Dante with impeccable deference before turning back to you.",
        cabinReply:
          "\"Report promptly at briefing, keep your boots laced, and ignore the fools playing cards in the rear rows. Between us... a competent ally on this bus is worth ten loudmouths.\"",
        weakestAction: "Snaps your dossier shut with military precision and slides it to the bottom of the stack.",
        weakestReason: "Your unorthodox instincts tripped every alarm in her strict chain of command.",
        weakestFollowupPrompt: "Salute anyway",
        weakestFollowupAction: "Pauses mid turn, eyeing your posture with reluctant amusement.",
        weakestFollowupLine:
          "\"Hmph. At least you recognize proper decorum! Keep that attitude up and I may still assign you to rear logistics. Carry on!\""
      }
    },

    gregor: {
      id: "gregor",
      number: "13",
      name: "Gregor",
      epithet: "Remnant of the Smoke War",
      sinAffinity: "Sloth / Gluttony",
      accentColor: "#a67c52",
      identityTitle: "[000] Shell-Scarred Rearguard",
      egoRisk: "TETH",
      egoTitle: "Residual Metamorphosis",
      corrosionWarning: "CORROSION RISK (-45 SP): Subject exhales wearily, mutates just enough to terrify HR, and keeps holding the front line anyway.",
      extractionTier: "Veteran Grit · Steady Endurance",
      quote: "“Look, I didn't ask to pull another Mirror Identity, but hey, at least we're still standing.”",
      fullImage: "https://static.wikia.nocookie.net/limbuscompany/images/a/a2/LCB_Sinner_Gregor_Full.png/revision/latest?cb=20230325001935",
      idPhoto: "https://static.wikia.nocookie.net/limbuscompany/images/6/6c/LCB_Sinner_Gregor.png/revision/latest?cb=20230310193714",
      profileImage: "https://static.wikia.nocookie.net/limbuscompany/images/2/2a/LCB_Sinner_Gregor_Profile.png/revision/latest?cb=20230309063745",
      iconImage: "https://static.wikia.nocookie.net/limbuscompany/images/a/ad/Gregor_Icon.png/revision/latest?cb=20230310044208",
      standingSprite: "https://static.wikia.nocookie.net/limbuscompany/images/6/66/Gregor_StandingSprite.png/revision/latest?cb=20230228041459",
      standingSpriteFallback: "https://limbuscompany.wiki.gg/images/Gregor_StandingSprite.png?59a890",
      idleGif: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Gregor_Idle_Animation.gif?6cd3d5",
      idleSprite: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Gregor_Idle_Sprite.png?d35a99",
      voicelines: {
        extract: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Gregor_Get.wav?6e0f24",
        chat: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Gregor_Chat_1.wav?7df6d6",
        victory: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Gregor_Clear_EX.wav?5e5910",
        weakest: "https://limbuscompany.wiki.gg/images/LCB_Sinner_Gregor_Defeat.wav?85efca"
      },
      personality:
        "Gregor is a world-weary veteran who faces lingering trauma and a monstrous arm with dry, self-deprecating humor. Grounded, kind, and quietly dependable, he looks out for everyone around him without ever asking for glory.",
      verdictStamp: "STEADY GRIT",
      verdictHeadline: "Apologetic at First, Then Warm and Easygoing",
      verdictBody:
        "Gregor would scratch the back of his neck and half-joke that you drew the short straw syncing with a tired guy like him. Still, he'd genuinely appreciate your grounded attitude, offer you an easy grin, and make sure neither of you gets crushed on the job.",
      hrMemo:
        "GREGOR: \"Heh, stuck with my Mirror wavelength, huh? Sorry about the baggage, pal, though I gotta say you seem pretty solid.\"",
      weakestSyncLine:
        "\"Heh, bottom of the chart, huh? Look on the bright side, buddy: at least you won't wake up with a bug arm.\"",
      interactions: {
        action: "Scratches the back of his neck with a lopsided, warm grin while Pablo peeks curiously from his shoulder.",
        modeLines: {
          CANDIDATE_WEARS_SINNER:
            "\"Heh, stuck with my Mirror wavelength, huh? Sorry about the baggage, pal, though I gotta say you seem pretty solid.\"",
          SINNER_WEARS_CANDIDATE:
            "\"Whoa, hold on... I'm the one stepping into YOUR Identity? Man, having two normal hands and a level head feels like a vacation. Thanks for lending it, buddy.\"",
          CANDIDATE_MANIFESTS_SINNER:
            "\"Yikes, you pulled my whole E.G.O. out? Hey, go easy on yourself with that thing, alright? If it starts feeling heavy, just pass the weight back to me.\"",
          SINNER_MANIFESTS_CANDIDATE:
            "\"Well look at that... the bus turned your grit into an E.G.O. right on my sleeve. Gotta admit, buddy, it's way steadier than anything the old Wing ever gave me.\""
        },
        combatPrompt: "Ask for veteran advice",
        combatAction: "Flicks his lighter shut with a quiet click and meets your eyes with grounded warmth.",
        combatReply:
          "\"Forget trying to look like a hero out there. Keep your guard up, look out for whoever's stumbling next to you, and make sure everybody walks back onto the bus in one piece.\"",
        cabinPrompt: "Take a break together",
        cabinAction: "Pats the worn seat beside him and chuckles as the bus rumbles down the highway.",
        cabinReply:
          "\"Long day, huh? Pull up a seat, grab a lukewarm coffee, and let the loud ones argue over the map. Even Pablo thinks you're alright company, buddy.\"",
        weakestAction: "Rubs his stubbled chin, lets out a dry chuckle, and offers an easy half wave from the back row.",
        weakestReason: "Your answers steered clear of his weary, keep your head down survivor's routine.",
        weakestFollowupPrompt: "Say something back",
        weakestFollowupAction: "Grins warmly and taps his shoulder where Pablo flicks his antennae.",
        weakestFollowupLine:
          "\"Hey, don't look so offended! Even if our Mirrors don't line up, you're always welcome to share a break on the back bench whenever the bus gets too crazy.\""
      }
    }
  },

  /**
   * 24 Subtle, Psychologically Driven Limbus Company Scenario Questions
   * Mathematically balanced across the full 24-question bank:
   * Every Sinner has 10x (+3), 7x (+2), 5x (+1) = 49 max points across 22/24 questions.
   * Each evaluation randomly draws and shuffles 10 questions (plus shuffled A-D options).
   */
  questions: [
    {
      id: 1,
      code: "PROTOCOL 01 // LONG-HAUL TRANSIT",
      location: "Outer Backstreets Highway · 02:14 AM",
      bgImage: "https://static.wikia.nocookie.net/limbuscompany/images/c/ca/Story_servicecenter_outside_bus.png/revision/latest?cb=20231129210446",
      bgFallback: "https://limbuscompany.wiki.gg/images/Prologue_Stage_Select_BG.png?d457b0",
      prompt:
        "Twelve hours remain until your unit reaches the next District. The cabin engine hums, the overhead strip flickers, and nobody has broken the silence yet. How do you naturally pass the ride?",
      hrNote: "Charon refuses to turn on the heater past midnight. Mephistopheles prefers the cold.",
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
          text: "Break the tension with lively banter across the aisle; dead silence on a long haul just gives everyone too much time to dread what's ahead.",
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
      location: "Mephistopheles Provision Locker · Zone B",
      bgImage: "https://static.wikia.nocookie.net/limbuscompany/images/3/32/Story_basement_laboratory.png/revision/latest?cb=20240406094401",
      bgFallback: "https://limbuscompany.wiki.gg/images/Canto_I_Stage_Select_BG.png?46d64f",
      prompt:
        "An unlabeled metallic canister sits on the supply counter with half its warning sticker torn off. Your teammates are bickering over whether to open it, toss it, or file a report. What's your first instinct?",
      hrNote: "If it hums at a low frequency, step back and let Faust identify the Wing first. Do not shake it.",
      options: [
        {
          key: "A",
          text: "Leave it untouched, note the exact time and condition it was found, and wait for verified clearance before moving it.",
          scores: { meursault: 3, ishmael: 2, outis: 1 }
        },
        {
          key: "B",
          text: "Examine it out of genuine curiosity. The most interesting things in the City rarely come with polite instructions.",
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
      location: "Decommissioned Wing Facility · Sub-Level 4",
      bgImage: "https://static.wikia.nocookie.net/limbuscompany/images/a/ab/Story_sinclair_b1_lobotomy.png/revision/latest?cb=20230505035226",
      bgFallback: "https://limbuscompany.wiki.gg/images/Canto_II_Stage_Select_BG.png?f3f989",
      prompt:
        "Deep inside a derelict branch, an anomaly begins mimicking familiar voices from your past, replaying every regret you thought you buried. The corridor narrows. How do you move through it?",
      hrNote: "Standard branch procedure: if a corridor remembers your name, do not answer it.",
      options: [
        {
          key: "A",
          text: "Cut straight through the noise with zero patience. Anything that hides behind cheap emotional parlor tricks deserves a swift, clean end.",
          scores: { ryoshu: 3, heathcliff: 2, don: 1 }
        },
        {
          key: "B",
          text: "Feel your pulse spike and nearly freeze, then grit your teeth and push ahead anyway, refusing to let old ghosts keep you pinned down.",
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
      location: "LCB Management Desk · Quarterly Review",
      bgImage: "https://static.wikia.nocookie.net/limbuscompany/images/a/ae/Story_broken_laboratory_v4.png/revision/latest?cb=20240501130453",
      bgFallback: "https://limbuscompany.wiki.gg/images/Canto_III_Stage_Select_BG.png?38f53a",
      prompt:
        "Upper Management slides a brutal 400,000 Ahn property-damage invoice from your unit's latest contract across the desk and demands accountability. How do you handle the room?",
      hrNote: "Vergilius did not raise his voice when the invoice arrived. Somehow that made the room much colder.",
      options: [
        {
          key: "A",
          text: "Hold your head up with disarming optimism. If the outcome protected people who mattered, a shattered wall is hardly the real tragedy.",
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
          text: "Feel your stomach drop first, then work quickly to cool the room down before someone's paycheck (or sanity) gets crushed over red tape.",
          scores: { gregor: 3, sinclair: 3, yisang: 1 }
        }
      ]
    },
    {
      id: 5,
      code: "PROTOCOL 05 // SIGNAL LOSS UNDER FIRE",
      location: "District 11 Perimeter · Comms Scrambled",
      bgImage: "https://static.wikia.nocookie.net/limbuscompany/images/6/65/Chapter4_StoryDungeon.png/revision/latest?cb=20231106225531",
      bgFallback: "https://limbuscompany.wiki.gg/images/Canto_IV_Stage_Select_BG.png?b49cdc",
      prompt:
        "Static swallows the squad channel mid-operation. Half the team missed the latest directive and seconds are ticking away. What role do you instinctively slip into?",
      hrNote: "Dante's ticking still carries through static better than the radios ever have.",
      options: [
        {
          key: "A",
          text: "Drop the polite phrasing. Fire off clipped, unmistakable cues and expect everyone else to read the urgency on the fly.",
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
          text: "Keep morale from cracking: call out to your teammates loudly and commit to a bold, high-stakes push to break the deadlock.",
          scores: { rodion: 3, don: 2, heathcliff: 1 }
        }
      ]
    },
    {
      id: 6,
      code: "PROTOCOL 06 // UNSUPERVISED LEAVE",
      location: "Nest District · 12-Hour Clerical Miracle",
      bgImage: "https://static.wikia.nocookie.net/limbuscompany/images/3/37/Story_boat_sunset.png/revision/latest?cb=20231229064716",
      bgFallback: "https://limbuscompany.wiki.gg/images/Canto_V_Stage_Select_BG.png?899615",
      prompt:
        "Through a bizarre payroll glitch, HR grants everyone a fully funded evening off in a quiet Nest district with zero surveillance. How do you actually unwind?",
      hrNote: "Return to Mephistopheles before 03:13. The Night in the Backstreets does not recognize company leave.",
      options: [
        {
          key: "A",
          text: "Make a night of it: order generously for the whole table, chase good company, and savor every ounce of warmth while the luck holds.",
          scores: { rodion: 3, honglu: 3 }
        },
        {
          key: "B",
          text: "Slip away from the noise to somewhere modest and uncrowded; you just want cool air, zero expectations, and an hour to breathe.",
          scores: { gregor: 3, yisang: 2 }
        },
        {
          key: "C",
          text: "Enjoy a decent meal, sure, but quietly restock supplies and double-check tomorrow's transit details so nobody walks in blind.",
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
      location: "Mirror Chamber · Solo Exposure Test",
      bgImage: "https://static.wikia.nocookie.net/limbuscompany/images/9/9c/Story_B3_Fathoms_of_the_Ego_3.png/revision/latest?cb=20230820123111",
      bgFallback: "https://limbuscompany.wiki.gg/images/Canto_VI_Stage_Select_BG.png?224aae",
      prompt:
        "Brief solo exposure to a humming Golden Bough reveals a vivid mirage of what you secretly ache for most. Which vision holds your gaze before it fades?",
      hrNote: "The Golden Bough only reflects what was already buried. Blaming the resonance rarely changes what you saw.",
      options: [
        {
          key: "A",
          text: "A quiet refuge where nothing you build gets twisted or stolen, shared with a handful of kindred minds who truly see you.",
          scores: { yisang: 3, sinclair: 2, faust: 1 }
        },
        {
          key: "B",
          text: "Reaching the end of an obsessive, storm-battered pursuit, finally settling the one unfinished debt that never stopped burning.",
          scores: { heathcliff: 3, ishmael: 2, gregor: 1 }
        },
        {
          key: "C",
          text: "Stepping into the spotlight as someone genuinely unforgettable, undeniable proof that your life was meant to leave a dazzling mark.",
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
      location: "Transit Hallway · Equipment Failure Alarm",
      bgImage: "https://static.wikia.nocookie.net/limbuscompany/images/1/1b/Story_drilling_vessel_entrance.png/revision/latest?cb=20231126062252",
      bgFallback: "https://limbuscompany.wiki.gg/images/Canto_VII_Stage_Select_BG.png?ab1415",
      prompt:
        "A power surge sends sparks flying across the common cabin, two teammates immediately start blaming each other at top volume, and the siren won't shut off. What happens in your first three seconds?",
      hrNote: "Every red warning light on Mephistopheles has broken at least twice. Only the siren refuses to die.",
      options: [
        {
          key: "A",
          text: "Contain the physical hazard first, cut through the finger-pointing sharply, and silently tally who actually stayed competent.",
          scores: { ishmael: 3, outis: 2, meursault: 1 }
        },
        {
          key: "B",
          text: "Stay strangely buoyant amid the sparks, meeting absolute mayhem with bright, unbothered energy while everyone else panics.",
          scores: { honglu: 3, don: 2 }
        },
        {
          key: "C",
          text: "Step straight between the arguing teammates to keep the room from imploding, absorbing the stress yourself so nobody gets hurt.",
          scores: { sinclair: 3, gregor: 3, yisang: 1 }
        },
        {
          key: "D",
          text: "Snap fast: either somebody kills that siren and fixes the mess right now, or you're solving the problem the blunt way.",
          scores: { ryoshu: 3, heathcliff: 2 }
        }
      ]
    },
    {
      id: 9,
      code: "PROTOCOL 09 // CONFIDENTIAL FRICTION SURVEY",
      location: "HR Soundproof Booth · Boom Mic Slightly Visible",
      bgImage: "https://static.wikia.nocookie.net/limbuscompany/images/4/4f/Story_distant_mansion.png/revision/latest?cb=20240330134057",
      bgFallback: "https://limbuscompany.wiki.gg/images/Canto_VIII_Stage_Select_BG.png?2c91d8",
      prompt:
        "Strictly off the record: what single habit in other people drains your patience faster than anything else in the City?",
      hrNote: "Filed anonymously by Dante after the fourth argument before breakfast.",
      options: [
        {
          key: "A",
          text: "Smug entitlement: people born insulated from consequence looking down on folks who had to fight tooth and nail just to endure.",
          scores: { heathcliff: 3, rodion: 2, gregor: 1 }
        },
        {
          key: "B",
          text: "Sloppy mediocrity: people who chatter endlessly while producing uninspired, half-baked work and wasting everyone's time.",
          scores: { ryoshu: 3, faust: 3, outis: 1 }
        },
        {
          key: "C",
          text: "Emotional impulsiveness: tossing aside clear facts or agreed procedures simply because someone got carried away in the moment.",
          scores: { meursault: 3, ishmael: 2 }
        },
        {
          key: "D",
          text: "Cold indifference to cruelty: watching the powerful trample vulnerable people while bystanders shrug and keep walking.",
          scores: { don: 3, sinclair: 3, honglu: 2 }
        }
      ]
    },
    {
      id: 10,
      code: "PROTOCOL 10 // FINAL WAIVER INSCRIPTION",
      location: "LCB Archival Desk · Red Ink Signature Required",
      bgImage: "https://static.wikia.nocookie.net/limbuscompany/images/e/eb/Story_mansion_rooftop.png/revision/latest?cb=20240518071320",
      bgFallback: "https://limbuscompany.wiki.gg/images/Canto_IX_Stage_Select_BG.png?5fe26f",
      prompt:
        "One blank line remains at the bottom of Form 13-B: 'Personal principle you hold onto when the odds turn impossible.' What do you scrawl in red ink?",
      hrNote: "Most Sinners cross out their first answer before the ink dries. Nobody has asked to revise it twice.",
      options: [
        {
          key: "A",
          text: "'I never asked for a grand destiny. Just let me survive the shift on my own terms and keep the people beside me intact.'",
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
    },
    {
      id: 11,
      code: "PROTOCOL 11 // CRACKED MIRROR SHARD",
      location: "Collapsed Corridor · District 9 Ruins",
      bgImage: "https://limbuscompany.wiki.gg/images/Battle_A_Dark_Forest_BG.png?e46b19",
      bgFallback: "https://limbuscompany.wiki.gg/images/Battle_A_Dark_Forest_BG.png?e46b19",
      prompt:
        "Among the debris, you spot a fractured Mirror Shard showing a version of you who never signed this contract, living safely inside a quiet Nest. What do you do before moving on?",
      hrNote: "A Mirror World is only a possibility, not a refund. Looking too long tends to dull the edges of this one.",
      options: [
        {
          key: "A",
          text: "Linger for a quiet breath, feeling a distant ache for a gentler path you already walked past long ago.",
          scores: { yisang: 3, gregor: 2, sinclair: 1 }
        },
        {
          key: "B",
          text: "Note the refraction angle clinically and leave it behind; attaching sentiment to an unverified branch solves nothing.",
          scores: { faust: 3, meursault: 3, outis: 1 }
        },
        {
          key: "C",
          text: "Crush it under your boot or look away sharply. A cozy reflection in broken glass won't settle what needs doing here.",
          scores: { heathcliff: 3, ryoshu: 2, ishmael: 1 }
        },
        {
          key: "D",
          text: "Smile wryly at the glimpse of comfort, savor the strange 'what if' for a second, and walk on curious about what comes next.",
          scores: { rodion: 2, don: 2, honglu: 3 }
        }
      ]
    },
    {
      id: 12,
      code: "PROTOCOL 12 // BACKSTREETS BARGAIN",
      location: "District 10 Alleyway · After Midnight",
      bgImage: "https://limbuscompany.wiki.gg/images/Battle_Casino_3F_BG.png?a34b3b",
      bgFallback: "https://limbuscompany.wiki.gg/images/Battle_Casino_3F_BG.png?a34b3b",
      prompt:
        "A cornered Syndicate broker offers vital route intel in exchange for walking away unpunished after shaking down a local shopkeeper. How do you handle the deal?",
      hrNote: "Syndicate promises expire the second your back turns. Verify the route before anyone holsters a weapon.",
      options: [
        {
          key: "A",
          text: "Refuse to reward a bully. Take the intel on your own terms and make sure they don't stroll away laughing at their victims.",
          scores: { don: 3, heathcliff: 3, sinclair: 2 }
        },
        {
          key: "B",
          text: "Weigh the exchange strictly by mission utility: if the intel keeps our unit alive and advances the objective, take it cleanly.",
          scores: { outis: 3, meursault: 2, faust: 1 }
        },
        {
          key: "C",
          text: "Play along with an easy grin, charm them into oversharing extra details, and quietly bend the bargain in your favor.",
          scores: { rodion: 3, honglu: 3 }
        },
        {
          key: "D",
          text: "Cross-check whether their information is even genuine before promising a thing; desperate brokers always hide a catch.",
          scores: { ishmael: 3, yisang: 1, gregor: 1 }
        }
      ]
    },
    {
      id: 13,
      code: "PROTOCOL 13 // STALLED SUB-LEVEL LIFT",
      location: "Abandoned Wing Shaft · 30 Floors Down",
      bgImage: "https://limbuscompany.wiki.gg/images/Battle_Central_Front_in_the_Smoke_War_1_BG.png?be3bbf",
      bgFallback: "https://limbuscompany.wiki.gg/images/Battle_Central_Front_in_the_Smoke_War_1_BG.png?be3bbf",
      prompt:
        "Power dies mid-descent, trapping your squad in a pitch-black service elevator with twenty minutes of stale air until auxiliary relays restart. How do you handle the wait?",
      hrNote: "LCCB notes this shaft has been out of inspection since before the Smoke War. Try not to lean on the doors.",
      options: [
        {
          key: "A",
          text: "Conserve breath, inspect the emergency panel schematics methodically, and track the exact countdown until relays kick in.",
          scores: { meursault: 3, ishmael: 3, faust: 2 }
        },
        {
          key: "B",
          text: "Crack a dry, low-key joke in the dark to keep everyone from spiraling, even while your own shoulders stay tense.",
          scores: { gregor: 3, rodion: 2, honglu: 1 }
        },
        {
          key: "C",
          text: "Lean back with your eyes shut, oddly relieved by the stillness once the usual city racket finally cuts out.",
          scores: { yisang: 2, ryoshu: 2 }
        },
        {
          key: "D",
          text: "Fight the tight feeling in your chest as the walls close in, focusing on steadying whoever beside you looks closest to panicking.",
          scores: { sinclair: 3, don: 2, heathcliff: 1 }
        }
      ]
    },
    {
      id: 14,
      code: "PROTOCOL 14 // FLAWED BRIEFING PACKET",
      location: "Deployment Hatch · 10 Seconds to Drop",
      bgImage: "https://limbuscompany.wiki.gg/images/Battle_Aboard_Mephistopheles%27s_Deck_BG.png?307082",
      bgFallback: "https://limbuscompany.wiki.gg/images/Battle_Aboard_Mephistopheles%27s_Deck_BG.png?307082",
      prompt:
        "Ten seconds before deployment, you catch a quiet clerical mistake in Upper Management's threat report that leaves your vanguard exposed. What is your immediate move?",
      hrNote: "Field briefings are accurate up until the moment the hatch opens. After that, trust your own eyes.",
      options: [
        {
          key: "A",
          text: "Call it out immediately with sharp, exact coordinates and shift the squad formation before anyone walks in blind.",
          scores: { ishmael: 3, outis: 3 }
        },
        {
          key: "B",
          text: "Adjust smoothly without surprise; you already built a 30% buffer for administrative incompetence into your own plan.",
          scores: { faust: 3, meursault: 2, yisang: 1 }
        },
        {
          key: "C",
          text: "Curse the desk clerks under your breath and push to the front to brute-force whatever mess their blunder leaves behind.",
          scores: { heathcliff: 3, ryoshu: 2 }
        },
        {
          key: "D",
          text: "Worry instantly about who is most exposed, warn the nearest teammates, and brace yourself to cover the gap on the fly.",
          scores: { sinclair: 3, gregor: 2, don: 1 }
        }
      ]
    },
    {
      id: 15,
      code: "PROTOCOL 15 // UNAUTHORIZED PASSENGER",
      location: "Collapsing District Border · Evacuation Siren",
      bgImage: "https://limbuscompany.wiki.gg/images/Battle_Calw_Town_Square_BG.png?f64281",
      bgFallback: "https://limbuscompany.wiki.gg/images/Battle_Calw_Town_Square_BG.png?f64281",
      prompt:
        "A bruised civilian begs for shelter aboard your transport as a Backstreets district collapses behind them, though company policy strictly bans non-staff riders. Where do you stand?",
      hrNote: "Mephistopheles runs on things best left unexplained to civilians. Keep the boarding door shut unless ordered.",
      options: [
        {
          key: "A",
          text: "Push fiercely to pull them aboard anyway. A handbook drafted in a safe tower isn't worth leaving someone to die in the rubble.",
          scores: { don: 3, sinclair: 3 }
        },
        {
          key: "B",
          text: "State the transit rule plainly, then ask leadership for an explicit yes-or-no authorization before opening the door.",
          scores: { meursault: 3, outis: 2, ishmael: 1 }
        },
        {
          key: "C",
          text: "Wave them in with a warm smile, genuinely puzzled why anyone would spend two minutes debating basic decency.",
          scores: { honglu: 3, rodion: 2, yisang: 1 }
        },
        {
          key: "D",
          text: "Check whether they are a real bystander or a planted trap first; sloppy charity wipes out whole squads in the Backstreets.",
          scores: { faust: 3, ryoshu: 3 }
        }
      ]
    },
    {
      id: 16,
      code: "PROTOCOL 16 // THE 03:00 AM CANTEEN",
      location: "Quiet Mess Table · Post-Shift Hours",
      bgImage: "https://limbuscompany.wiki.gg/images/Battle_Dongbaek_E.G.O_Spicebush_BG.png?c4f753",
      bgFallback: "https://limbuscompany.wiki.gg/images/Battle_Dongbaek_E.G.O_Spicebush_BG.png?c4f753",
      prompt:
        "Hours after a grueling mission, everyone else has turned in except one teammate sitting alone beneath a buzzing lamp, staring at an untouched tray. What do you do?",
      hrNote: "Even with the clock turning back wounds, nobody sleeps well the night after a rough branch.",
      options: [
        {
          key: "A",
          text: "Take the seat across from them without forcing a speech. Sometimes sharing the quiet helps far more than clumsy pep talks.",
          scores: { yisang: 3, gregor: 3 }
        },
        {
          key: "B",
          text: "Slide over something warm, tease them lightly, and refuse to let them brood alone until they eat at least half the plate.",
          scores: { rodion: 3, don: 2, honglu: 1 }
        },
        {
          key: "C",
          text: "Ask directly if they are steady enough for tomorrow's shift; if something is dragging them down, better to face it plainly now.",
          scores: { ishmael: 3, outis: 2, meursault: 1 }
        },
        {
          key: "D",
          text: "Leave them in peace. Prying into someone else's dark mood usually just invites snappy defenses or exhausting small talk.",
          scores: { ryoshu: 3, heathcliff: 2 }
        }
      ]
    },
    {
      id: 17,
      code: "PROTOCOL 17 // THE UNMARKED ENVELOPE",
      location: "Rain-Slicked Alley · Dying Request",
      bgImage: "https://limbuscompany.wiki.gg/images/Battle_Erlking_Heathcliff_Rooftop_BG.png?dfde41",
      bgFallback: "https://limbuscompany.wiki.gg/images/Battle_Erlking_Heathcliff_Rooftop_BG.png?dfde41",
      prompt:
        "An old acquaintance at the end of their rope presses an unmarked envelope into your hand, begging you to deliver it deep inside a hostile Nest with zero payment attached. Your response?",
      hrNote: "People in the Backstreets rarely leave behind gold. Usually it is just a letter that arrived ten years too late.",
      options: [
        {
          key: "A",
          text: "Promise without hesitating. Once you give your word to someone at the end of the line, you see it through no matter the cost.",
          scores: { heathcliff: 2, don: 3, gregor: 1 }
        },
        {
          key: "B",
          text: "Inspect the seal and weigh the threat level first; sentiment does not justify dragging a whole squad into a Wing ambush.",
          scores: { outis: 3, ishmael: 2, faust: 2 }
        },
        {
          key: "C",
          text: "Accept it gently out of quiet respect for a fading life, wondering what unspoken confession sits sealed inside the paper.",
          scores: { yisang: 3, sinclair: 3, honglu: 1 }
        },
        {
          key: "D",
          text: "Agree only if the destination overlaps an active transit route, treating the handoff strictly as a clean logistical drop.",
          scores: { meursault: 3, ryoshu: 1, rodion: 2 }
        }
      ]
    },
    {
      id: 18,
      code: "PROTOCOL 18 // THE MEMORY CLINIC",
      location: "Sterile Wing Annex · Complimentary Trial",
      bgImage: "https://limbuscompany.wiki.gg/images/Battle_Boutique_de_Rouge%2C_3F_BG.png?656ac3",
      bgFallback: "https://limbuscompany.wiki.gg/images/Battle_Boutique_de_Rouge%2C_3F_BG.png?656ac3",
      prompt:
        "A high-end Wing clinic offers to painlessly erase your single worst memory for free, promising calmer nerves and cleaner field focus. What runs through your mind?",
      hrNote: "K Corp heals the body for a price. Wings that offer to touch your mind for free are never doing you a favor.",
      options: [
        {
          key: "A",
          text: "Refuse outright. Even the ugliest scars belong to me, and wiping them out would feel like betraying everything I survived.",
          scores: { heathcliff: 3, ishmael: 2, gregor: 2 }
        },
        {
          key: "B",
          text: "Decline with a wry look; pain carries its own stark clarity, and a sanitized mind sounds unbearably hollow and dull.",
          scores: { ryoshu: 3, yisang: 2, honglu: 2 }
        },
        {
          key: "C",
          text: "Feel a sudden tug of temptation imagining how light your chest might be, before pulling back out of fear of losing yourself.",
          scores: { sinclair: 3, rodion: 3 }
        },
        {
          key: "D",
          text: "Ask immediately who funds the clinic and what they harvest from patients; nothing in a Wing is ever truly free.",
          scores: { faust: 3, outis: 3, meursault: 1 }
        }
      ]
    },
    {
      id: 19,
      code: "PROTOCOL 19 // SEALED BLAST DOOR",
      location: "Underground Sub-Tunnel · Guide Missing",
      bgImage: "https://limbuscompany.wiki.gg/images/Battle_House_of_Spiders_Burning_Rooftop_BG.png?e8aff6",
      bgFallback: "https://limbuscompany.wiki.gg/images/Battle_House_of_Spiders_Burning_Rooftop_BG.png?e8aff6",
      prompt:
        "Halfway through a ruined sector, your hired local guide slams the blast door shut behind them and bolts with your spare supply pack. What is your first reaction?",
      hrNote: "LCCB After Team left a sticky note on this corridor: never pay a Backstreets guide in full up front.",
      options: [
        {
          key: "A",
          text: "Predictable. You already priced in a 60% betrayal probability and kept every critical tool secured on your own belt.",
          scores: { faust: 3, outis: 2, ishmael: 2 }
        },
        {
          key: "B",
          text: "See red immediately. Forget the spare rations for a moment; you are tracking that double-crosser down purely on principle.",
          scores: { heathcliff: 3, ryoshu: 3 }
        },
        {
          key: "C",
          text: "Let out a weary sigh at textbook City luck and start checking the vents to get everyone out with whatever gear remains.",
          scores: { gregor: 3, sinclair: 1 }
        },
        {
          key: "D",
          text: "Give a dry laugh at the sheer nerve of the hustle, then rally the squad to improvise an even bolder route out.",
          scores: { rodion: 3, honglu: 3, don: 1 }
        }
      ]
    },
    {
      id: 20,
      code: "PROTOCOL 20 // SILENT SQUAD FRICTION",
      location: "Staging Room · Pre-Mission Prep",
      bgImage: "https://limbuscompany.wiki.gg/images/Battle_Carnival_Parade_1_BG.png?259eb1",
      bgFallback: "https://limbuscompany.wiki.gg/images/Battle_Carnival_Parade_1_BG.png?259eb1",
      prompt:
        "Two teammates have spent all week passively undercutting each other's timing, dragging down the entire unit's rhythm without ever yelling openly. How do you step in?",
      hrNote: "Dante can rewind a severed limb in seconds. Fixing a week of petty silence takes considerably longer.",
      options: [
        {
          key: "A",
          text: "Call a blunt five-minute halt, lay out every mistake they caused with cold receipts, and tell them to act like professionals.",
          scores: { ishmael: 3, outis: 3, meursault: 2 }
        },
        {
          key: "B",
          text: "Step awkwardly between them trying to clarify what each side really meant before quiet resentment explodes mid-fight.",
          scores: { sinclair: 3, gregor: 1, yisang: 2 }
        },
        {
          key: "C",
          text: "Drag them both to a noisy table after hours and get them laughing at themselves until the petty grudge finally cracks.",
          scores: { rodion: 3, don: 2, honglu: 2 }
        },
        {
          key: "D",
          text: "Tell them to settle it decisively in ten seconds or shut up; passive-aggressive sulking is worse than an honest brawl.",
          scores: { ryoshu: 3, heathcliff: 2, faust: 1 }
        }
      ]
    },
    {
      id: 21,
      code: "PROTOCOL 21 // THE RAINY CHECKPOINT",
      location: "District Customs Gate · 4-Hour Delay",
      bgImage: "https://limbuscompany.wiki.gg/images/Battle_Bridge_to_Tiekan_Temple_BG.png?b92e00",
      bgFallback: "https://limbuscompany.wiki.gg/images/Battle_Bridge_to_Tiekan_Temple_BG.png?b92e00",
      prompt:
        "Border security detains your unit for four solid hours over a tiny typo on a transit manifest while rain leaks steadily through the tin awning. How do you survive the wait?",
      hrNote: "Charon fell asleep on the steering wheel twenty minutes ago. The checkpoint clerk still hasn't looked up.",
      options: [
        {
          key: "A",
          text: "Stand evenly out of the drip, conserve energy, and wait without complaint until the clerk completes the stamp.",
          scores: { meursault: 3, yisang: 2, faust: 1 }
        },
        {
          key: "B",
          text: "Watch the rain streaks and strike up a surprisingly pleasant chat with the exhausted guard, turning a dull delay into a detour.",
          scores: { honglu: 3, rodion: 1, don: 1 }
        },
        {
          key: "C",
          text: "Pace beneath the awning muttering about bureaucratic leeches, sorely tempted to snap the gate arm if it takes five more minutes.",
          scores: { heathcliff: 3, ryoshu: 1, ishmael: 2 }
        },
        {
          key: "D",
          text: "Quietly double-check everyone's paperwork so no second error surfaces, keeping your head low until the barrier lifts.",
          scores: { gregor: 3, sinclair: 2, outis: 1 }
        }
      ]
    },
    {
      id: 22,
      code: "PROTOCOL 22 // ABANDONED LOCKER FIND",
      location: "Decommissioned Staff Room · Sub-Level 2",
      bgImage: "https://static.wikia.nocookie.net/limbuscompany/images/3/32/Story_basement_laboratory.png/revision/latest?cb=20240406094401",
      bgFallback: "https://limbuscompany.wiki.gg/images/Canto_I_Stage_Select_BG.png?46d64f",
      prompt:
        "Sweeping an abandoned facility locker room, you notice one intact personal keepsake left behind by a former employee. Which item holds your eye the longest?",
      hrNote: "Whatever was left inside these lockers belonged to people who thought they were coming back for their shift.",
      options: [
        {
          key: "A",
          text: "A worn pocket notebook crammed with neat diagrams and unfinished thoughts from someone trying to make sense of the dark.",
          scores: { yisang: 3, faust: 2, sinclair: 1 }
        },
        {
          key: "B",
          text: "A battered brass pocket compass taped beside a waterproof checklist whose corners are frayed from daily use.",
          scores: { ishmael: 3, outis: 2, meursault: 1 }
        },
        {
          key: "C",
          text: "A bright, chipped souvenir badge pinned proudly inside the steel door like a stubborn little promise against gloom.",
          scores: { don: 3, honglu: 2, rodion: 1 }
        },
        {
          key: "D",
          text: "A dented steel keepsake case holding a creased group photograph carefully folded to survive whatever came next.",
          scores: { gregor: 3, heathcliff: 1, ryoshu: 1 }
        }
      ]
    },
    {
      id: 23,
      code: "PROTOCOL 23 // AFTER THE UNTHANKED SHIFT",
      location: "Outer Ring Road · Pre-Dawn Silence",
      bgImage: "https://static.wikia.nocookie.net/limbuscompany/images/3/37/Story_boat_sunset.png/revision/latest?cb=20231229064716",
      bgFallback: "https://limbuscompany.wiki.gg/images/Canto_V_Stage_Select_BG.png?899615",
      prompt:
        "You barely pull through a brutal operation that saved an entire block, yet nobody outside the company will ever know your name or say thank you. What thought stays with you?",
      hrNote: "Limbus Company leaves no plaques behind. By sunrise, the street barely looks like anyone bled on it.",
      options: [
        {
          key: "A",
          text: "'Fine by me. Applause from strangers changes nothing; the objective is logged and our squad walked away intact.'",
          scores: { outis: 3, meursault: 2, ishmael: 1 }
        },
        {
          key: "B",
          text: "'Still stings a little, doesn't it? Even without chasing fame, part of you still wants your struggle to matter out loud.'",
          scores: { rodion: 3, don: 3, sinclair: 2 }
        },
        {
          key: "C",
          text: "'Never did it for a medal anyway. As long as the execution stayed razor-sharp and nobody went soft, that's enough.'",
          scores: { ryoshu: 3, faust: 2, heathcliff: 1 }
        },
        {
          key: "D",
          text: "'Just relieved we made it back to quiet ground. Tomorrow will demand plenty; tonight it is enough simply to breathe.'",
          scores: { gregor: 3, yisang: 3, honglu: 2 }
        }
      ]
    },
    {
      id: 24,
      code: "PROTOCOL 24 // STRANGER WITH YOUR FACE",
      location: "Mephistopheles Cabin · First Light",
      bgImage: "https://static.wikia.nocookie.net/limbuscompany/images/e/eb/Story_mansion_rooftop.png/revision/latest?cb=20240518071320",
      bgFallback: "https://limbuscompany.wiki.gg/images/Canto_IX_Stage_Select_BG.png?5fe26f",
      prompt:
        "If a younger Mirror World version of you stepped aboard tomorrow wearing your face, what is the very first change in you they would notice?",
      hrNote: "The hardest person to face through the Mirror is rarely an enemy. It is whoever you used to be.",
      options: [
        {
          key: "A",
          text: "How much quieter and more observant I have become, keeping old storms tucked behind a steady, watchful gaze.",
          scores: { yisang: 3, faust: 3 }
        },
        {
          key: "B",
          text: "How warmly I still manage to smile, even after watching the City try its hardest to grind every soft edge away.",
          scores: { honglu: 3, gregor: 2, rodion: 1 }
        },
        {
          key: "C",
          text: "How stubbornly I still refuse to fold, even when more sensible people would have walked away miles ago.",
          scores: { don: 3, heathcliff: 2, sinclair: 2 }
        },
        {
          key: "D",
          text: "How cleanly I stripped away hesitation: fewer wasted words, sharper priorities, and zero comforting illusions left.",
          scores: { meursault: 3, outis: 1, ryoshu: 2 }
        }
      ]
    }
  ]
};
