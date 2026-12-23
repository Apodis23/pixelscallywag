// RimReps Wheelchair-Only Exercise Database (26 exercises: 22 upper-body/core/cardio/shoulder + 4 optional gentle legs)
window.RRData = (function() {
  const INTENSITIES = {
    light:  { id: 'light',  work: 30, rest: 20 },
    medium: { id: 'medium', work: 40, rest: 15 },
    full:   { id: 'full',   work: 50, rest: 12 }
  };

  const CATEGORIES = [
    { id: 'strength', color: '#FF6B2B', icon: '💪', optional: false },
    { id: 'shoulder', color: '#16B5A3', icon: '🛡️', optional: false },
    { id: 'cardio',   color: '#FF4D6D', icon: '🥊', optional: false },
    { id: 'core',     color: '#3A86FF', icon: '⚡', optional: false },
    { id: 'legs',     color: '#7C5CFF', icon: '🌿', optional: true }
  ];

  // Every single exercise is 100% seated in a wheelchair. ZERO standing/walking/floor moves.
  const EXERCISES = [
    // === UPPER BODY STRENGTH (8) ===
    {
      id: 'wheelchair_dips', cat: 'strength', eq: 'none', anim: 'dips',
      name: { de: 'Rollstuhl-Dips', en: 'Wheelchair Armrest Dips' },
      muscles: { de: 'Trizeps · Brust · Schultern', en: 'Triceps · Chest · Shoulders' },
      cue: {
        de: 'Hände fest auf Armlehnen oder Reifen. Körper kurz hochdrücken, langsam absenken.',
        en: 'Grip armrests or wheel rims firmly. Press your body up, lower with control.'
      },
      tip: {
        de: 'Bremsen feststellen! Schultern weg von den Ohren halten.',
        en: 'Lock brakes! Keep shoulders down away from your ears.'
      }
    },
    {
      id: 'overhead_press', cat: 'strength', eq: 'dumbbell', anim: 'overhead_press',
      name: { de: 'Schulterdrücken', en: 'Seated Overhead Press' },
      muscles: { de: 'Schultern · Trizeps', en: 'Shoulders · Triceps' },
      cue: {
        de: 'Hanteln oder Wasserflaschen auf Schulterhöhe. Kraftvoll nach oben drücken, langsam senken.',
        en: 'Hold dumbbells or water bottles at shoulder height. Press overhead, lower slowly.'
      },
      tip: {
        de: 'Rücken stabil an die Lehne oder Bauch fest anspannen.',
        en: 'Brace your core or keep your back steady against the backrest.'
      }
    },
    {
      id: 'band_row', cat: 'strength', eq: 'band', anim: 'band_row',
      name: { de: 'Sitzendes Band-Rudern', en: 'Seated Band Rows' },
      muscles: { de: 'Rücken · Bizeps · Haltung', en: 'Upper Back · Biceps · Posture' },
      cue: {
        de: 'Band vorn um Rahmen oder Fußstütze legen. Ellbogen eng nach hinten ziehen.',
        en: 'Loop band around front frame or footrests. Pull elbows back close to ribs.'
      },
      tip: {
        de: 'Schulterblätter hinten 1 Sekunde zusammendrücken – idealer Ausgleich fürs Schieben!',
        en: 'Squeeze shoulder blades for 1 second — great counterbalance to wheelchair pushing!'
      }
    },
    {
      id: 'band_chest_press', cat: 'strength', eq: 'band', anim: 'chest_press',
      name: { de: 'Brustdrücken mit Band', en: 'Band Chest Press' },
      muscles: { de: 'Brust · Trizeps · vord. Schulter', en: 'Chest · Triceps · Front Delts' },
      cue: {
        de: 'Band hinter der Rückenlehne durch. Arme auf Brusthöhe kraftvoll nach vorn drücken.',
        en: 'Wrap band behind the backrest. Press both hands straight forward at chest height.'
      },
      tip: {
        de: 'Langsam zurückführen, Spannung im Band behalten.',
        en: 'Return slowly and keep steady tension on the band.'
      }
    },
    {
      id: 'bicep_curl', cat: 'strength', eq: 'dumbbell', anim: 'bicep_curl',
      name: { de: 'Bizeps-Curls', en: 'Seated Bicep Curls' },
      muscles: { de: 'Bizeps · Unterarme', en: 'Biceps · Forearms' },
      cue: {
        de: 'Ellbogen locker neben dem Körper. Gewichte sauber Richtung Schultern beugen.',
        en: 'Keep elbows tucked by your sides. Curl weights smoothly up toward shoulders.'
      },
      tip: {
        de: 'Kein Schwung aus dem Rücken – volle Kontrolle.',
        en: 'No torso swinging — pure arm control.'
      }
    },
    {
      id: 'tricep_ext', cat: 'strength', eq: 'dumbbell', anim: 'tricep_ext',
      name: { de: 'Überkopf-Trizeps', en: 'Overhead Tricep Extension' },
      muscles: { de: 'Trizeps', en: 'Triceps' },
      cue: {
        de: 'Ein Gewicht mit beiden Händen über Kopf halten. Hinter den Kopf senken und strecken.',
        en: 'Hold one weight overhead with both hands. Lower behind head and press up.'
      },
      tip: {
        de: 'Ellbogen zeigen nach vorn, nicht weit nach außen.',
        en: 'Keep elbows pointing forward, not flared wide.'
      }
    },
    {
      id: 'lateral_raise', cat: 'strength', eq: 'dumbbell', anim: 'lateral_raise',
      name: { de: 'Seitheben', en: 'Seated Lateral Raises' },
      muscles: { de: 'Seitliche Schultern', en: 'Side Deltoids' },
      cue: {
        de: 'Arme seitlich mit leicht gebeugten Ellbogen bis auf Schulterhöhe anheben.',
        en: 'Lift arms out to the sides with soft elbows up to shoulder height.'
      },
      tip: {
        de: 'Kleine Pause oben, kontrolliert absenken.',
        en: 'Pause briefly at the top, lower with control.'
      }
    },
    {
      id: 'isometric_push', cat: 'strength', eq: 'none', anim: 'chest_squeeze',
      name: { de: 'Power-Brustpresse', en: 'Isometric Chest Squeeze' },
      muscles: { de: 'Brust · Arme · Schultern', en: 'Chest · Arms · Shoulders' },
      cue: {
        de: 'Handflächen vor der Brust fest gegeneinander pressen – 5 Sek Vollgas, kurz lösen.',
        en: 'Press palms together hard in front of your chest — 5s max push, brief release.'
      },
      tip: {
        de: 'Gleichmäßig weiteratmen, nicht die Luft anhalten!',
        en: 'Keep breathing steadily — never hold your breath!'
      }
    },

    // === SHOULDER HEALTH & BACK (5) ===
    {
      id: 'band_pull_apart', cat: 'shoulder', eq: 'band', anim: 'pull_apart',
      name: { de: 'Band-Auseinanderziehen', en: 'Band Pull-Aparts' },
      muscles: { de: 'Hintere Schulter · oberer Rücken', en: 'Rear Delts · Upper Back' },
      cue: {
        de: 'Band gestreckt vor der Brust greifen. Arme weit zur Seite ziehen bis Band die Brust berührt.',
        en: 'Hold band straight in front of chest. Pull hands wide apart until band taps chest.'
      },
      tip: {
        de: 'Gold-Übung für gesunde Rollstuhl-Schultern!',
        en: 'Gold-standard drill for healthy wheelchair shoulders!'
      }
    },
    {
      id: 'external_rotation', cat: 'shoulder', eq: 'band', anim: 'ext_rotation',
      name: { de: 'Rotatoren-Außenrotation', en: 'Rotator Cuff External Rotation' },
      muscles: { de: 'Rotatorenmanschette', en: 'Rotator Cuff' },
      cue: {
        de: 'Ellbogen 90° eng an den Rippen. Unterarme gegen das Band sauber nach außen drehen.',
        en: 'Keep elbows bent 90° at your ribs. Rotate forearms outward against the band.'
      },
      tip: {
        de: 'Lieber leichtes Band und super saubere Technik.',
        en: 'Use light tension and crisp, slow control.'
      }
    },
    {
      id: 'scap_squeeze', cat: 'shoulder', eq: 'none', anim: 'scap_squeeze',
      name: { de: 'Schulterblatt-Klemme', en: 'Scapular Retractions' },
      muscles: { de: 'Oberer Rücken · Haltung', en: 'Upper Back · Posture' },
      cue: {
        de: 'Ellbogen auf Schulterhöhe beugen, Schulterblätter hinten fest zusammenziehen.',
        en: 'Bend elbows at shoulder height and squeeze shoulder blades together firmly.'
      },
      tip: {
        de: 'Brust öffnen, Nacken bleibt komplett entspannt.',
        en: 'Open your chest while keeping your neck relaxed.'
      }
    },
    {
      id: 'wall_angel_seated', cat: 'shoulder', eq: 'none', anim: 'wy_angels',
      name: { de: 'Sitzende W-zu-Y-Engel', en: 'Seated W-to-Y Angels' },
      muscles: { de: 'Schulter-Mobilität · Rücken', en: 'Shoulder Mobility · Back' },
      cue: {
        de: 'Arme wie ein „W“ anwinkeln, dann lang nach oben ins „Y“ schieben und zurück.',
        en: 'Form a W with bent elbows, then glide arms up into a tall Y and back down.'
      },
      tip: {
        de: 'Ruhiges Tempo – perfekt zum Lockern nach viel Rollen.',
        en: 'Smooth pace — great after lots of wheelchair pushing.'
      }
    },
    {
      id: 'arm_circles', cat: 'shoulder', eq: 'none', anim: 'arm_circles',
      name: { de: 'Rückwärts-Armkreise', en: 'Reverse Arm Circles' },
      muscles: { de: 'Schultern · Brustöffnung', en: 'Shoulders · Chest Opener' },
      cue: {
        de: 'Arme seitlich ausstrecken und große, kontrollierte Kreise rückwärts ziehen.',
        en: 'Extend arms out wide and draw big, controlled circles backward.'
      },
      tip: {
        de: 'Rückwärts kreisen öffnet die vom Schieben verkürzte Vorderseite.',
        en: 'Going backward opens up the front of the shoulders.'
      }
    },

    // === SEATED CORE & POSTURE (4) ===
    {
      id: 'russian_twist', cat: 'core', eq: 'none', anim: 'twist',
      name: { de: 'Sitzende Rumpf-Drehung', en: 'Seated Russian Twists' },
      muscles: { de: 'Schräge Bauchmuskeln · Rumpf', en: 'Obliques · Core' },
      cue: {
        de: 'Hände vor der Brust falten. Oberkörper kontrolliert von links nach rechts drehen.',
        en: 'Clasp hands at chest height. Rotate your torso smoothly from side to side.'
      },
      tip: {
        de: 'Mit Hantel oder Flasche noch intensiver!',
        en: 'Hold a dumbbell or water bottle to level it up!'
      }
    },
    {
      id: 'side_reach', cat: 'core', eq: 'none', anim: 'side_reach',
      name: { de: 'Seitliches Neigen', en: 'Seated Side Reaches' },
      muscles: { de: 'Flanken · Rumpfstabilität', en: 'Obliques · Trunk Stability' },
      cue: {
        de: 'Einen Arm über den Kopf ziehen, Oberkörper sanft zur Gegenseite neigen, wechseln.',
        en: 'Reach one arm overhead and bend gently to the opposite side, alternating.'
      },
      tip: {
        de: 'Nur so weit neigen, wie du sicher und stabil sitzt.',
        en: 'Only lean as far as you stay balanced and stable.'
      }
    },
    {
      id: 'seated_crunch', cat: 'core', eq: 'none', anim: 'crunch',
      name: { de: 'Sitzende Bauch-Presse', en: 'Seated Core Crunches' },
      muscles: { de: 'Gerader Bauch · Haltung', en: 'Abs · Trunk Control' },
      cue: {
        de: 'Hände an die Schläfen. Bauch fest anspannen, Rippen Richtung Becken einrollen, wieder aufrichten.',
        en: 'Hands by temples. Brace abs, curl ribs gently toward hips, then sit tall again.'
      },
      tip: {
        de: 'Beim Einrollen kräftig ausatmen!',
        en: 'Exhale strongly as you crunch forward!'
      }
    },
    {
      id: 'woodchop', cat: 'core', eq: 'dumbbell', anim: 'woodchop',
      name: { de: 'Diagonaler Holzhacker', en: 'Seated Diagonal Woodchops' },
      muscles: { de: 'Kompletter Rumpf · Schultern', en: 'Full Core · Shoulders' },
      cue: {
        de: 'Gewicht von oben rechts diagonal nach unten links ziehen (Halbzeit: Seite wechseln).',
        en: 'Swing weight diagonally from high right to low left (switch sides halfway).'
      },
      tip: {
        de: 'Blick folgt den Händen, Rumpf bremst die Bewegung ab.',
        en: 'Follow hands with your eyes; let your core control the stop.'
      }
    },

    // === WHEELCHAIR CARDIO & BOXING (5) ===
    {
      id: 'shadow_boxing', cat: 'cardio', eq: 'none', anim: 'boxing',
      name: { de: 'Schattenboxen (Jab-Cross)', en: 'Seated Shadow Boxing' },
      muscles: { de: 'Ausdauer · Schultern · Arme', en: 'Cardio · Shoulders · Arms' },
      cue: {
        de: 'Deckung hoch! Schnelle, knackige Schläge im Wechsel gerade nach vorn.',
        en: 'Guard up! Throw crisp, fast alternating punches straight ahead.'
      },
      tip: {
        de: 'Schultern leicht mitdrehen für vollen Rumpf-Einsatz!',
        en: 'Rotate shoulders slightly for extra core power!'
      }
    },
    {
      id: 'speed_punches', cat: 'cardio', eq: 'none', anim: 'overhead_punches',
      name: { de: 'Überkopf-Speed-Punches', en: 'Overhead Speed Punches' },
      muscles: { de: 'Puls · Schultern · Trizeps', en: 'Heart Rate · Shoulders · Triceps' },
      cue: {
        de: 'Im schnellen Wechsel kräftig nach oben Richtung Decke boxen.',
        en: 'Punch rapidly straight up toward the ceiling, alternating arms.'
      },
      tip: {
        de: 'Tempo hochhalten – brennt richtig gut in den Schultern!',
        en: 'Keep the pace up — awesome shoulder cardio burn!'
      }
    },
    {
      id: 'battle_waves', cat: 'cardio', eq: 'none', anim: 'battle_waves',
      name: { de: 'Sitzende Seil-Wellen', en: 'Seated Battle-Rope Waves' },
      muscles: { de: 'Cardio · Arme · Rumpf', en: 'Cardio · Arms · Core' },
      cue: {
        de: 'Stell dir zwei schwere Seile vor: Arme explosiv abwechselnd auf und ab schlagen!',
        en: 'Imagine heavy battle ropes: slam arms up and down rapidly in alternating waves!'
      },
      tip: {
        de: 'Je schneller die Wellen, desto höher der Puls.',
        en: 'Faster waves = higher heart rate!'
      }
    },
    {
      id: 'arm_sprint', cat: 'cardio', eq: 'none', anim: 'arm_sprint',
      name: { de: 'Turbo-Armkreise', en: 'Speed Arm Cycles' },
      muscles: { de: 'Ausdauer · Arme · Brust', en: 'Endurance · Arms · Chest' },
      cue: {
        de: 'Fäuste vor der Brust so schnell wie möglich umeinander kurbeln (wie am Speedbag).',
        en: 'Roll fists rapidly around each other in front of your chest like a speed bag.'
      },
      tip: {
        de: 'Alle 10 Sekunden Drehrichtung wechseln!',
        en: 'Reverse direction every 10 seconds!'
      }
    },
    {
      id: 'uppercut_flurry', cat: 'cardio', eq: 'none', anim: 'uppercuts',
      name: { de: 'Aufwärtshaken-Salve', en: 'Uppercut Flurry' },
      muscles: { de: 'Cardio · Bizeps · Rumpf', en: 'Cardio · Biceps · Core' },
      cue: {
        de: 'Schnelle, kurze Aufwärtshaken abwechselnd von unten nach oben auf Kinnhöhe.',
        en: 'Fire fast alternating uppercuts from waist to chin height.'
      },
      tip: {
        de: 'Bauch fest – jeder Haken gibt Power.',
        en: 'Brace your abs — power every punch.'
      }
    },

    // === OPTIONAL GENTLE LEGS (4) — strictly optional, weak legs, limited ROM ===
    {
      id: 'ankle_pumps', cat: 'legs', eq: 'none', anim: 'ankle_pumps',
      name: { de: 'Sanftes Fuß-Wippen', en: 'Gentle Ankle Pumps' },
      muscles: { de: 'Durchblutung · Sprunggelenk', en: 'Circulation · Ankles' },
      cue: {
        de: 'Zehenspitzen sanft Richtung Schienbein ziehen und wieder lösen – schon Mini-Bewegungen zählen!',
        en: 'Gently tilt toes up and relax back down — even tiny movements count!'
      },
      tip: {
        de: 'Null Zwang: super für die Durchblutung im Sitzen.',
        en: 'Zero pressure: great for seated blood flow.'
      }
    },
    {
      id: 'micro_knee_ext', cat: 'legs', eq: 'none', anim: 'micro_knee',
      name: { de: 'Mini-Kniestrecken', en: 'Micro Knee Extensions' },
      muscles: { de: 'Oberschenkel · Knie-Mobilität', en: 'Quads · Knee Mobility' },
      cue: {
        de: 'Unterschenkel ein kleines Stück anheben und senken – gern mit den Händen unterm Oberschenkel helfen.',
        en: 'Lift lower leg just a little and lower slowly — assisting with your hands is totally fine.'
      },
      tip: {
        de: 'Kein voller Bewegungsradius nötig! Nur so weit es angenehm ist.',
        en: 'Full range of motion is NOT required — only what feels comfortable.'
      }
    },
    {
      id: 'thigh_squeeze', cat: 'legs', eq: 'none', anim: 'thigh_squeeze',
      name: { de: 'Sanfte Knie-Klemme', en: 'Gentle Thigh Squeezes' },
      muscles: { de: 'Innenschenkel · Aktivierung', en: 'Inner Thighs · Activation' },
      cue: {
        de: 'Kissen oder Fäuste zwischen die Knie. Sanft zusammendrücken (3 Sek), entspannt lösen.',
        en: 'Place a pillow or fists between knees. Gently squeeze for 3s, then relax.'
      },
      tip: {
        de: 'Auch ganz leichte Muskelspannung aktiviert super.',
        en: 'Even a light muscle activation works great.'
      }
    },
    {
      id: 'seated_leg_stretch', cat: 'legs', eq: 'none', anim: 'leg_stretch',
      name: { de: 'Sanfte Sitz-Dehnung', en: 'Gentle Seated Leg Stretch' },
      muscles: { de: 'Beinrückseite · Entspannung', en: 'Hamstrings · Relaxation' },
      cue: {
        de: 'Oberkörper mit geradem Rücken leicht nach vorn neigen, Hände auf den Oberschenkeln abstützen.',
        en: 'Lean torso slightly forward with a tall back, resting hands on your thighs.'
      },
      tip: {
        de: 'Nur angenehme Dehnung – tief und ruhig atmen.',
        en: 'Keep it mild and comfortable — breathe deeply.'
      }
    }
  ];

  // 6 Curated Guided Workouts
  const PRESETS = [
    {
      id: 'upper_power',
      cat: 'strength',
      color: '#FF6B2B',
      icon: '🔥',
      optional: false,
      title: { de: 'Oberkörper Vollgas', en: 'Upper-Body Full Power' },
      desc: { de: 'Dips, Drücken, Rudern & Arme – volle Belastung', en: 'Dips, presses, rows & arms — full intensity' },
      exercises: ['wheelchair_dips', 'overhead_press', 'band_row', 'band_chest_press', 'bicep_curl', 'tricep_ext', 'lateral_raise', 'isometric_push'],
      rounds: 2
    },
    {
      id: 'shoulder_care',
      cat: 'shoulder',
      color: '#16B5A3',
      icon: '🛡️',
      optional: false,
      title: { de: 'Schulter-Schutz & Rücken', en: 'Shoulder Care & Back' },
      desc: { de: 'Stark gegen Schiebe-Belastung & für top Haltung', en: 'Counteracts daily pushing & builds posture' },
      exercises: ['arm_circles', 'band_pull_apart', 'external_rotation', 'scap_squeeze', 'wall_angel_seated', 'band_row'],
      rounds: 2
    },
    {
      id: 'cardio_box',
      cat: 'cardio',
      color: '#FF4D6D',
      icon: '🥊',
      optional: false,
      title: { de: 'Rollstuhl-Cardio', en: 'Wheelchair Cardio' },
      desc: { de: 'Schattenboxen, Seil-Wellen & Turbo-Arme', en: 'Shadow boxing, battle waves & arm sprints' },
      exercises: ['shadow_boxing', 'battle_waves', 'speed_punches', 'arm_sprint', 'uppercut_flurry'],
      rounds: 2
    },
    {
      id: 'core_posture',
      cat: 'core',
      color: '#3A86FF',
      icon: '⚡',
      optional: false,
      title: { de: 'Core & Haltung', en: 'Core & Posture' },
      desc: { de: 'Stabiler Rumpf & sicherer Sitz im Alltag', en: 'Strong trunk stability & seated balance' },
      exercises: ['russian_twist', 'side_reach', 'seated_crunch', 'woodchop', 'scap_squeeze'],
      rounds: 2
    },
    {
      id: 'quick_boost',
      cat: 'cardio',
      color: '#F59E0B',
      icon: '🚀',
      optional: false,
      title: { de: 'Kurz-Booster (6 Min)', en: 'Quick Booster (6 min)' },
      desc: { de: 'Kompakter Mix ohne Geräte für zwischendurch', en: 'No-gear upper-body & cardio express hit' },
      exercises: ['shadow_boxing', 'wheelchair_dips', 'russian_twist', 'battle_waves', 'scap_squeeze', 'isometric_push'],
      rounds: 1
    },
    {
      id: 'gentle_legs',
      cat: 'legs',
      color: '#7C5CFF',
      icon: '🌿',
      optional: true,
      title: { de: 'Sanfte Beine (optional)', en: 'Gentle Legs (optional)' },
      desc: { de: 'Durchblutung & Mini-Aktivierung ohne Druck', en: 'Circulation & gentle activation, no pressure' },
      exercises: ['ankle_pumps', 'micro_knee_ext', 'thigh_squeeze', 'seated_leg_stretch'],
      rounds: 2
    }
  ];

  const byId = {};
  EXERCISES.forEach(e => { byId[e.id] = e; });

  return { INTENSITIES, CATEGORIES, EXERCISES, PRESETS, byId };
})();
