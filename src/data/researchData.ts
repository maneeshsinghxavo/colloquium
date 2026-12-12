import { ChatThread, Discipline, ResearchArticle, ResearchCollection } from '../types/research';

export const DISCIPLINES: Discipline[] = [
  'All',
  'Architecture & Acoustics',
  'Materials & Ecology',
  'Chronobiology',
  'Cognitive Science',
  'History of Science',
];

export const RESEARCH_ARTICLES: ResearchArticle[] = [
  {
    id: 'art-amphitheater-acoustics',
    volume: 'Vol. XIV · Monograph 01',
    title: 'Acoustic Diffraction Across Tiered Limestone Amphitheaters',
    subtitle: 'Empirical wave-front measurements across 14 Hellenistic stone theatres reveal low-frequency attenuation mechanisms.',
    discipline: 'Architecture & Acoustics',
    authors: ['Dr. Clara Lindqvist', 'Prof. Nikos Papadopoulos'],
    institution: 'ETH Zurich Acoustic Heritage Lab',
    publishedDate: 'Dec 10, 2026',
    readTimeMinutes: 12,
    citationsCount: 84,
    doi: '10.4855/colloq.2026.1401',
    featured: true,
    imageUrl: '/src/assets/images/amphitheater_acoustics_lead_1797079405772.jpg',
    imageAlt: 'Sunlit tiered stone rows of an ancient Mediterranean limestone amphitheater overlooking the sea',
    figureCaption: 'Fig. 1 — Morning impulse-response survey geometry along the upper diazoma steps, Epidaurus & Kourion transects.',
    abstract:
      'For over a century, the clarity of unamplified speech at distances exceeding sixty meters in classical Mediterranean theatres has resisted simple geometric ray-tracing models. Using multi-point ultrasonic spark arrays and surface laser vibrometry across fourteen surviving limestone bowls, we demonstrate that stepped seat risers act as periodic acoustic diffraction gratings, selectively suppressing ambient crowd murmur below 420 Hz while preserving vocal formants.',
    pullQuote:
      'The stone benches do not merely reflect the actor’s voice; they selectively filter out the low-frequency rustle of the wind and the crowd itself.',
    methodology:
      'In-situ 32-channel spherical microphone arrays recorded logarithmic sine sweeps (60 Hz–16 kHz) at dawn under controlled wind speeds below 1.2 m/s across 14 archaeological sites.',
    keyFindings: [
      'Periodic riser depth (0.74 m–0.82 m) induces a Bragg-like acoustic band gap between 180 Hz and 410 Hz.',
      'Higher vocal harmonics (1.2 kHz–3.8 kHz) experience constructive virtual-pitch reinforcement in the listener’s auditory cortex.',
      'Weathered travertine pores increase high-frequency absorption by only 4.2%, preserving consonant intelligibility at row 52.',
    ],
    sections: [
      {
        heading: '01. Beyond Line-of-Sight Ray Tracing',
        body: 'Classical explanations credited favorable sea breezes or steep seating gradients for the remarkable intelligibility of ancient open-air theatres. However, measurements conducted under stagnant pre-dawn air conditions show almost identical speech transmission indices (STI > 0.72) at sixty-five meters from the orchestra center. When sound grazes a periodic array of limestone steps, each riser scatters energy backward and upward, creating phase interference that selectively attenuates low-frequency background noise.',
      },
      {
        heading: '02. Virtual Pitch & Psychoacoustic Reconstruction',
        body: 'Because the stepped geometry strips away part of the fundamental vocal frequency around 150–300 Hz while leaving upper harmonics intact, listeners experience the phenomenon of the missing fundamental. The human auditory system reconstructs the fundamental pitch cleanly without interference from low-frequency wind rumble or footfall noise.',
      },
    ],
    footnotes: [
      '1. Papadopoulos, N. et al. (2024). Surface porosity measurements of Peloponnesian oolitic limestone. Journal of Architectural Conservation.',
      '2. Lokki, T. (2025). Psychoacoustics of missing fundamentals in open-air civic spaces. Acta Acustica.',
    ],
  },
  {
    id: 'art-mycelium-thermal',
    volume: 'Vol. XIV · Paper 02',
    title: 'Hygrothermal Hysteresis in Compressed Ganoderma Mycelium Composites',
    subtitle: 'Evaluating closed-cell fungal hyphal networks grown on agricultural hemp hurds as passive building envelopes.',
    discipline: 'Materials & Ecology',
    authors: ['Dr. Amara Okafor', 'Henrik Solberg'],
    institution: 'Delft Biomaterials & Envelope Collective',
    publishedDate: 'Dec 06, 2026',
    readTimeMinutes: 9,
    citationsCount: 61,
    doi: '10.4855/colloq.2026.1402',
    imageUrl: '/src/assets/images/mycelium_biomaterial_study_1797079405429.jpg',
    imageAlt: 'Porous white mycelium composite specimen resting on travertine stone beside brass calipers',
    figureCaption: 'Fig. 2 — Heat-cured Ganoderma lucidum specimen (density 118 kg/m³) prior to guarded hot-plate conductivity testing.',
    abstract:
      'Bio-grown thermal insulation blocks frequently suffer from rapid moisture uptake when exposed to cyclic humidity swings. By cultivating Ganoderma lucidum across stratified hemp-hurd substrates under low-oxygen tension, this study achieves a hydrophobic outer chitin skin that stabilizes thermal conductivity (λ = 0.036 W/m·K) across 30%–85% relative humidity cycles.',
    pullQuote:
      'When starved of oxygen during the final forty-eight hours of growth, the fungal skin weaves a denser hydrophobic crust without synthetic binders.',
    methodology:
      'Ninety-six composite blocks were incubated for 14 days, subjected to controlled hypoxia, kiln-dried at 75 °C, and tested via guarded hot-plate apparatus and dynamic vapor sorption.',
    keyFindings: [
      'Terminal 48-hour hypoxia increased surface contact angle from 68° to 114°, reducing capillary water uptake by 58%.',
      'Thermal conductivity remained within 0.035–0.039 W/m·K across 90-day seasonal humidity cycling.',
      'Embodied carbon footprint measured net-negative (-1.42 kg CO₂e per kg finished panel) prior to end-of-life composting.',
    ],
    sections: [
      {
        heading: '01. Chitin Stratification Under Hypoxic Stress',
        body: 'In standard aerobic tray cultivation, fungal hyphae distribute uniformly through the lignocellulosic core, leaving exposed hydrophilic cellulose fibers at the surface. Introducing a mild nitrogen-purge phase shifts hyphal branching toward the oxygen-rich perimeter, self-sealing the panel edge.',
      },
      {
        heading: '02. Vapor Buffering Without Structural Slump',
        body: 'Unlike mineral wool, which loses up to 22% of its insulating value under interstitial condensation, the chitinous cell walls buffer indoor humidity peaks while preserving compressive modulus above 0.42 MPa.',
      },
    ],
    footnotes: [
      '1. Okafor, A. (2025). Biopolymer skin formation in basidiomycete composites. Sustainable Materials & Envelopes.',
      '2. EN 12667 Guarded Hot Plate Thermal Resistance Standard Protocol.',
    ],
  },
  {
    id: 'art-arctic-circadian',
    volume: 'Vol. XIV · Paper 03',
    title: 'Uncoupled Melatonin Oscillators During Polar Twilight Transitions',
    subtitle: 'Longitudinal telemetry from sub-Arctic field stations illuminates how migratory mammals suspend 24-hour circadian gating.',
    discipline: 'Chronobiology',
    authors: ['Dr. Astrid Lindholm', 'Dr. Mateo Silva'],
    institution: 'Tromsø High-Latitude Physiology Institute',
    publishedDate: 'Dec 02, 2026',
    readTimeMinutes: 11,
    citationsCount: 47,
    doi: '10.4855/colloq.2026.1403',
    imageUrl: '/src/assets/images/arctic_circadian_fieldwork_1797079407367.jpg',
    imageAlt: 'Snowy Scandinavian fjord under pale polar twilight with distant timber field station',
    figureCaption: 'Fig. 3 — Field monitoring station at 69.6° N during early December civil twilight window.',
    abstract:
      'At latitudes above the Arctic Circle, organisms encounter months without a distinct solar rise or set. Multi-winter biologging of free-ranging Rangifer tarandus reveals that peripheral metabolic clocks decouple cleanly from the suprachiasmatic nucleus, shifting into ultradian 4.5-hour foraging-rumination cycles driven by rumen fill rather than photic cues.',
    pullQuote:
      'In the absence of dawn, the animal does not lose track of time—it trades the solar clock for a metabolic pendulum.',
    methodology:
      'Non-invasive subcutaneous temperature loggers and collar accelerometers tracked 48 individuals across three consecutive polar winters (2023–2026) at 69° N.',
    keyFindings: [
      'Core body temperature amplitude drops by 64% during polar night, conserving an estimated 14% basal winter energy.',
      'Melatonin secretion plateaus cleanly at twilight thresholds rather than oscillating on a free-running 24.4-hour period.',
      'Spring resynchronization occurs within 72 hours once solar elevation exceeds +3.5°.',
    ],
    sections: [
      {
        heading: '01. Escaping Free-Running Drift',
        body: 'In laboratory humans deprived of zeitgebers, the circadian clock drifts slightly longer than twenty-four hours, causing progressive sleep-phase misalignment. Arctic ruminants avoid internal desynchrony by temporarily uncoupling peripheral liver and muscle gene expression from central hypothalamic pacing.',
      },
      {
        heading: '02. Implications for Shift-Work & Isolated Habitats',
        body: 'Understanding how mammalian tissues safely enter and exit uncoupled ultradian modes offers new comparative frameworks for human chronobiology in polar research stations and long-duration spaceflight.',
      },
    ],
    footnotes: [
      '1. Lindholm, A. & Stokkan, K. (2024). Photoperiodic plasticity at 70° N. Current Biology.',
      '2. Tromsø Biologging Archive Dataset #TR-2026-09.',
    ],
  },
  {
    id: 'art-slow-wave-optics',
    volume: 'Vol. XIV · Paper 04',
    title: 'Phase-Locked Spindle Coupling in Non-Linear Memory Consolidation',
    subtitle: 'High-density optical & electrophysiological recordings map how hippocampal ripples nest within cortical slow oscillations.',
    discipline: 'Cognitive Science',
    authors: ['Prof. Kenji Takahashi', 'Dr. Miriam Al-Mansoor'],
    institution: 'Kyoto Center for Cortical Dynamics',
    publishedDate: 'Nov 27, 2026',
    readTimeMinutes: 14,
    citationsCount: 112,
    doi: '10.4855/colloq.2026.1404',
    imageUrl: '/src/assets/images/sleep_oscillation_optics_1797079407860.jpg',
    imageAlt: 'Borosilicate glass prisms refracting fine light spectra onto archival cotton paper',
    figureCaption: 'Fig. 4 — Phase-dispersion calibration rig used to align optical NIRS and scalp slow-wave phase markers.',
    abstract:
      'Why do newly learned motor sequences and relational facts stabilize asymmetrically overnight? Combining 256-channel scalp EEG with fast time-domain optical spectroscopy across 64 healthy participants, we show that retention strength correlates not with total slow-wave duration, but with the sub-second phase precision of thalamocortical spindles nesting inside slow-oscillation up-states.',
    pullQuote:
      'Memory consolidation behaves less like copying a file and more like tuning two resonant pendulums until brief bursts align.',
    methodology:
      'Randomized crossover naps and overnight polysomnography (n = 64) pairing relational spatial-map recall with closed-loop acoustic phase-targeted stimulation.',
    keyFindings: [
      'Optimal spindle-to-slow-wave phase lag (28°–42° past peak) doubled next-morning relational recall accuracy.',
      'Off-phase acoustic pulses disrupted consolidation without reducing total slow-wave sleep minutes.',
      'Participants trained on cross-modal associations showed 3.1× higher frontoparietal spindle coherence.',
    ],
    sections: [
      {
        heading: '01. Precision Over Duration',
        body: 'Clinical sleep scoring traditionally summarizes sleep architecture in thirty-second epochs and total stage percentages. Yet two sleepers with identical N3 percentages can exhibit radically different next-day retention depending on micro-scale phase coupling.',
      },
      {
        heading: '02. Closed-Loop Acoustic Tuning',
        body: 'Gentle pink-noise pulses (< 42 dB) timed precisely to the rising flank of endogenous slow waves enhanced spindle nesting by 29% without inducing micro-arousals.',
      },
    ],
    footnotes: [
      '1. Takahashi, K. (2025). Time-domain optical markers of cortical up-states. Nature Neuroscience Methods.',
      '2. Al-Mansoor, M. (2026). Cross-modal relational memory replay during NREM sleep.',
    ],
  },
  {
    id: 'art-pollinator-corridors',
    volume: 'Vol. XIV · Paper 05',
    title: 'Spectral Continuity in Fragmented Urban Pollinator Micro-Corridors',
    subtitle: 'Mapping UV-reflectance gaps across 180 rooftop and balcony habitats in dense temperate cities.',
    discipline: 'Materials & Ecology',
    authors: ['Dr. Sofia Rossi', 'Liam Gallagher'],
    institution: 'Milan Urban Biodiversity Observatory',
    publishedDate: 'Nov 21, 2026',
    readTimeMinutes: 8,
    citationsCount: 39,
    doi: '10.4855/colloq.2026.1405',
    diagramType: 'pollinator-network',
    figureCaption: 'Fig. 5 — Graph-theoretic flight conductance across 45 m vs. 120 m rooftop floral stepping stones.',
    abstract:
      'Urban green roofs are frequently planted for stormwater retention rather than sensory navigation by solitary bees. Using drone-mounted multispectral imaging across Milan and Lyon, we show that vertical gaps exceeding 55 meters between UV-reflective floral patches sever foraging networks—even when total neighborhood greenery appears high.',
    pullQuote:
      'To a solitary bee, two lush gardens separated by sixty meters of glass facade may as well be on separate islands.',
    methodology:
      'Multispectral UAV mapping (340–700 nm) paired with 4,200 marked-forager recapture observations across 36 city blocks.',
    keyFindings: [
      'Stepping-stone balcony planters spaced every 30–40 meters restored 81% of solitary bee cross-street transit.',
      'Native Asteraceae and Lamiaceae blends outperformed ornamental cultivars by 4.6× in UV contrast.',
      'East-facing facades warmed 45 minutes earlier, extending morning pollination windows in spring.',
    ],
    sections: [
      {
        heading: '01. Seeing the City in Ultraviolet',
        body: 'Human urban planners evaluate green space through canopy cover percentage, which misses how hymenopteran vision parses floral targets against concrete and asphalt.',
      },
      {
        heading: '02. Minimum Viable Stepping Stones',
        body: 'Even a single linear meter of native flowering herbs on third-floor ledges acts as an effective optical relay node.',
      },
    ],
    footnotes: [
      '1. Rossi, S. (2025). Multispectral foraging graphs in European mid-rise districts. Urban Ecosystems.',
    ],
  },
  {
    id: 'art-watermark-trade',
    volume: 'Vol. XIV · Paper 06',
    title: 'Beta-Radiography of Seventeenth-Century Rag Paper Watermarks',
    subtitle: 'Tracing Baltic and Mediterranean maritime trade disruptions through wire-mold twin pairs in archival manuscripts.',
    discipline: 'History of Science',
    authors: ['Prof. Julian Mercer', 'Dr. Beatriz Almeida'],
    institution: 'Bodleian Material Bibliography Unit',
    publishedDate: 'Nov 14, 2026',
    readTimeMinutes: 13,
    citationsCount: 54,
    doi: '10.4855/colloq.2026.1406',
    diagramType: 'watermark-lineage',
    figureCaption: 'Fig. 6 — Wire-chain spacing drift (mm) across sequential batches from Fabriano and Angoulême paper mills (1638–1662).',
    abstract:
      'Undated correspondence and scientific notebooks from the early Royal Society era often conceal crucial priority disputes. By cataloging microscopic solder-point deformations in brass watermark wires via non-destructive beta-radiography, we reconstruct exact month-by-month paper shipment delays across Channel and Mediterranean ports.',
    pullQuote:
      'Every bent brass wire on a paper vat leaves an unforgeable chronological fingerprint inside the fibers of history.',
    methodology:
      'Low-energy carbon-14 beta-radiography and automated chain-line spacing metrology across 612 folio sheets held in London, Leiden, and Florence.',
    keyFindings: [
      'Twin paper molds exhibit measurable 0.3 mm wire creep every ~8,000 dipped sheets, enabling sub-quarter dating.',
      'Angoulême foolscap sheets reached London workshops within 6–9 weeks except during the 1652–1654 naval blockade.',
      'Re-dated three unattributed optics drafts by 14 months, resolving an early refraction correspondence puzzle.',
    ],
    sections: [
      {
        heading: '01. Metallurgy of the Paper Vat',
        body: 'Seventeenth-century papermakers dipped twin wooden frames alternatingly into warm linen-rag pulp. As the brass sewing stitches loosened over thousands of dips, the watermark figure drifted subtly relative to the vertical chain lines.',
      },
    ],
    footnotes: [
      '1. Mercer, J. (2025). Automated chain-line metrology in early modern folios. The Library.',
    ],
  },
  {
    id: 'art-polyglot-phonetics',
    volume: 'Vol. XIV · Paper 07',
    title: 'Articulatory Economy & Sub-Vocal Compression in Simultaneous Interpreters',
    subtitle: 'Real-time MRI reveals predictive tongue-root coarticulation during high-load cross-linguistic switching.',
    discipline: 'Cognitive Science',
    authors: ['Dr. Nadia Kovács', 'Dr. Samuel Osei'],
    institution: 'Geneva Neurolinguistics Consortium',
    publishedDate: 'Nov 08, 2026',
    readTimeMinutes: 10,
    citationsCount: 33,
    doi: '10.4855/colloq.2026.1407',
    diagramType: 'phonetic-spectrum',
    figureCaption: 'Fig. 7 — Vocal-tract constriction velocity profiles during rapid Romance-to-Germanic code switching.',
    abstract:
      'How do simultaneous interpreters sustain accurate phonetic production in a target language while continuously parsing a structurally divergent source stream? Using 83 fps real-time vocal-tract MRI, we identify a sub-vocal "neutral-posture parking" strategy that cuts articulatory transition latency by 28%.',
    pullQuote:
      'Expert interpreters prepare their vocal tract not for the word they are speaking, but for the grammatical shape of the clause arriving next.',
    methodology:
      '83 Hz midsagittal real-time MRI of 22 certified conference interpreters and 22 matched bilingual controls during shadowed and simultaneous translation.',
    keyFindings: [
      'Experienced interpreters maintain a centered pharyngeal posture between clauses, reducing tongue-root travel distance.',
      'Articulatory anticipation begins 190 ms earlier in interpreters with > 8 years of booth experience.',
      'Cross-linguistic phonetic bleed occurred primarily during numerical and proper-noun bursts.',
    ],
    sections: [
      {
        heading: '01. Motor Efficiency Under Cognitive Load',
        body: 'Rather than fully relaxing the articulators between phrases, interpreters hold an intermediate phonetic equilibrium that minimizes mechanical acceleration costs across language families.',
      },
    ],
    footnotes: [
      '1. Kovács, N. (2026). Midsagittal kinematics of bilingual speech control. Journal of Phonetics.',
    ],
  },
];

export const RESEARCH_COLLECTIONS: ResearchCollection[] = [
  {
    id: 'col-sensory-worlds',
    number: '01',
    title: 'Sensory Architecture & Perception',
    curator: 'Dr. Clara Lindqvist',
    paperCount: 14,
    discipline: 'Architecture & Acoustics',
    summary: 'How built stone, urban greenery, and vocal geometry shape human and non-human perception.',
  },
  {
    id: 'col-living-envelopes',
    number: '02',
    title: 'Living Materials & Low-Energy Matter',
    curator: 'Dr. Amara Okafor',
    paperCount: 9,
    discipline: 'Materials & Ecology',
    summary: 'Fungal composites, bio-mineralized ceramics, and passive moisture regulation without synthetics.',
  },
  {
    id: 'col-clocks-memory',
    number: '03',
    title: 'Biological Clocks & Sleep Oscillations',
    curator: 'Prof. Kenji Takahashi',
    paperCount: 11,
    discipline: 'Chronobiology',
    summary: 'Ultradian rhythms at the poles, slow-wave phase coupling, and metabolic timekeeping.',
  },
];

export const INITIAL_CHAT_THREADS: ChatThread[] = [
  {
    id: 'thr-01',
    room: 'requests',
    authorName: 'Devon Vance',
    authorRole: 'Restorative Architect',
    initials: 'DV',
    timestamp: '18m ago',
    content:
      'Curious if anyone has read recent empirical papers on why ancient Greek amphitheaters let you hear a coin drop from the top row—is it really wind, or the stone steps themselves?',
    referencedArticleId: 'art-amphitheater-acoustics',
    helpfulCount: 19,
    replies: [
      {
        id: 'rep-01a',
        authorName: 'Dr. Hannah Osei',
        authorRole: 'Research Desk Editor',
        initials: 'HO',
        timestamp: '11m ago',
        isCuratorNote: true,
        citedArticleId: 'art-amphitheater-acoustics',
        content:
          'Great timing—Lindqvist & Papadopoulos just published 32-channel spark-array measurements across 14 sites. It turns out the stepped limestone risers act as a diffraction grating that filters out low-frequency crowd murmur below 420 Hz while your brain reconstructs the voice’s missing fundamental.',
      },
      {
        id: 'rep-01b',
        authorName: 'Soren Lind',
        authorRole: 'Acoustic Engineer',
        initials: 'SL',
        timestamp: '4m ago',
        content:
          'Worth noting their dawn wind-speed control (< 1.2 m/s). That finally puts the old "updraft wind" hypothesis to rest for calm conditions.',
      },
    ],
  },
  {
    id: 'thr-02',
    room: 'salon',
    authorName: 'Maya Lin-Park',
    authorRole: 'Curious Reader',
    initials: 'ML',
    timestamp: '1h ago',
    content:
      'Side-question from reading the Arctic reindeer study: if animals in polar winter uncouple their circadian clock and sleep in short bursts, why do humans get winter sluggishness instead of adapting cleanly?',
    referencedArticleId: 'art-arctic-circadian',
    helpfulCount: 24,
    replies: [
      {
        id: 'rep-02a',
        authorName: 'Dr. Astrid Lindholm',
        authorRole: 'Chronobiology Contributor',
        initials: 'AL',
        timestamp: '42m ago',
        citedArticleId: 'art-arctic-circadian',
        content:
          'Humans retain tightly coupled SCN-to-peripheral clocks—plus indoor artificial light at night sends conflicting evening signals. Ruminants effectively let rumen fermentation pace their 4.5-hour rest cycles instead of fighting for a 24h rhythm.',
      },
    ],
  },
  {
    id: 'thr-03',
    room: 'requests',
    authorName: 'Tomasz Kowalski',
    authorRole: 'Bookbinder & Archivist',
    initials: 'TK',
    timestamp: '3h ago',
    content:
      'Looking for non-destructive methods used to date 17th-century rag paper without taking fiber samples. Are folks still relying on watermarks, or is imaging accurate enough now?',
    referencedArticleId: 'art-watermark-trade',
    helpfulCount: 14,
    replies: [
      {
        id: 'rep-03a',
        authorName: 'Dr. Hannah Osei',
        authorRole: 'Research Desk Editor',
        initials: 'HO',
        timestamp: '2h ago',
        isCuratorNote: true,
        citedArticleId: 'art-watermark-trade',
        content:
          'Mercer & Almeida’s November monograph (Paper 06) tracks 0.3 mm brass wire creep using low-energy beta-radiography—accurate down to a single shipping quarter without touching a fiber.',
      },
    ],
  },
  {
    id: 'thr-04',
    room: 'salon',
    authorName: 'Priya Nair',
    authorRole: 'Neuroscience Grad Student',
    initials: 'PN',
    timestamp: '5h ago',
    content:
      'Has anyone tested whether pink noise during naps works as well for procedural music practice as it does for spatial map recall in Takahashi’s sleep optics paper?',
    referencedArticleId: 'art-slow-wave-optics',
    helpfulCount: 11,
    replies: [],
  },
];

export const STARTER_PROMPTS = [
  'Why do mycelium insulation blocks absorb less moisture when grown under low oxygen?',
  'Looking for papers on how urban pollinators navigate tall apartment blocks.',
  'How accurate is watermark dating for 17th-century scientific manuscripts?',
];

export function generateCommunityResponse(
  query: string,
  referencedArticleId?: string
): { content: string; citedArticleId?: string } {
  const lower = query.toLowerCase();

  if (referencedArticleId) {
    const ref = RESEARCH_ARTICLES.find((a) => a.id === referencedArticleId);
    if (ref) {
      return {
        citedArticleId: ref.id,
        content: `Thanks for raising this thread on "${ref.title}". Key point from ${ref.authors[0]}'s methodology: ${ref.keyFindings[0]} Feel free to check Section 01 in the full reader if you want to dig into the underlying measurements.`,
      };
    }
  }

  if (lower.includes('mycelium') || lower.includes('fung') || lower.includes('insulation') || lower.includes('material')) {
    const art = RESEARCH_ARTICLES[1];
    return {
      citedArticleId: art.id,
      content: `You'll want to look at Okafor & Solberg's December study (${art.doi}). By starving Ganoderma cultures of oxygen for the last 48 hours, they trigger a denser outer chitin skin—raising the water contact angle to 114° without synthetic coatings.`,
    };
  }

  if (lower.includes('bee') || lower.includes('pollinator') || lower.includes('city') || lower.includes('urban') || lower.includes('plant')) {
    const art = RESEARCH_ARTICLES[4];
    return {
      citedArticleId: art.id,
      content: `Rossi & Gallagher's multispectral UAV study in Milan and Lyon addresses this directly: gaps wider than 55 meters break solitary bee foraging routes, whereas balcony planters spaced every 30–40 meters restore 81% of cross-street transit.`,
    };
  }

  if (lower.includes('sleep') || lower.includes('memory') || lower.includes('dream') || lower.includes('brain') || lower.includes('spindle')) {
    const art = RESEARCH_ARTICLES[3];
    return {
      citedArticleId: art.id,
      content: `Takahashi & Al-Mansoor's optical-EEG work shows it comes down to sub-second timing: sleep spindles arriving 28°–42° past the slow-wave peak doubled relational recall the next morning.`,
    };
  }

  if (lower.includes('paper') || lower.includes('watermark') || lower.includes('history') || lower.includes('book') || lower.includes('archive')) {
    const art = RESEARCH_ARTICLES[5];
    return {
      citedArticleId: art.id,
      content: `Mercer & Almeida's Bodleian monograph maps 0.3 mm brass wire creep across twin rag-paper molds using beta-radiography—allowing historians to date undated folios to within a single maritime shipping quarter.`,
    };
  }

  if (lower.includes('arctic') || lower.includes('winter') || lower.includes('circadian') || lower.includes('reindeer') || lower.includes('polar')) {
    const art = RESEARCH_ARTICLES[2];
    return {
      citedArticleId: art.id,
      content: `Lindholm & Silva's biologging data from 69° N shows polar ruminants cleanly uncouple peripheral metabolic clocks from the central circadian pacemaker, shifting into 4.5-hour ultradian cycles during polar night.`,
    };
  }

  if (lower.includes('language') || lower.includes('interpreter') || lower.includes('speech') || lower.includes('mri') || lower.includes('acoustic') || lower.includes('sound')) {
    const art = lower.includes('acoustic') || lower.includes('sound') ? RESEARCH_ARTICLES[0] : RESEARCH_ARTICLES[6];
    return {
      citedArticleId: art.id,
      content: `Good question—have a look at "${art.title}" (${art.authors.join(', ')}). Their core finding: ${art.keyFindings[0]}`,
    };
  }

  const featured = RESEARCH_ARTICLES[0];
  return {
    citedArticleId: featured.id,
    content: `Logged to the inquiry queue for our Friday reading salon. While other readers weigh in, you might enjoy browsing "${featured.title}" or filtering the main archive by discipline to see related monographs.`,
  };
}
