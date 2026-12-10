/* KINETIQ — catalogue data. No build step, no backend. */
(function () {
  'use strict';

  var PRODUCTS = [
    {
      id: 'aero-loop-01',
      name: 'Aero Loop 01',
      category: 'Runners',
      price: 248,
      rating: 4.9,
      reviews: 214,
      badge: 'NEW',
      stock: 12,
      silhouette: 'runner',
      tagline: 'Ties itself. Judges you kindly.',
      desc: 'The daily runner that cinches before you finish waking up. A SoleOS 4.1 core reads your gait 120 times a second and softens the landing you did not see coming.',
      colors: [
        { name: 'Acid Static', main: '#D9FF43', accent: '#0D1009', sole: '#F4F0E3', detail: '#0D1009' },
        { name: 'Bone Signal', main: '#EFEAD9', accent: '#FF5B2E', sole: '#20241A', detail: '#12150D' },
        { name: 'Moss Circuit', main: '#2A3220', accent: '#D9FF43', sole: '#D9FF43', detail: '#EFEAD9' }
      ],
      sizes: [6, 7, 8, 9, 10, 11, 12, 13],
      soldOut: [13],
      specs: ['SoleOS 4.1 adaptive core', 'Holo-Lace cinch — 6 seconds', 'Lunar Foam with 38% regolith', 'ChromaWeave upper, 4 responsive tones'],
      tech: 'Self-lacing',
      fit: 'True to size · AI-Fit recommends your usual'
    },
    {
      id: 'halo-drift',
      name: 'Halo Drift',
      category: 'Runners',
      price: 312,
      rating: 4.8,
      reviews: 167,
      badge: 'HOT',
      stock: 7,
      silhouette: 'runner',
      tagline: 'Four millimetres of levitation. Zero grams of drama.',
      desc: 'A mag-lift outsole keeps the shoe hovering just above the pavement, absorbing impact before it reaches you. It feels like running downhill, permanently.',
      colors: [
        { name: 'Glacier', main: '#BFE7E4', accent: '#FF5B2E', sole: '#F4F0E3', detail: '#0D1009' },
        { name: 'Ember', main: '#FF6B3D', accent: '#1B2114', sole: '#EFEAD9', detail: '#12150D' },
        { name: 'Void', main: '#1B2114', accent: '#D9FF43', sole: '#D9FF43', detail: '#F1EDE0' }
      ],
      sizes: [6, 7, 8, 9, 10, 11, 12],
      soldOut: [6, 12],
      specs: ['MagLift outsole — 4 mm hover gap', 'SoleOS 4.1 gravity damping', 'Holo-Lace with auto-tension', 'Recycled lunar rubber, 62%'],
      tech: 'Levitating',
      fit: 'Runs slightly long · size down if between'
    },
    {
      id: 'neo-court-x',
      name: 'Neo Court X',
      category: 'Court',
      price: 196,
      rating: 4.7,
      reviews: 302,
      badge: '',
      stock: 18,
      silhouette: 'court',
      tagline: 'The court classic, rebuilt from swept-up starlight.',
      desc: 'A low, fast court shoe with a recycled lunar-rubber cupsole and a heel that refuses to slip. The kind of clean that makes people ask what year it is.',
      colors: [
        { name: 'Court White', main: '#F1EDDF', accent: '#FF5B2E', sole: '#EFEAD9', detail: '#14170F' },
        { name: 'Ink / Acid', main: '#171B12', accent: '#D9FF43', sole: '#EFEAD9', detail: '#F3EFE2' },
        { name: 'Clay', main: '#D29D82', accent: '#1B2114', sole: '#F4F0E3', detail: '#14170F' }
      ],
      sizes: [6, 7, 8, 9, 10, 11, 12, 13],
      soldOut: [7],
      specs: ['Regolith-rubber cupsole', 'Lockdown heel cage', 'Ventilated knit quarter', 'SoleOS court pivot plate'],
      tech: 'All-court',
      fit: 'True to size · narrow fit'
    },
    {
      id: 'gravity-well',
      name: 'Gravity Well',
      category: 'Concept',
      price: 480,
      rating: 5.0,
      reviews: 41,
      badge: 'LIMITED',
      stock: 3,
      silhouette: 'concept',
      tagline: 'A black hole for attention.',
      desc: 'Our concept floor, made wearable. A suspended carbon exoskeleton floats above a gravity-damped sole, so every step lands at a fraction of its usual weight.',
      colors: [
        { name: 'Singularity', main: '#151910', accent: '#D9FF43', sole: '#D9FF43', detail: '#D9FF43' },
        { name: 'Bone / Flare', main: '#EFEAD9', accent: '#FF5B2E', sole: '#FF5B2E', detail: '#12150D' },
        { name: 'Ice Field', main: '#A9CFD0', accent: '#D9FF43', sole: '#F4F0E3', detail: '#0D1009' }
      ],
      sizes: [7, 8, 9, 10, 11, 12, 13],
      soldOut: [6, 13],
      specs: ['Gravity damping — 0.2 g feel', 'Suspended carbon exoskeleton', 'Holo-Lace, no eyelets', 'Numbered 001–300, lunar salvage shell'],
      tech: 'Gravity damped',
      fit: 'True to size · adaptive interior'
    },
    {
      id: 'night-shift',
      name: 'Night Shift',
      category: 'Street',
      price: 220,
      rating: 4.8,
      reviews: 189,
      badge: 'HOT',
      stock: 9,
      silhouette: 'street',
      tagline: 'For the city after its second coffee.',
      desc: 'A high-top cut for the last train home. The ChromaWeave quarter shifts from moss to acid under streetlight, and the reflective Holo-Lace does the rest.',
      colors: [
        { name: 'After Dark', main: '#1C2216', accent: '#D9FF43', sole: '#EFEAD9', detail: '#F1EDE0' },
        { name: 'Concrete', main: '#B9B5A6', accent: '#FF5B2E', sole: '#1B2114', detail: '#12150D' },
        { name: 'Signal', main: '#D9FF43', accent: '#1B2114', sole: '#1B2114', detail: '#0D1009' }
      ],
      sizes: [6, 7, 8, 9, 10, 11, 12, 13],
      soldOut: [],
      specs: ['ChromaWeave upper — mood reactive', 'Reflective Holo-Lace channels', 'SoleOS street compound', 'Weather-sealed ankle collar'],
      tech: 'Mood reactive',
      fit: 'True to size · roomy toe box'
    },
    {
      id: 'luna-tread',
      name: 'Luna Tread',
      category: 'Boots',
      price: 340,
      rating: 4.9,
      reviews: 96,
      badge: 'NEW',
      stock: 14,
      silhouette: 'boot',
      tagline: 'Walk on the moon you already walked on.',
      desc: 'The shaft is thermo-cored, the tread is cast from 71% reclaimed lunar regolith, and the whole thing is rated to minus forty. City winters are now a downgrade.',
      colors: [
        { name: 'Regolith', main: '#C7C2B2', accent: '#FF5B2E', sole: '#EFEAD9', detail: '#171B12' },
        { name: 'Eclipse', main: '#1A1E15', accent: '#D9FF43', sole: '#262C1C', detail: '#F1EDE0' },
        { name: 'Dust', main: '#D8A88C', accent: '#1B2114', sole: '#F4F0E3', detail: '#14170F' }
      ],
      sizes: [6, 7, 8, 9, 10, 11, 12, 13],
      soldOut: [12],
      specs: ['Sole: 71% reclaimed lunar regolith', 'Thermo-core shaft, −40°C rated', 'Holo-Lace with locking buckle', 'Self-cleaning tread channels'],
      tech: 'Climate adaptive',
      fit: 'Roomy · wear thick socks, size down for slim'
    },
    {
      id: 'chroma-88',
      name: 'Chroma 88',
      category: 'Street',
      price: 265,
      rating: 4.7,
      reviews: 158,
      badge: 'DROP',
      stock: 11,
      silhouette: 'street',
      tagline: 'Your feet, but with a mood ring.',
      desc: 'A bio-sense heel pod reads temperature and stress, then feeds the ChromaWeave 3.0 upper. Calm turns it mint. A deadline turns it flare. You do not control it. That is the point.',
      colors: [
        { name: 'Mood Ring', main: '#9FE3C0', accent: '#FF5B2E', sole: '#F1EDDF', detail: '#12150D' },
        { name: 'Heatmap', main: '#FF8A5B', accent: '#D9FF43', sole: '#1B2114', detail: '#12150D' },
        { name: 'Cold Front', main: '#9AD9E8', accent: '#FF5B2E', sole: '#F4F0E3', detail: '#0D1009' }
      ],
      sizes: [6, 7, 8, 9, 10, 11, 12, 13],
      soldOut: [6],
      specs: ['ChromaWeave 3.0 — 16M state colours', 'Bio-sense heel pod', 'SoleOS mood engine', 'Recycled ocean polymer, 44%'],
      tech: 'Mood reactive',
      fit: 'True to size · adaptive knit'
    },
    {
      id: 'vector-court',
      name: 'Vector Court',
      category: 'Court',
      price: 184,
      rating: 4.6,
      reviews: 221,
      badge: '',
      stock: 21,
      silhouette: 'court',
      tagline: 'Clean lines. Dirty speeds.',
      desc: 'Stripped to the studs and rebuilt with a pivot plate that lets you turn on a coin. Off-court it reads like a design object; on-court it plays for keeps.',
      colors: [
        { name: 'Chalk / Lime', main: '#F0ECDE', accent: '#D9FF43', sole: '#D9FF43', detail: '#12150D' },
        { name: 'Ink', main: '#1B2114', accent: '#EFEAD9', sole: '#EFEAD9', detail: '#0D1009' },
        { name: 'Clay', main: '#C98E72', accent: '#D9FF43', sole: '#EFEAD9', detail: '#171B12' }
      ],
      sizes: [6, 7, 8, 9, 10, 11, 12, 13, 14],
      soldOut: [14],
      specs: ['Court pivot plate', 'Regolith-rubber herringbone', 'Single-piece toe cap', 'Breathable monofilament mesh'],
      tech: 'All-court',
      fit: 'True to size · snug midfoot'
    },
    {
      id: 'echo-runner',
      name: 'Echo Runner',
      category: 'Runners',
      price: 232,
      rating: 4.7,
      reviews: 133,
      badge: '',
      stock: 16,
      silhouette: 'runner',
      tagline: 'Your stride, sampled and sent back better.',
      desc: 'A stride-capture midsole samples 120 times a second, then returns nine percent more energy than you put in. Running with it feels suspiciously like cheating.',
      colors: [
        { name: 'Pulse', main: '#D8A18A', accent: '#1B2114', sole: '#EFEAD9', detail: '#0D1009' },
        { name: 'Static', main: '#E9E4D4', accent: '#D9FF43', sole: '#20241A', detail: '#14170F' },
        { name: 'Deep Field', main: '#253024', accent: '#FF5B2E', sole: '#F4F0E3', detail: '#EFEAD9' }
      ],
      sizes: [6, 7, 8, 9, 10, 11, 12, 13],
      soldOut: [6, 13],
      specs: ['Stride-capture midsole (120 Hz)', 'SoleOS Echo returns +9% energy', 'Recycled knit upper', 'Holo-Lace speed cinch'],
      tech: 'Energy return',
      fit: 'True to size · performance fit'
    },
    {
      id: 'mono-boot',
      name: 'Mono Boot',
      category: 'Boots',
      price: 296,
      rating: 4.8,
      reviews: 74,
      badge: '',
      stock: 8,
      silhouette: 'boot',
      tagline: 'One colour. Every weather.',
      desc: 'A seam-sealed single-piece shell with a climate-adaptive membrane. It is the boot you stop thinking about, which is the highest compliment a boot can get.',
      colors: [
        { name: 'Blackout', main: '#151913', accent: '#D9FF43', sole: '#D9FF43', detail: '#F1EDE0' },
        { name: 'Bone', main: '#E9E4D4', accent: '#1B2114', sole: '#1B2114', detail: '#12150D' },
        { name: 'Rust', main: '#A65E3E', accent: '#EFEAD9', sole: '#20241A', detail: '#EFEAD9' }
      ],
      sizes: [6, 7, 8, 9, 10, 11, 12, 13],
      soldOut: [7],
      specs: ['Single-piece seam-sealed shell', 'Climate-adaptive membrane', 'Lugged regolith outsole', 'Holo-Lace, 4-second cinch'],
      tech: 'All-weather',
      fit: 'True to size · structured shaft'
    },
    {
      id: 'prism-concept',
      name: 'Prism Concept',
      category: 'Concept',
      price: 420,
      rating: 4.9,
      reviews: 52,
      badge: 'LIMITED',
      stock: 5,
      silhouette: 'concept',
      tagline: 'Refracts first. Asks later.',
      desc: 'A refractive polymer shell that turns every streetlight into a small event. The levitating outsole runs 72 hours between charges, which is longer than most of our friendships.',
      colors: [
        { name: 'Prism', main: '#A9E8C9', accent: '#FF5B2E', sole: '#D9FF43', detail: '#12150D' },
        { name: 'Halo', main: '#EFEAD9', accent: '#D9FF43', sole: '#D9FF43', detail: '#14170F' },
        { name: 'Iris', main: '#9AABD9', accent: '#D9FF43', sole: '#F4F0E3', detail: '#10130C' }
      ],
      sizes: [7, 8, 9, 10, 11, 12],
      soldOut: [7, 12],
      specs: ['Refractive polymer shell', 'Levitating outsole, 72 h reserve', 'Spectrum-shift upper, 16M tones', 'Numbered to 300 pairs'],
      tech: 'Levitating',
      fit: 'True to size · sculpted footbed'
    },
    {
      id: 'soft-shell',
      name: 'Soft Shell',
      category: 'Street',
      price: 178,
      rating: 4.6,
      reviews: 290,
      badge: '',
      stock: 23,
      silhouette: 'street',
      tagline: 'A hug for your feet. Engineered.',
      desc: 'A memory-knit sock upper that gets better after the first week. CloudFoam underfoot, 88% recycled content, and absolutely no break-in period.',
      colors: [
        { name: 'Bone / Moss', main: '#E9E5D7', accent: '#2A3220', sole: '#2A3220', detail: '#12150D' },
        { name: 'Lichen', main: '#9AA37F', accent: '#D9FF43', sole: '#F4F0E3', detail: '#12150D' },
        { name: 'Char', main: '#2B2F26', accent: '#FF5B2E', sole: '#EFEAD9', detail: '#F1EDE0' }
      ],
      sizes: [6, 7, 8, 9, 10, 11, 12, 13, 14],
      soldOut: [],
      specs: ['Memory-knit sock upper', 'CloudFoam midsole', 'Anti-stress flex grooves', 'Recycled content, 88%'],
      tech: 'CloudFoam',
      fit: 'Runs snug · size up if between'
    },
    {
      id: 'orbit-trainer',
      name: 'Orbit Trainer',
      category: 'Runners',
      price: 274,
      rating: 4.8,
      reviews: 118,
      badge: '',
      stock: 10,
      silhouette: 'runner',
      tagline: 'Low gravity. High standards.',
      desc: 'Our stability trainer for people who keep signing up for things. A wider base, a heel lock that actually locks, and a foam stack that makes the fifth kilometre feel like the first.',
      colors: [
        { name: 'Acid Orbit', main: '#D9FF43', accent: '#1B2114', sole: '#EFEAD9', detail: '#0D1009' },
        { name: 'Lunar', main: '#E9E4D4', accent: '#D9FF43', sole: '#D9FF43', detail: '#14170F' },
        { name: 'Midnight', main: '#20261A', accent: '#FF5B2E', sole: '#EFEAD9', detail: '#F1EDE0' }
      ],
      sizes: [6, 7, 8, 9, 10, 11, 12, 13],
      soldOut: [6],
      specs: ['Low-gravity foam stack', 'SoleOS 4.1 stability core', 'Holo-Lace with heel lock', 'Breathable orbital mesh'],
      tech: 'Stability',
      fit: 'True to size · medium width'
    },
    {
      id: 'solace-hi',
      name: 'Solace Hi',
      category: 'Boots',
      price: 318,
      rating: 4.7,
      reviews: 63,
      badge: '',
      stock: 13,
      silhouette: 'boot',
      tagline: 'Shelter, but make it footwear.',
      desc: 'A hover-assist heel takes two millimetres off every step, and solar-charged warmth cells keep the shaft at a civilised 21°C. For people whose commute is a small expedition.',
      colors: [
        { name: 'Shelter', main: '#2A3220', accent: '#D9FF43', sole: '#EFEAD9', detail: '#F1EDE0' },
        { name: 'Sand', main: '#C9B79B', accent: '#FF5B2E', sole: '#262C1C', detail: '#171B12' },
        { name: 'Moss', main: '#6D7960', accent: '#EFEAD9', sole: '#20241A', detail: '#EFEAD9' }
      ],
      sizes: [6, 7, 8, 9, 10, 11, 12, 13],
      soldOut: [],
      specs: ['Climate-adaptive shearling lining', 'Hover-assist heel, 2 mm', 'All-terrain regolith grip', 'Solar-charged warmth cells'],
      tech: 'Hover assist',
      fit: 'True to size · generous calf'
    }
  ];

  var DROPS = [
    {
      id: 'drop-014',
      index: '014',
      name: 'Solstice Hour',
      productId: 'halo-drift',
      label: 'LIVE NOW',
      dateLine: 'CLOSES SOON',
      desc: 'Halo Drift in three sun-bleached colourways. 300 pairs, no restock, one very smug AI.',
      filter: 'Runners',
      cta: 'Shop the drop'
    },
    {
      id: 'drop-015',
      index: '015',
      name: 'Chroma Static',
      productId: 'chroma-88',
      label: '31 DEC',
      dateLine: 'NEXT DROP',
      desc: 'The mood-ring release, with a live colour-mixing booth in Neo-Kyoto.',
      filter: 'Street',
      cta: 'Preview'
    },
    {
      id: 'drop-016',
      index: '016',
      name: 'Lunar Salvage',
      productId: 'luna-tread',
      label: '18 JAN',
      dateLine: 'QUEUED',
      desc: 'Boots built from the 2046 orbital clean-up. Certified moon dust.',
      filter: 'Boots',
      cta: 'Preview'
    }
  ];

  var LIVE_EVENTS = [
    { person: 'Yara O.', city: 'Neo-Kyoto', action: 'secured', productId: 'halo-drift', ago: 'just now' },
    { person: 'Milo K.', city: 'Berlin 2047', action: 'added', productId: 'chroma-88', ago: '1 min' },
    { person: 'Sena A.', city: 'Lunar Gateway', action: 'AI-fitted', productId: 'gravity-well', ago: '2 min' },
    { person: 'Iris V.', city: 'São Paulo', action: 'secured', productId: 'aero-loop-01', ago: '3 min' },
    { person: 'Theo R.', city: 'Seoul Vertical', action: 'saved', productId: 'prism-concept', ago: '4 min' },
    { person: 'Nadia F.', city: 'Cairo Arcology', action: 'secured', productId: 'luna-tread', ago: '5 min' },
    { person: 'Juno P.', city: 'Reykjavík', action: 'added', productId: 'night-shift', ago: '6 min' },
    { person: 'Kai M.', city: 'Tokyo Bay', action: 'secured', productId: 'echo-runner', ago: '8 min' },
    { person: 'Lena S.', city: 'Lisbon', action: 'saved', productId: 'solace-hi', ago: '9 min' },
    { person: 'Ari D.', city: 'Oslo', action: 'secured', productId: 'vector-court', ago: '11 min' }
  ];

  var CATEGORIES = ['All', 'Runners', 'Street', 'Court', 'Boots', 'Concept'];

  window.KINETIQ = window.KINETIQ || {};
  window.KINETIQ.products = PRODUCTS;
  window.KINETIQ.drops = DROPS;
  window.KINETIQ.liveEvents = LIVE_EVENTS;
  window.KINETIQ.categories = CATEGORIES;
})();
