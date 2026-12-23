// Animated Hand-Drawn Comic Wheelchair Athlete (SVG + RAF)
// Every single one of the 26 exercises has a clear, lively seated wheelchair demonstration.
window.RRAthlete = (function() {
  const NS = 'http://www.w3.org/2000/svg';
  const activeLoops = new WeakMap();

  function el(tag, attrs, parent) {
    const n = document.createElementNS(NS, tag);
    if (attrs) for (const k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }

  function lerp(a, b, t) { return a + (b - a) * t; }
  function wave(t, speed) { return 0.5 - 0.5 * Math.cos(t * (speed || 2.4)); }
  function sinW(t, speed) { return Math.sin(t * (speed || 2.4)); }

  function mount(container, anim, eq, opts) {
    unmount(container);
    container.innerHTML = '';
    const isSmall = opts && opts.small;
    const isPaused = () => !!(opts && opts.isPaused && opts.isPaused());
    const svg = el('svg', {
      viewBox: '0 0 260 210',
      class: 'athlete-svg',
      role: 'img',
      'aria-label': 'Animated wheelchair exercise demonstration'
    }, container);

    // Background comic stage
    el('ellipse', { cx: 130, cy: 192, rx: 86, ry: 11, fill: '#E8DAC2' }, svg);
    // Subtle comic sunburst lines
    const rays = el('g', { stroke: '#FFD84A', 'stroke-width': 3, 'stroke-linecap': 'round', opacity: 0.45 }, svg);
    [[36,34,50,44],[224,34,210,44],[26,90,42,92],[234,90,218,92],[130,12,130,24]].forEach(([x1,y1,x2,y2]) => {
      el('line', { x1, y1, x2, y2 }, rays);
    });

    // Motion / action layer (behind or beside athlete)
    const fxLayer = el('g', {}, svg);

    // Back wheelchair wheel (subtle depth)
    const backWheel = el('g', { opacity: 0.35 }, svg);
    el('circle', { cx: 100, cy: 152, r: 38, fill: 'none', stroke: '#1F172A', 'stroke-width': 6 }, backWheel);

    // Wheelchair frame (backrest + seat + front strut + footrest)
    const chair = el('g', {}, svg);
    // Backrest post & handles
    el('path', {
      d: 'M 86 72 L 94 140 L 154 140 L 166 176 L 184 176',
      fill: 'none', stroke: '#1F172A', 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round'
    }, chair);
    // Push handle grip
    el('path', { d: 'M 74 72 L 88 72', fill: 'none', stroke: '#FF6B2B', 'stroke-width': 7, 'stroke-linecap': 'round' }, chair);
    // Seat cushion
    el('rect', { x: 92, y: 132, width: 62, height: 11, rx: 5, fill: '#3A86FF', stroke: '#1F172A', 'stroke-width': 3.5 }, chair);
    // Front caster wheel
    el('circle', { cx: 168, cy: 182, r: 10, fill: '#FFD84A', stroke: '#1F172A', 'stroke-width': 4 }, chair);
    el('circle', { cx: 168, cy: 182, r: 3, fill: '#1F172A' }, chair);
    // Footrest plate
    el('line', { x1: 170, y1: 176, x2: 194, y2: 176, stroke: '#1F172A', 'stroke-width': 5, 'stroke-linecap': 'round' }, chair);

    // Band anchor line (drawn dynamically for band exercises)
    const bandBack = el('path', { fill: 'none', stroke: '#FF4D6D', 'stroke-width': 5, 'stroke-linecap': 'round', opacity: 0 }, svg);

    // Athlete body group (can lift up for dips, lean for crunch/stretch/twist)
    const bodyG = el('g', {}, svg);

    // Back arm (left/far arm)
    const backArmOut = el('path', { fill: 'none', stroke: '#1F172A', 'stroke-width': 16, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, bodyG);
    const backArmIn  = el('path', { fill: 'none', stroke: '#F5B889', 'stroke-width': 9, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, bodyG);
    const backPropG  = el('g', {}, bodyG);

    // Legs (seated on cushion, resting on footrest — animated gently for leg drills)
    const legsG = el('g', {}, svg);
    // Thighs (sporty dark shorts)
    const thighPath = el('path', {
      d: 'M 118 134 L 158 134',
      fill: 'none', stroke: '#1F172A', 'stroke-width': 18, 'stroke-linecap': 'round'
    }, legsG);
    const thighFill = el('path', {
      d: 'M 118 134 L 158 134',
      fill: 'none', stroke: '#2B3A67', 'stroke-width': 11, 'stroke-linecap': 'round'
    }, legsG);
    // Lower leg (shin)
    const shinOut = el('path', { fill: 'none', stroke: '#1F172A', 'stroke-width': 15, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, legsG);
    const shinIn  = el('path', { fill: 'none', stroke: '#FFC89A', 'stroke-width': 8.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, legsG);
    // Sneaker/Foot
    const footG = el('g', {}, legsG);
    el('path', { d: 'M -5 -4 L 16 -4 C 22 -4 24 4 19 6 L -6 6 Z', fill: '#FF6B2B', stroke: '#1F172A', 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, footG);
    el('line', { x1: -5, y1: 5, x2: 20, y2: 5, stroke: '#FFF9EE', 'stroke-width': 2 }, footG);
    // Optional knee cushion for thigh_squeeze
    const kneePillow = el('ellipse', { cx: 158, cy: 132, rx: 11, ry: 13, fill: '#FFD84A', stroke: '#1F172A', 'stroke-width': 3.5, opacity: 0 }, legsG);

    // Torso (vibrant teal comic jersey)
    const torsoG = el('g', {}, bodyG);
    el('path', {
      d: 'M -17 -34 C -17 -44 17 -44 19 -32 L 21 8 L -19 8 Z',
      fill: '#16B5A3', stroke: '#1F172A', 'stroke-width': 4.5, 'stroke-linejoin': 'round'
    }, torsoG);
    // Comic lightning bolt on shirt
    el('polygon', {
      points: '2,-28 -6,-12 1,-12 -4,2 10,-16 2,-16',
      fill: '#FFD84A', stroke: '#1F172A', 'stroke-width': 2, 'stroke-linejoin': 'round'
    }, torsoG);

    // Head
    const headG = el('g', {}, torsoG);
    el('circle', { cx: 2, cy: -60, r: 20, fill: '#FFC89A', stroke: '#1F172A', 'stroke-width': 4.5 }, headG);
    // Sporty headband
    el('path', { d: 'M -17 -65 Q 2 -73 21 -65 L 20 -58 Q 2 -66 -16 -58 Z', fill: '#FF4D2E', stroke: '#1F172A', 'stroke-width': 3 }, headG);
    // Headband trailing ribbon
    el('path', { d: 'M -16 -62 L -28 -58 M -16 -60 L -25 -52', stroke: '#FF4D2E', 'stroke-width': 4, 'stroke-linecap': 'round' }, headG);
    // Eyes + cheerful determined smile
    el('circle', { cx: 10, cy: -56, r: 2.5, fill: '#1F172A' }, headG);
    el('circle', { cx: -2, cy: -56, r: 2.5, fill: '#1F172A' }, headG);
    el('path', { d: 'M -1 -48 Q 6 -43 13 -48', fill: 'none', stroke: '#1F172A', 'stroke-width': 3, 'stroke-linecap': 'round' }, headG);

    // Main foreground wheelchair wheel (drawn over hip/lower seat for realistic wheelchair look!)
    const frontWheel = el('g', { transform: 'translate(108, 152)' }, svg);
    el('circle', { cx: 0, cy: 0, r: 40, fill: '#1F172A' }, frontWheel);
    el('circle', { cx: 0, cy: 0, r: 33, fill: '#3A86FF', stroke: '#1F172A', 'stroke-width': 3.5 }, frontWheel);
    el('circle', { cx: 0, cy: 0, r: 26, fill: '#FFF9EE', stroke: '#1F172A', 'stroke-width': 3.5 }, frontWheel);
    [0, 45, 90, 135].forEach(deg => {
      const rad = deg * Math.PI / 180;
      el('line', {
        x1: (-24 * Math.cos(rad)).toFixed(1), y1: (-24 * Math.sin(rad)).toFixed(1),
        x2: (24 * Math.cos(rad)).toFixed(1),  y2: (24 * Math.sin(rad)).toFixed(1),
        stroke: '#1F172A', 'stroke-width': 2.8, 'stroke-linecap': 'round'
      }, frontWheel);
    });
    el('circle', { cx: 0, cy: 0, r: 8, fill: '#FFD84A', stroke: '#1F172A', 'stroke-width': 3.5 }, frontWheel);
    // Green brake-lock lever indicator!
    el('line', { x1: 31, y1: -26, x2: 40, y2: -36, stroke: '#10B981', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, frontWheel);
    el('circle', { cx: 40, cy: -36, r: 3.5, fill: '#10B981', stroke: '#1F172A', 'stroke-width': 2 }, frontWheel);

    // Armrest
    el('path', { d: 'M 94 114 L 140 114', stroke: '#1F172A', 'stroke-width': 7, 'stroke-linecap': 'round' }, svg);

    // Band foreground line
    const bandFront = el('path', { fill: 'none', stroke: '#FF4D6D', 'stroke-width': 5, 'stroke-linecap': 'round', opacity: 0 }, svg);

    // Foreground arm (right/near arm) drawn OVER wheel & armrest so movements are crystal clear!
    const frontArmG = el('g', {}, svg);
    const frontArmOut = el('path', { fill: 'none', stroke: '#1F172A', 'stroke-width': 17, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, frontArmG);
    const frontArmIn  = el('path', { fill: 'none', stroke: '#FFC89A', 'stroke-width': 10, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, frontArmG);
    const frontPropG  = el('g', {}, frontArmG);

    function drawDumbbell(g, x, y, rot) {
      g.innerHTML = '';
      const dg = el('g', { transform: `translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${(rot||0).toFixed(1)})` }, g);
      el('rect', { x: -13, y: -3.5, width: 26, height: 7, rx: 3, fill: '#FFD84A', stroke: '#1F172A', 'stroke-width': 2.5 }, dg);
      el('rect', { x: -16, y: -9, width: 7, height: 18, rx: 3, fill: '#3A86FF', stroke: '#1F172A', 'stroke-width': 2.5 }, dg);
      el('rect', { x: 9, y: -9, width: 7, height: 18, rx: 3, fill: '#3A86FF', stroke: '#1F172A', 'stroke-width': 2.5 }, dg);
    }

    function drawFist(g, x, y, color) {
      g.innerHTML = '';
      el('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: 6.5, fill: color || '#FFC89A', stroke: '#1F172A', 'stroke-width': 3 }, g);
    }

    function setArm(outEl, inEl, propG, s, e, h, propType, rot) {
      const d = `M ${s[0].toFixed(1)} ${s[1].toFixed(1)} L ${e[0].toFixed(1)} ${e[1].toFixed(1)} L ${h[0].toFixed(1)} ${h[1].toFixed(1)}`;
      outEl.setAttribute('d', d);
      inEl.setAttribute('d', d);
      if (propType === 'dumbbell') drawDumbbell(propG, h[0], h[1], rot);
      else if (propType === 'glove') drawFist(propG, h[0], h[1], '#FF4D2E');
      else drawFist(propG, h[0], h[1], '#FFC89A');
    }

    function renderFrame(t) {
      // Base torso anchor (hip center)
      let hipX = 114, hipY = 126, lean = 0, lift = 0, twistX = 0;
      let kneeLift = 0, ankleAngle = 0, pillowPulse = 0;

      // Default shoulders relative to torso
      let fS = [114, 94], bS = [122, 92];
      let fE = [126, 114], fH = [144, 112];
      let bE = [132, 112], bH = [150, 110];
      let prop = eq === 'dumbbell' ? 'dumbbell' : 'hand';
      let fRot = 0, bRot = 0;

      bandBack.setAttribute('opacity', '0');
      bandFront.setAttribute('opacity', '0');
      kneePillow.setAttribute('opacity', '0');
      fxLayer.innerHTML = '';

      const w = wave(t, 2.5);
      const fast = sinW(t, 6.8);
      const fast2 = sinW(t + 1.57, 6.8);

      switch (anim) {
        case 'dips': {
          lift = -18 * w;
          fS = [114, 94 + lift]; bS = [122, 92 + lift];
          fH = [128, 114]; bH = [136, 112];
          fE = [108, 108 + lift * 0.6]; bE = [116, 106 + lift * 0.6];
          if (w > 0.6) {
            el('path', { d: 'M 72 64 L 72 48 M 66 54 L 72 48 L 78 54', fill: 'none', stroke: '#FF6B2B', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, fxLayer);
          }
          break;
        }
        case 'overhead_press': {
          fE = [lerp(132, 128, w), lerp(108, 68, w)];
          fH = [lerp(138, 130, w), lerp(82, 34, w)];
          bE = [lerp(142, 138, w), lerp(106, 66, w)];
          bH = [lerp(148, 140, w), lerp(80, 32, w)];
          break;
        }
        case 'band_row': {
          fE = [lerp(142, 92, w), lerp(110, 108, w)];
          fH = [lerp(168, 118, w), lerp(116, 114, w)];
          bE = [lerp(150, 100, w), lerp(108, 106, w)];
          bH = [lerp(174, 126, w), lerp(114, 112, w)];
          bandFront.setAttribute('opacity', '1');
          bandFront.setAttribute('d', `M 180 156 L ${fH[0].toFixed(1)} ${fH[1].toFixed(1)}`);
          bandBack.setAttribute('opacity', '0.8');
          bandBack.setAttribute('d', `M 180 156 L ${bH[0].toFixed(1)} ${bH[1].toFixed(1)}`);
          break;
        }
        case 'chest_press': {
          fE = [lerp(96, 144, w), lerp(104, 98, w)];
          fH = [lerp(122, 178, w), lerp(100, 96, w)];
          bE = [lerp(104, 152, w), lerp(102, 96, w)];
          bH = [lerp(130, 184, w), lerp(98, 94, w)];
          bandFront.setAttribute('opacity', '1');
          bandFront.setAttribute('d', `M 90 100 L ${fH[0].toFixed(1)} ${fH[1].toFixed(1)}`);
          bandBack.setAttribute('opacity', '0.75');
          bandBack.setAttribute('d', `M 90 98 L ${bH[0].toFixed(1)} ${bH[1].toFixed(1)}`);
          break;
        }
        case 'bicep_curl': {
          fE = [120, 118]; bE = [128, 116];
          fH = [lerp(132, 134, w), lerp(136, 94, w)];
          bH = [lerp(140, 142, w), lerp(134, 92, w)];
          fRot = lerp(20, -35, w); bRot = fRot;
          break;
        }
        case 'tricep_ext': {
          fE = [120, 66]; bE = [126, 64];
          fH = [lerp(102, 122, w), lerp(74, 34, w)];
          bH = [lerp(108, 128, w), lerp(72, 34, w)];
          fRot = lerp(-30, 0, w); bRot = fRot;
          break;
        }
        case 'lateral_raise': {
          fE = [lerp(120, 146, w), lerp(116, 92, w)];
          fH = [lerp(124, 174, w), lerp(134, 88, w)];
          bE = [lerp(126, 86, w), lerp(114, 90, w)];
          bH = [lerp(130, 60, w), lerp(132, 86, w)];
          break;
        }
        case 'chest_squeeze': {
          const sq = wave(t, 2.2);
          fE = [lerp(132, 124, sq), 104];
          fH = [150, 98];
          bE = [lerp(140, 132, sq), 102];
          bH = [152, 98];
          if (sq > 0.55) {
            el('circle', { cx: 151, cy: 98, r: (8 + sq * 6).toFixed(1), fill: 'none', stroke: '#FF6B2B', 'stroke-width': 3, 'stroke-dasharray': '5 4' }, fxLayer);
          }
          break;
        }
        case 'pull_apart': {
          fE = [lerp(144, 108, w), 98];
          fH = [lerp(174, 136, w), 96];
          bE = [lerp(150, 152, w), 94];
          bH = [lerp(178, 186, w), 92];
          bandFront.setAttribute('opacity', '1');
          bandFront.setAttribute('d', `M ${fH[0].toFixed(1)} ${fH[1].toFixed(1)} L ${bH[0].toFixed(1)} ${bH[1].toFixed(1)}`);
          break;
        }
        case 'ext_rotation': {
          fE = [118, 114]; bE = [126, 112];
          fH = [lerp(142, 104, w), lerp(114, 112, w)];
          bH = [lerp(148, 162, w), lerp(112, 108, w)];
          bandFront.setAttribute('opacity', '1');
          bandFront.setAttribute('d', `M ${fH[0].toFixed(1)} ${fH[1].toFixed(1)} L ${bH[0].toFixed(1)} ${bH[1].toFixed(1)}`);
          break;
        }
        case 'scap_squeeze': {
          lean = -4 * w;
          fE = [lerp(136, 94, w), 96];
          fH = [lerp(152, 116, w), 86];
          bE = [lerp(144, 104, w), 94];
          bH = [lerp(160, 126, w), 84];
          break;
        }
        case 'wy_angels': {
          fE = [lerp(100, 126, w), lerp(104, 64, w)];
          fH = [lerp(116, 146, w), lerp(76, 36, w)];
          bE = [lerp(136, 144, w), lerp(102, 62, w)];
          bH = [lerp(150, 166, w), lerp(74, 34, w)];
          break;
        }
        case 'arm_circles': {
          const ang = -t * 3.0;
          fE = [114 + Math.cos(ang) * 24, 94 + Math.sin(ang) * 24];
          fH = [114 + Math.cos(ang) * 46, 94 + Math.sin(ang) * 46];
          bE = [122 + Math.cos(ang + 0.5) * 22, 92 + Math.sin(ang + 0.5) * 22];
          bH = [122 + Math.cos(ang + 0.5) * 42, 92 + Math.sin(ang + 0.5) * 42];
          el('circle', { cx: 114, cy: 94, r: 44, fill: 'none', stroke: '#16B5A3', 'stroke-width': 2.5, 'stroke-dasharray': '6 6', opacity: 0.6 }, fxLayer);
          break;
        }
        case 'twist': {
          const tw = sinW(t, 2.4);
          twistX = tw * 10;
          fE = [122 + tw * 16, 108];
          fH = [148 + tw * 22, 104];
          bE = [130 + tw * 14, 106];
          bH = [150 + tw * 20, 104];
          break;
        }
        case 'side_reach': {
          const sr = sinW(t, 2.0);
          lean = sr * 12;
          if (sr >= 0) {
            fE = [122 + sr * 12, lerp(110, 62, sr)];
            fH = [136 + sr * 26, lerp(108, 36, sr)];
            bE = [122, 112]; bH = [130, 118];
          } else {
            const k = -sr;
            bE = [116 - k * 10, lerp(108, 60, k)];
            bH = [104 - k * 20, lerp(106, 36, k)];
            fE = [120, 112]; fH = [128, 118];
          }
          break;
        }
        case 'crunch': {
          lean = 18 * w;
          fE = [128 + w * 14, 88 + w * 10];
          fH = [118 + w * 18, 70 + w * 12];
          bE = [136 + w * 14, 86 + w * 10];
          bH = [126 + w * 18, 68 + w * 12];
          break;
        }
        case 'woodchop': {
          lean = lerp(-6, 14, w);
          fE = [lerp(132, 136, w), lerp(74, 118, w)];
          fH = [lerp(154, 152, w), lerp(44, 132, w)];
          bE = [lerp(138, 142, w), lerp(72, 116, w)];
          bH = [lerp(158, 156, w), lerp(46, 130, w)];
          fRot = lerp(-35, 35, w); bRot = fRot;
          break;
        }
        case 'boxing': {
          prop = 'glove';
          const p1 = Math.max(0, fast), p2 = Math.max(0, -fast);
          lean = 6 + Math.abs(fast) * 3;
          fE = [lerp(122, 154, p1), lerp(106, 94, p1)];
          fH = [lerp(144, 198, p1), lerp(94, 88, p1)];
          bE = [lerp(130, 162, p2), lerp(104, 92, p2)];
          bH = [lerp(152, 204, p2), lerp(92, 86, p2)];
          if (p1 > 0.65 || p2 > 0.65) {
            el('path', { d: 'M 206 82 L 220 78 M 208 90 L 222 92 M 204 98 L 216 104', stroke: '#FF6B2B', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, fxLayer);
          }
          break;
        }
        case 'overhead_punches': {
          prop = 'glove';
          const p1 = Math.max(0, fast), p2 = Math.max(0, -fast);
          fE = [lerp(122, 128, p1), lerp(100, 62, p1)];
          fH = [lerp(136, 134, p1), lerp(82, 26, p1)];
          bE = [lerp(132, 138, p2), lerp(98, 60, p2)];
          bH = [lerp(146, 144, p2), lerp(80, 24, p2)];
          if (p1 > 0.6 || p2 > 0.6) {
            el('path', { d: 'M 124 14 L 130 6 L 136 14 M 142 18 L 150 10', fill: 'none', stroke: '#FFD84A', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, fxLayer);
          }
          break;
        }
        case 'battle_waves': {
          const y1 = 104 + fast * 26;
          const y2 = 104 - fast * 26;
          fE = [136, (98 + y1) / 2]; fH = [166, y1];
          bE = [144, (96 + y2) / 2]; bH = [174, y2];
          // Comic imaginary battle ropes!
          el('path', {
            d: `M ${fH[0]} ${fH[1].toFixed(1)} Q 194 ${(104 - fast * 32).toFixed(1)} 220 ${(116 + fast * 18).toFixed(1)} T 250 156`,
            fill: 'none', stroke: '#FF6B2B', 'stroke-width': 5, 'stroke-linecap': 'round'
          }, fxLayer);
          el('path', {
            d: `M ${bH[0]} ${bH[1].toFixed(1)} Q 200 ${(104 + fast * 32).toFixed(1)} 224 ${(116 - fast * 18).toFixed(1)} T 252 152`,
            fill: 'none', stroke: '#3A86FF', 'stroke-width': 4.5, 'stroke-linecap': 'round', opacity: 0.8
          }, fxLayer);
          break;
        }
        case 'arm_sprint': {
          prop = 'glove';
          const a = t * 9.5;
          fE = [132, 108]; bE = [140, 106];
          fH = [156 + Math.cos(a) * 14, 96 + Math.sin(a) * 14];
          bH = [160 + Math.cos(a + Math.PI) * 14, 96 + Math.sin(a + Math.PI) * 14];
          el('circle', { cx: 158, cy: 96, r: 17, fill: 'none', stroke: '#FF4D6D', 'stroke-width': 2.5, 'stroke-dasharray': '5 5', opacity: 0.65 }, fxLayer);
          break;
        }
        case 'uppercuts': {
          prop = 'glove';
          const p1 = Math.max(0, fast), p2 = Math.max(0, -fast);
          fE = [lerp(122, 146, p1), lerp(114, 100, p1)];
          fH = [lerp(140, 166, p1), lerp(124, 68, p1)];
          bE = [lerp(130, 154, p2), lerp(112, 98, p2)];
          bH = [lerp(148, 174, p2), lerp(122, 66, p2)];
          break;
        }
        // === GENTLE OPTIONAL LEGS (4) ===
        case 'ankle_pumps': {
          ankleAngle = lerp(-24, 14, wave(t, 2.0));
          fE = [120, 114]; fH = [138, 126];
          bE = [128, 112]; bH = [144, 124];
          // Gentle green circulation arrow near ankle
          el('path', { d: 'M 196 154 Q 204 164 196 174', fill: 'none', stroke: '#10B981', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, fxLayer);
          break;
        }
        case 'micro_knee': {
          // Small, gentle range of motion — hand lightly supports under thigh!
          kneeLift = wave(t, 1.7);
          fE = [126, 114]; fH = [152, 134 - kneeLift * 8];
          bE = [130, 112]; bH = [146, 122];
          el('path', { d: 'M 186 146 L 194 136 M 188 136 L 194 136 L 194 142', fill: 'none', stroke: '#7C5CFF', 'stroke-width': 3, 'stroke-linecap': 'round' }, fxLayer);
          break;
        }
        case 'thigh_squeeze': {
          pillowPulse = wave(t, 1.9);
          kneePillow.setAttribute('opacity', '1');
          kneePillow.setAttribute('rx', (12 - pillowPulse * 3.5).toFixed(1));
          kneePillow.setAttribute('ry', (13 + pillowPulse * 1.5).toFixed(1));
          fE = [122, 114]; fH = [144, 128];
          bE = [128, 112]; bH = [148, 126];
          break;
        }
        case 'leg_stretch': {
          const st = wave(t, 1.4);
          lean = st * 22;
          fE = [126 + st * 14, 108 + st * 10];
          fH = [148 + st * 18, 126 + st * 4];
          bE = [134 + st * 14, 106 + st * 10];
          bH = [154 + st * 18, 124 + st * 4];
          break;
        }
      }

      // Apply torso transform
      torsoG.setAttribute('transform', `translate(${(hipX + twistX).toFixed(1)}, ${(hipY + lift).toFixed(1)}) rotate(${lean.toFixed(1)})`);

      // Update shin & foot (gentle micro knee extension moves lower leg slightly forward/up)
      const kneeX = 158, kneeY = 134 - kneeLift * 4;
      const ankleX = 172 + kneeLift * 18;
      const ankleY = 170 - kneeLift * 16;
      const shinD = `M ${kneeX} ${kneeY.toFixed(1)} L ${ankleX.toFixed(1)} ${ankleY.toFixed(1)}`;
      shinOut.setAttribute('d', shinD);
      shinIn.setAttribute('d', shinD);
      footG.setAttribute('transform', `translate(${ankleX.toFixed(1)}, ${ankleY.toFixed(1)}) rotate(${ankleAngle.toFixed(1)})`);

      // Adjust shoulder start for lean
      const rad = lean * Math.PI / 180;
      const sOffX = Math.sin(rad) * 30 + twistX;
      const sOffY = (1 - Math.cos(rad)) * 18 + lift;
      const adjFS = [fS[0] + sOffX, fS[1] + sOffY];
      const adjBS = [bS[0] + sOffX, bS[1] + sOffY];

      setArm(backArmOut, backArmIn, backPropG, adjBS, bE, bH, prop, bRot);
      setArm(frontArmOut, frontArmIn, frontPropG, adjFS, fE, fH, prop, fRot);
    }

    let start = performance.now();
    let elapsed = 0;
    let last = start;
    let rafId = 0;

    function tick(now) {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!isPaused()) elapsed += dt;
      renderFrame(elapsed);
      rafId = requestAnimationFrame(tick);
    }
    renderFrame(0);
    rafId = requestAnimationFrame(tick);
    activeLoops.set(container, () => cancelAnimationFrame(rafId));
  }

  function unmount(container) {
    const stop = activeLoops.get(container);
    if (stop) { stop(); activeLoops.delete(container); }
  }

  return { mount, unmount };
})();
