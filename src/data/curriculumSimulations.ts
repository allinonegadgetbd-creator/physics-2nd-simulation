import type { SimulationMeta } from '../types/physics';

export const SIMULATIONS: SimulationMeta[] = [
  {
    id: 'sim-01',
    number: 1,
    chapterId: 'thermodynamics',
    title: { en: 'Heat, Gas & Heat Engine Lab', bn: 'তাপ, গ্যাস ও তাপ ইঞ্জিন ল্যাব' },
    subtitle: {
      en: 'Thermodynamic processes, PV work, First Law, and Carnot efficiency limit',
      bn: 'তাপগতীয় প্রক্রিয়া, PV কাজ, প্রথম সূত্র ও কার্নো ইঞ্জিনের দক্ষতা সীমা',
    },
    blueprintCoverage: 'partial',
    objectives: [
      { en: 'Relate heat ΔQ, internal energy ΔU, and PV work ΔW across isothermal, isobaric, isochoric, and adiabatic paths.', bn: 'সমতাপীয়, সমচাপীয়, সমআয়তন ও রুদ্ধতাপীয় প্রক্রিয়ায় ΔQ, ΔU এবং ΔW-এর সম্পর্ক বোঝা।' },
      { en: 'Distinguish reversible Carnot efficiency from real engines with heat loss.', bn: 'প্রত্যাবর্তী কার্নো দক্ষতা ও বাস্তব তাপক্ষয়যুক্ত ইঞ্জিনের পার্থক্য বোঝা।' },
    ],
    assumptions: [
      { en: 'Ideal gas model (PV = nRT); real gases deviate at high pressure or near condensation.', bn: 'আদর্শ গ্যাস মডেল (PV = nRT); বাস্তব গ্যাস উচ্চ চাপে ভিন্ন আচরণ করে।' },
      { en: 'Quasi-static equilibrium assumed along every P-V curve point.', bn: 'প্রক্রিয়ার প্রতিটি বিন্দুতে সমতাপীয়/রুদ্ধতাপীয় সাম্যাবস্থা ধরা হয়েছে।' },
    ],
    recommendedAdditions: [
      { en: 'Calorimetry & molar heat capacities: Q = mcΔT, Q = mL, ΔU = nCᵥΔT, Cₚ − Cᵥ = R (Blueprint §5).', bn: 'সুপারিশকৃত সংযোজন: Q = mcΔT, Q = mL, ΔU = nCᵥΔT, Cₚ − Cᵥ = R।' },
    ],
    realWorldExample: {
      en: 'A bicycle pump warms up when compressed rapidly (adiabatic compression: W < 0, Q ≈ 0, so ΔU > 0 and temperature rises).',
      bn: 'সাইকেলের পাম্প দ্রুত চাপলে গরম হয়ে যায়—এটি রুদ্ধতাপীয় সংকোচনের বাস্তব উদাহরণ।',
    },
    workedExample: {
      problem: { en: 'A Carnot engine operates between T₁ = 600 K and T₂ = 300 K, absorbing Q₁ = 1000 J. Find efficiency and work output.', bn: 'একটি কার্নো ইঞ্জিন T₁ = 600 K ও T₂ = 300 K-এর মধ্যে কাজ করে 1000 J তাপ গ্রহণ করে। দক্ষতা ও কাজ নির্ণয় করো।' },
      steps: { en: 'η = 1 − T₂/T₁ = 1 − 300/600 = 0.50 (50%). W = η·Q₁ = 0.50 × 1000 J = 500 J.', bn: 'η = 1 − 300/600 = 0.50 (50%)। কৃত কাজ W = 0.50 × 1000 = 500 J।' },
      answer: 'η = 50%, W = 500 J',
    },
    learningSteps: [
      { stepNumber: 1, title: { en: 'Understand the Concept', bn: 'ধারণা বুঝি' }, body: { en: 'Adding heat to a gas either raises its molecular speed (ΔU) or pushes the piston outward (ΔW).', bn: 'গ্যাসে তাপ দিলে তা অণুর গতি (ΔU) বাড়ায় অথবা পিস্টন ঠেলে কাজ (ΔW) করে।' } },
      { stepNumber: 2, title: { en: 'Observe Motion', bn: 'পর্যবেক্ষণ করি' }, body: { en: 'Watch gas particles speed up with temperature while the piston moves to V₂.', bn: 'তাপমাত্রা বাড়লে কণার বেগ ও পিস্টনের অবস্থান কীভাবে বদলায় দেখো।' } },
      { stepNumber: 3, title: { en: 'Experiment', bn: 'পরীক্ষা করি' }, body: { en: 'Switch between Isothermal and Adiabatic and toggle Real Heat-Loss mode.', bn: 'সমতাপীয় ও রুদ্ধতাপীয় প্রক্রিয়া পরিবর্তন করো এবং বাস্তব তাপক্ষয় টগল অন/অফ করো।' } },
      { stepNumber: 4, title: { en: 'Understand Formula', bn: 'সূত্র বুঝি' }, body: { en: 'ΔQ = ΔU + ΔW links energy conservation; Carnot η = 1 − T₂/T₁ uses Kelvin temperatures.', bn: 'ΔQ = ΔU + ΔW শক্তির নিত্যতা এবং η = 1 − T₂/T₁ কেলভিন তাপমাত্রায় দক্ষতা দেয়।' } },
      { stepNumber: 5, title: { en: 'Live Calculation', bn: 'তাৎক্ষণিক হিসাব' }, body: { en: 'Inspect live P₂, T₂, W, ΔU, and ΔQ updates in the measurement panel.', bn: 'ডান পাশের প্যানেলে তাৎক্ষণিক P₂, T₂, W, ΔU এবং ΔQ মান দেখো।' } },
      { stepNumber: 6, title: { en: 'Interpret Result', bn: 'ফলাফল ব্যাখ্যা' }, body: { en: 'The shaded area under the P-V curve directly equals mechanical work done.', bn: 'P-V গ্রাফের নিচের ক্ষেত্রফলই গ্যাস দ্বারা কৃত কাজ নির্দেশ করে।' } },
      { stepNumber: 7, title: { en: 'Test Yourself', bn: 'নিজেকে যাচাই' }, body: { en: 'Answer the concept question below about isothermal expansion.', bn: 'নিচের কুইজে সমতাপীয় প্রসারণ সংক্রান্ত প্রশ্নের উত্তর দাও।' } },
      { stepNumber: 8, title: { en: 'Explore Further', bn: 'আরও অন্বেষণ' }, body: { en: 'Compare thermodynamic energy flow with DC circuits and generators.', bn: 'DC সার্কিট ও জেনারেটরের শক্তি প্রবাহের সঙ্গে তুলনা করো।' } },
    ],
    quiz: [
      {
        id: 'q-sim01-1',
        question: { en: 'In an isothermal expansion of an ideal gas, which quantity equals zero?', bn: 'আদর্শ গ্যাসের সমতাপীয় প্রসারণে কোন রাশিটি শূন্য হয়?' },
        options: [
          { en: 'Work done ΔW', bn: 'কৃত কাজ ΔW' },
          { en: 'Change in internal energy ΔU', bn: 'অভ্যন্তরীণ শক্তির পরিবর্তন ΔU' },
          { en: 'Heat absorbed ΔQ', bn: 'গৃহীত তাপ ΔQ' },
          { en: 'Final pressure P₂', bn: 'চূড়ান্ত চাপ P₂' },
        ],
        correctIndex: 1,
        explanation: { en: 'For an ideal gas, internal energy depends only on temperature T. Since T is constant in an isothermal process, ΔU = 0 and ΔQ = ΔW.', bn: 'আদর্শ গ্যাসের অভ্যন্তরীণ শক্তি কেবল তাপমাত্রার ওপর নির্ভর করে। তাপমাত্রা স্থির থাকায় ΔU = 0।' },
        conditionNote: { en: 'Condition: Ideal gas + constant temperature T.', bn: 'শর্ত: আদর্শ গ্যাস ও স্থির তাপমাত্রা T।' },
      },
    ],
    relatedSimulationIds: ['sim-04', 'sim-08'],
  },
  {
    id: 'sim-02',
    number: 2,
    chapterId: 'electrostatics',
    title: { en: 'Charge, Electric Field & Potential Map', bn: 'আধান, তড়িৎ ক্ষেত্র ও বিভব মানচিত্র' },
    subtitle: {
      en: 'Point-charge superposition, field vectors, equipotential contours, and test-charge probe',
      bn: 'একাধিক আধানের উপরিপাতন, ক্ষেত্ররেখা, সমবিভব মানচিত্র ও পরীক্ষণ আধান',
    },
    blueprintCoverage: 'full',
    objectives: [
      { en: 'Visualize how vector electric fields E⃗ = ΣE⃗ᵢ differ from scalar potential V = ΣVᵢ.', bn: 'ভেক্টর তড়িৎ ক্ষেত্র E⃗ = ΣE⃗ᵢ ও স্কেলার বিভব V = ΣVᵢ-এর পার্থক্য বোঝা।' },
      { en: 'Measure force F = qE and potential energy U = qV on a movable test charge.', bn: 'পরীক্ষণ আধানের ওপর বল F = qE এবং বিভব শক্তি U = qV নির্ণয় করা।' },
    ],
    assumptions: [
      { en: 'Point-charge Coulomb model in vacuum/air; softened core prevents infinite divergence at r → 0.', bn: 'বিন্দু আধানের কুলম্বীয় মডেল; ধারাবাহিক চার্জ বণ্টনে ইন্টিগ্রেশন প্রয়োজন।' },
    ],
    recommendedAdditions: [
      { en: "Gauss's Law concept note: ∮ E·dA = q_enclosed / ε₀ for symmetric charge distributions (Blueprint §5).", bn: 'সুপারিশকৃত সংযোজন: প্রতিসম চার্জ বণ্টনের জন্য গাউসের সূত্র E·dA = q_enclosed / ε₀।' },
    ],
    realWorldExample: {
      en: 'Electrostatic precipitators in factory chimneys use strong electric fields between charged plates to capture ash particles.',
      bn: 'শিল্প কারখানার চিমনিতে ইলেকট্রোস্ট্যাটিক প্রেসিপিটেটর তড়িৎ ক্ষেত্র ব্যবহার করে ধূলিকণা ধরে ফেলে।',
    },
    workedExample: {
      problem: { en: 'Find E and V at r = 1.0 m from a +2 μC point charge.', bn: '+2 μC বিন্দু আধান থেকে 1.0 m দূরে প্রাবল্য E ও বিভব V কত?' },
      steps: { en: 'E = kq/r² = 8.99×10⁹ × 2×10⁻⁶ / 1² ≈ 17.98 kN/C. V = kq/r ≈ 17.98 kV.', bn: 'E = kq/r² ≈ 17.98 kN/C এবং V = kq/r ≈ 17.98 kV।' },
      answer: 'E = 17.98 kN/C, V = 17.98 kV',
    },
    learningSteps: [
      { stepNumber: 1, title: { en: 'Understand the Concept', bn: 'ধারণা বুঝি' }, body: { en: 'Charges reshape the space around them: E⃗ shows force direction, V shows energy landscape.', bn: 'আধান চারপাশে ক্ষেত্র তৈরি করে: E⃗ বলের দিক এবং V বিভব শক্তির মানচিত্র দেখায়।' } },
      { stepNumber: 2, title: { en: 'Observe Field & Contours', bn: 'ক্ষেত্ররেখা দেখি' }, body: { en: 'Arrows radiate outward from + charges and inward toward − charges; rings show equipotentials.', bn: 'ধনাত্মক আধান থেকে বলরেখা বের হয় এবং ঋণাত্মক আধানে প্রবেশ করে।' } },
      { stepNumber: 3, title: { en: 'Drag Test Charge', bn: 'পরীক্ষণ আধান সরাই' }, body: { en: 'Click or drag the probe anywhere on the canvas to measure live E, V, and F.', bn: 'ক্যানভাসে পরীক্ষণ আধান টেনে নিয়ে যেকোনো বিন্দুতে E, V ও বল পরিমাপ করো।' } },
      { stepNumber: 4, title: { en: 'Understand Formula', bn: 'সূত্র বুঝি' }, body: { en: 'E decays as 1/r² while scalar V decays slower as 1/r.', bn: 'দূরত্ব বাড়লে প্রাবল্য E (1/r²) বিভব V (1/r)-এর চেয়ে দ্রুত কমে।' } },
      { stepNumber: 5, title: { en: 'Live Calculation', bn: 'তাৎক্ষণিক হিসাব' }, body: { en: 'Check Ex, Ey, |E|, V, and U updating continuously as you move the probe.', bn: 'পরীক্ষণ আধান সরালে Ex, Ey, |E|, V এবং U-এর পরিবর্তন দেখো।' } },
      { stepNumber: 6, title: { en: 'Interpret Result', bn: 'ফলাফল ব্যাখ্যা' }, body: { en: 'At the midpoint of an equal dipole (+q, −q), V = 0 even though E ≠ 0!', bn: 'সমান ও বিপরীত দ্বি-মেরুর মধ্যবিন্দুতে V = 0 হলেও প্রাবল্য E শূন্য নয়।' } },
      { stepNumber: 7, title: { en: 'Test Yourself', bn: 'নিজেকে যাচাই' }, body: { en: 'Test your understanding of vector vs scalar superposition.', bn: 'ভেক্টর ও স্কেলার উপরিপাতন সংক্রান্ত প্রশ্নের উত্তর দাও।' } },
      { stepNumber: 8, title: { en: 'Explore Further', bn: 'আরও অন্বেষণ' }, body: { en: 'Proceed to Parallel Plate Capacitors to see uniform electric fields.', bn: 'সুষম তড়িৎ ক্ষেত্র দেখতে ধারকত্ব সিমুলেশনে যাও।' } },
    ],
    quiz: [
      {
        id: 'q-sim02-1',
        question: { en: 'At the exact midpoint between +4 μC and −4 μC charges, which statement is true?', bn: '+4 μC এবং −4 μC আধানের ঠিক মধ্যবিন্দুতে কোনটি সঠিক?' },
        options: [
          { en: 'Both E and V are zero', bn: 'E এবং V উভয়ই শূন্য' },
          { en: 'E is non-zero, while V = 0', bn: 'E অশূন্য, কিন্তু V = 0' },
          { en: 'E = 0, while V is non-zero', bn: 'E = 0, কিন্তু V অশূন্য' },
          { en: 'Both E and V point toward +4 μC', bn: 'উভয়ই +4 μC-এর দিকে' },
        ],
        correctIndex: 1,
        explanation: { en: 'Potentials V₁ + V₂ cancel as scalars (+V − V = 0), but both electric field vectors point toward the negative charge and add up.', bn: 'বিভব স্কেলার বলে যোগফল শূন্য হয়, কিন্তু দুটি ক্ষেত্র ভেক্টর একই দিকে থাকায় যোগ হয়ে অশূন্য থাকে।' },
      },
    ],
    relatedSimulationIds: ['sim-03', 'sim-06'],
  },
  {
    id: 'sim-03',
    number: 3,
    chapterId: 'electrostatics',
    title: { en: 'Capacitance & Capacitor Combinations', bn: 'ধারকত্ব ও ধারকের সমবায়' },
    subtitle: {
      en: 'Parallel-plate geometry, dielectric insertion, battery connected vs isolated, series/parallel',
      bn: 'সমান্তরাল পাত ধারক, ডাই-ইলেকট্রিক, ব্যাটারি যুক্ত/বিচ্ছিন্ন ও শ্রেণি-সমান্তরাল সমবায়',
    },
    blueprintCoverage: 'full',
    objectives: [
      { en: 'Explore how plate area A, spacing d, and dielectric constant κ govern C = εA/d.', bn: 'পাতের ক্ষেত্রফল A, দূরত্ব d ও ডাই-ইলেকট্রিক κ কীভাবে ধারকত্ব নিয়ন্ত্রণ করে তা দেখা।' },
      { en: 'Compare constant-V (battery connected) vs constant-Q (battery disconnected) behavior.', bn: 'ব্যাটারি যুক্ত (V স্থির) ও বিচ্ছিন্ন (Q স্থির) অবস্থার তুলনা করা।' },
    ],
    assumptions: [
      { en: 'Uniform electric field between plates; edge fringing fields neglected (d ≪ √A).', bn: 'পাতের মাঝে সুষম ক্ষেত্র ধরা হয়েছে; প্রান্তীয় প্রভাব উপেক্ষিত।' },
    ],
    recommendedAdditions: [
      { en: 'Explicitly connects C = εA/d and U = ½CV² to series/parallel C_eq (Blueprint §5).', bn: 'সুপারিশকৃত সংযোজন: সমান্তরাল পাতের জ্যামিতি ও শক্তির সূত্র স্পষ্টভাবে যুক্ত করা হয়েছে।' },
    ],
    realWorldExample: {
      en: 'Camera flash units charge a capacitor slowly from a battery, then discharge its stored energy ½CV² in milliseconds.',
      bn: 'ক্যামেরার ফ্ল্যাশে ধারক ব্যাটারি থেকে শক্তি সঞ্চয় করে মুহূর্তের মধ্যে উজ্জ্বল আলো দেয়।',
    },
    workedExample: {
      problem: { en: 'Three capacitors 4 μF, 4 μF, 2 μF are connected in series across 10 V. Find C_eq and charge Q.', bn: '4 μF, 4 μF ও 2 μF ধারক শ্রেণিতে 10 V উৎসে যুক্ত। তুল্য ধারকত্ব ও আধান কত?' },
      steps: { en: '1/C_eq = 1/4 + 1/4 + 1/2 = 1 ⇒ C_eq = 1 μF. Q = C_eq·V = 10 μC on each.', bn: '1/C_eq = 1/4 + 1/4 + 1/2 = 1 ⇒ C_eq = 1 μF। প্রতিটি ধারকে আধান Q = 10 μC।' },
      answer: 'C_eq = 1 μF, Q = 10 μC',
    },
    learningSteps: [
      { stepNumber: 1, title: { en: 'Understand the Concept', bn: 'ধারণা বুঝি' }, body: { en: 'A capacitor stores electric energy in the field between two separated conducting plates.', bn: 'ধারক দুটি পরিবাহী পাতের মধ্যকার তড়িৎ ক্ষেত্রে শক্তি সঞ্চয় করে।' } },
      { stepNumber: 2, title: { en: 'Observe Plates & Field', bn: 'পাত ও ক্ষেত্র দেখি' }, body: { en: 'Surface charges +σ and −σ appear on the plates with field lines crossing the dielectric.', bn: 'পাতে + ও − আধান জমে এবং মাঝে তড়িৎ ক্ষেত্ররেখা তৈরি হয়।' } },
      { stepNumber: 3, title: { en: 'Toggle Battery State', bn: 'ব্যাটারি অবস্থা বদলাই' }, body: { en: 'Disconnect the battery and widen d—notice V rises while Q stays locked!', bn: 'ব্যাটারি বিচ্ছিন্ন করে দূরত্ব d বাড়াও—দেখবে Q স্থির থাকায় বিভব V বেড়ে যায়!' } },
      { stepNumber: 4, title: { en: 'Understand Formula', bn: 'সূত্র বুঝি' }, body: { en: 'In series, charge Q is equal; in parallel, voltage V is equal.', bn: 'শ্রেণিতে আধান Q সমান এবং সমান্তরালে বিভব V সমান থাকে।' } },
      { stepNumber: 5, title: { en: 'Live Calculation', bn: 'তাৎক্ষণিক হিসাব' }, body: { en: 'Watch individual C₁, C₂, C₃ charges and energies update in real time.', bn: 'প্রতিটি ধারকের বিভব, আধান ও শক্তি লাইভ দেখো।' } },
      { stepNumber: 6, title: { en: 'Interpret Result', bn: 'ফলাফল ব্যাখ্যা' }, body: { en: 'Adding capacitors in parallel increases effective area, increasing C_eq.', bn: 'সমান্তরালে ধারক যোগ করলে কার্যকর ক্ষেত্রফল বাড়ে, তাই C_eq বাড়ে।' } },
      { stepNumber: 7, title: { en: 'Test Yourself', bn: 'নিজেকে যাচাই' }, body: { en: 'Solve the battery-isolated dielectric question below.', bn: 'নিচের কুইজে ডাই-ইলেকট্রিক সংক্রান্ত প্রশ্নের উত্তর দাও।' } },
      { stepNumber: 8, title: { en: 'Explore Further', bn: 'আরও অন্বেষণ' }, body: { en: 'Test capacitors in AC circuits in Simulation 09.', bn: 'সিমুলেশন ০৯-এ AC সার্কিটে ধারকের আচরণ দেখো।' } },
    ],
    quiz: [
      {
        id: 'q-sim03-1',
        question: { en: 'If a capacitor is charged and disconnected from the battery, then plate separation d is doubled, what happens to voltage V?', bn: 'ব্যাটারি বিচ্ছিন্ন অবস্থায় ধারকের পাতের দূরত্ব d দ্বিগুণ করলে বিভব V কী হবে?' },
        options: [
          { en: 'V is halved', bn: 'অর্ধেক হবে' },
          { en: 'V stays unchanged', bn: 'অপরিবর্তিত থাকবে' },
          { en: 'V doubles', bn: 'দ্বিগুণ হবে' },
          { en: 'V becomes zero', bn: 'শূন্য হবে' },
        ],
        correctIndex: 2,
        explanation: { en: 'With battery disconnected, Q is constant. Doubling d halves C = εA/d, so V = Q/C doubles.', bn: 'ব্যাটারি বিচ্ছিন্ন থাকায় Q স্থির। d দ্বিগুণ হলে C অর্ধেক হয়, ফলে V = Q/C দ্বিগুণ হয়।' },
      },
    ],
    relatedSimulationIds: ['sim-02', 'sim-09'],
  },
  {
    id: 'sim-04',
    number: 4,
    chapterId: 'current-electricity',
    title: { en: 'DC Circuit & Resistor Network', bn: 'DC সার্কিট ও রোধ নেটওয়ার্ক' },
    subtitle: {
      en: "Ohm's law, Kirchhoff's rules, internal resistance, electron vs conventional flow, & power",
      bn: 'ওহমের সূত্র, কির্শহফের সূত্র, অভ্যন্তরীণ রোধ, ইলেকট্রন প্রবাহ ও ক্ষমতা',
    },
    blueprintCoverage: 'full',
    objectives: [
      { en: 'Contrast electron drift direction with conventional current arrows.', bn: 'ইলেকট্রন প্রবাহ ও প্রচলিত তড়িৎ প্রবাহের দিকের পার্থক্য দেখা।' },
      { en: 'Observe how internal resistance r causes terminal voltage drop V = ε − Ir.', bn: 'অভ্যন্তরীণ রোধ r-এর কারণে প্রান্তীয় বিভব কীভাবে V = ε − Ir অনুযায়ী কমে তা দেখা।' },
    ],
    assumptions: [
      { en: 'Ohmic resistors with constant resistance; real incandescent filaments heat up and increase R.', bn: 'স্থির রোধক মডেল; বাস্তবে তাপমাত্রা বাড়লে ফিলামেন্টের রোধ বাড়ে।' },
    ],
    recommendedAdditions: [
      { en: 'Wire resistivity R = ρL/A and microscopic drift current I = nqAv_d (Blueprint §5).', bn: 'সুপারিশকৃত সংযোজন: তারের রোধকতা R = ρL/A ও তাড়ন বেগ।' },
    ],
    realWorldExample: {
      en: 'When starting a car engine, headlights dim briefly because the huge starter current causes a large Ir drop across the battery internal resistance.',
      bn: 'গাড়ি স্টার্ট দেওয়ার সময় হেডলাইট কিছুটা কমে যায়, কারণ ব্যাটারির অভ্যন্তরীণ রোধে Ir বিভব পতন হয়।',
    },
    workedExample: {
      problem: { en: 'A 12 V battery (r = 1 Ω) drives R₁ = 2 Ω in series with (R₂ = 3 Ω ∥ R₃ = 6 Ω). Find current and terminal voltage.', bn: '12 V (r = 1 Ω) ব্যাটারির সাথে R₁ = 2 Ω ও (3 Ω ∥ 6 Ω) যুক্ত। প্রবাহ ও প্রান্তীয় বিভব কত?' },
      steps: { en: 'R₂∥R₃ = (3×6)/(3+6) = 2 Ω. R_ext = 2+2 = 4 Ω. I = 12/(4+1) = 2.4 A. V_term = 12 − 2.4×1 = 9.6 V.', bn: 'R_ext = 4 Ω। I = 12/(4+1) = 2.4 A। প্রান্তীয় বিভব V_term = 9.6 V।' },
      answer: 'I = 2.4 A, V_term = 9.6 V',
    },
    learningSteps: [
      { stepNumber: 1, title: { en: 'Understand the Concept', bn: 'ধারণা বুঝি' }, body: { en: 'EMF pushes charge through external resistors and the cell’s own internal resistance r.', bn: 'কোষের EMF বাহ্যিক ও অভ্যন্তরীণ রোধের মধ্য দিয়ে তড়িৎ প্রবাহ চালায়।' } },
      { stepNumber: 2, title: { en: 'Observe Flow & Heat', bn: 'প্রবাহ ও তাপ দেখি' }, body: { en: 'Watch charge carriers move faster when resistance drops or EMF rises; bulbs glow proportionally to power P.', bn: 'রোধ কমলে প্রবাহ বাড়ে এবং বাল্বের উজ্জ্বলতা ক্ষমতা P অনুযায়ী পরিবর্তিত হয়।' } },
      { stepNumber: 3, title: { en: 'Switch Topologies', bn: 'সংযোগ বদলাই' }, body: { en: 'Compare Series, Parallel, and Mixed networks and toggle the circuit switch.', bn: 'সিরিজ, প্যারালাল ও মিশ্র সার্কিট পরিবর্তন করে দেখো।' } },
      { stepNumber: 4, title: { en: 'Understand Formula', bn: 'সূত্র বুঝি' }, body: { en: 'Kirchhoff junction ΣI = 0 and loop ΣE = ΣIR guarantee charge and energy conservation.', bn: 'কির্শহফের সূত্র জংশনে আধান এবং লুপে শক্তি সংরক্ষণ নিশ্চিত করে।' } },
      { stepNumber: 5, title: { en: 'Live Calculation', bn: 'তাৎক্ষণিক হিসাব' }, body: { en: 'Read every branch current I, voltage drop V, power P, and wire resistance R = ρL/A.', bn: 'প্রতিটি শাখার I, V, P এবং তারের রোধ দেখো।' } },
      { stepNumber: 6, title: { en: 'Interpret Result', bn: 'ফলাফল ব্যাখ্যা' }, body: { en: 'Adding parallel branches lowers R_eq, increasing total battery current and internal power loss I²r.', bn: 'সমান্তরালে শাখা বাড়ালে মোট রোধ কমে, ফলে প্রবাহ বাড়ে।' } },
      { stepNumber: 7, title: { en: 'Test Yourself', bn: 'নিজেকে যাচাই' }, body: { en: 'Answer the terminal voltage check below.', bn: 'নিচের কুইজে প্রান্তীয় বিভবের প্রশ্নের উত্তর দাও।' } },
      { stepNumber: 8, title: { en: 'Explore Further', bn: 'আরও অন্বেষণ' }, body: { en: 'Use precision null-point instruments in the Meter Bridge Lab next.', bn: 'নির্ভুল পরিমাপের জন্য মিটার ব্রিজ ল্যাবে যাও।' } },
    ],
    quiz: [
      {
        id: 'q-sim04-1',
        question: { en: 'When is terminal voltage V_term equal to the battery EMF ε?', bn: 'কখন ব্যাটারির প্রান্তীয় বিভব V_term এর তড়িৎচালক বল ε-এর সমান হয়?' },
        options: [
          { en: 'When load resistance R is zero (short circuit)', bn: 'যখন রোধ R = 0' },
          { en: 'When switch is open (I = 0) or r = 0', bn: 'যখন সুইচ খোলা (I = 0) বা r = 0' },
          { en: 'Only when R = r', bn: 'শুধু যখন R = r' },
          { en: 'Never', bn: 'কখনই নয়' },
        ],
        correctIndex: 1,
        explanation: { en: 'Since V_term = ε − Ir, V_term = ε whenever I = 0 (open circuit) or internal resistance r = 0.', bn: 'V_term = ε − Ir হওয়ায় প্রবাহ I = 0 বা r = 0 হলে উভয় সমান হয়।' },
      },
    ],
    relatedSimulationIds: ['sim-05', 'sim-08'],
  },
  {
    id: 'sim-05',
    number: 5,
    chapterId: 'current-electricity',
    title: { en: 'Meter Bridge & Potentiometer Lab', bn: 'মিটার ব্রিজ ও পোটেনশিওমিটার ভার্চুয়াল ল্যাব' },
    subtitle: {
      en: 'Null-deflection resistance & EMF comparison with repeated-readings uncertainty lab',
      bn: 'শূন্য বিচ্যুতি পদ্ধতিতে অজানা রোধ/EMF নির্ণয় ও পরিমাপের অনিশ্চয়তা বিশ্লেষণ',
    },
    blueprintCoverage: 'conditional',
    objectives: [
      { en: 'Find the Wheatstone null point l where galvanometer current vanishes.', bn: 'জকি সরিয়ে গ্যালভানোমিটারের শূন্য বিচ্যুতি বিন্দু খুঁজে বের করা।' },
      { en: 'Record repeated readings to compute mean, mean deviation, standard deviation, and % error (Blueprint §6).', bn: 'পুনরাবৃত্ত পাঠ নিয়ে গড়, গড় বিচ্যুতি, পরিমিত বিচ্যুতি ও শতকরা ত্রুটি নির্ণয়।' },
    ],
    assumptions: [
      { en: 'Ideal uniform resistance wire; contact & end resistances neglected.', bn: 'তারটি সুষম প্রস্থচ্ছেদের; সংযোগ ও প্রান্তীয় রোধ উপেক্ষিত।' },
    ],
    recommendedAdditions: [
      { en: 'Integrated Measurement & Uncertainty tool (Blueprint §6): least count, mean, mean deviation, σ, and % error.', bn: 'ব্লুপ্রিন্ট সেকশন ৬: পুনরাবৃত্ত পাঠ, লঘিষ্ঠ গণন ও শতকরা ত্রুটি ল্যাব যুক্ত।' },
    ],
    realWorldExample: {
      en: 'Strain gauges in digital weighing scales use a Wheatstone bridge to detect tiny micro-ohm resistance changes with high accuracy.',
      bn: 'ডিজিটাল ওজন মাপার যন্ত্রে স্ট্রেইন গেজ হুইটস্টোন ব্রিজ ব্যবহার করে ক্ষুদ্র রোধ পরিবর্তন মাপে।',
    },
    workedExample: {
      problem: { en: 'In a meter bridge, known R = 10 Ω balances at l = 60 cm. Find unknown X.', bn: 'মিটার ব্রিজে R = 10 Ω-এর জন্য নিস্পন্দ বিন্দু l = 60 cm। অজানা রোধ X কত?' },
      steps: { en: 'X = R · l / (100 − l) = 10 × 60 / 40 = 15 Ω.', bn: 'X = 10 × 60 / (100 − 60) = 15 Ω।' },
      answer: 'X = 15 Ω',
    },
    learningSteps: [
      { stepNumber: 1, title: { en: 'Understand the Concept', bn: 'ধারণা বুঝি' }, body: { en: 'At the null point, zero current flows through the galvanometer, eliminating meter loading errors.', bn: 'নিস্পন্দ বিন্দুতে গ্যালভানোমিটার দিয়ে কোনো প্রবাহ যায় না, তাই পরিমাপ অত্যন্ত নির্ভুল হয়।' } },
      { stepNumber: 2, title: { en: 'Slide the Jockey', bn: 'জকি সরাই' }, body: { en: 'Move the jockey slider along the 100 cm wire and watch the galvanometer needle swing left/right.', bn: 'তারের ওপর জকি সরিয়ে গ্যালভানোমিটারের সূচকের দিক পরিবর্তন দেখো।' } },
      { stepNumber: 3, title: { en: 'Log Repeated Readings', bn: 'পাঠ সংরক্ষণ করি' }, body: { en: 'Click "Record Trial" near null point to analyze measurement uncertainty and scatter.', bn: 'নিস্পন্দ বিন্দুর কাছে একাধিক পাঠ নিয়ে গড় ও বিচ্যুতি হিসাব করো।' } },
      { stepNumber: 4, title: { en: 'Understand Formula', bn: 'সূত্র বুঝি' }, body: { en: 'Meter bridge: X/R = l/(100−l). Potentiometer: E₁/E₂ = l₁/l₂.', bn: 'মিটার ব্রিজ: X/R = l/(100−l); পোটেনশিওমিটার: E₁/E₂ = l₁/l₂।' } },
      { stepNumber: 5, title: { en: 'Live Calculation', bn: 'তাৎক্ষণিক হিসাব' }, body: { en: 'Compare live measured value, true value, % error, and standard deviation.', bn: 'পরিমাপকৃত মান, প্রকৃত মান ও শতকরা ত্রুটি দেখো।' } },
      { stepNumber: 6, title: { en: 'Interpret Result', bn: 'ফলাফল ব্যাখ্যা' }, body: { en: 'Keeping null point near 50 cm minimizes percentage error from wire scale least count.', bn: 'নিস্পন্দ বিন্দু ৫০ cm-এর কাছাকাছি থাকলে শতকরা ত্রুটি সর্বনিম্ন হয়।' } },
      { stepNumber: 7, title: { en: 'Test Yourself', bn: 'নিজেকে যাচাই' }, body: { en: 'Verify why potentiometer beats a standard voltmeter for EMF.', bn: 'পোটেনশিওমিটারের সুবিধা সংক্রান্ত প্রশ্নের উত্তর দাও।' } },
      { stepNumber: 8, title: { en: 'Explore Further', bn: 'আরও অন্বেষণ' }, body: { en: 'Explore magnetic deflection of currents in Simulation 06.', bn: 'সিমুলেশন ০৬-এ তড়িৎধারার চৌম্বক ক্রিয়া দেখো।' } },
    ],
    quiz: [
      {
        id: 'q-sim05-1',
        question: { en: 'Why does a potentiometer measure true cell EMF more accurately than a moving-coil voltmeter?', bn: 'ভোল্টমিটারের চেয়ে পোটেনশিওমিটার কেন বেশি নির্ভুলভাবে EMF মাপে?' },
        options: [
          { en: 'It draws zero current from the cell at the null point', bn: 'নিস্পন্দ বিন্দুতে কোষ থেকে কোনো তড়িৎ টানে না' },
          { en: 'It uses higher resistance wire', bn: 'এটি বেশি রোধের তার ব্যবহার করে' },
          { en: 'It doubles the voltage', bn: 'এটি বিভব দ্বিগুণ করে' },
          { en: 'It works only on AC', bn: 'এটি কেবল AC-তে কাজ করে' },
        ],
        correctIndex: 0,
        explanation: { en: 'At balance, I = 0 so there is no Ir drop inside the cell: V_measured = ε.', bn: 'সাম্যাবস্থায় প্রবাহ শূন্য থাকায় অভ্যন্তরীণ বিভব পতন Ir = 0 হয়।' },
      },
    ],
    relatedSimulationIds: ['sim-04', 'sim-10'],
  },
  {
    id: 'sim-06',
    number: 6,
    chapterId: 'magnetism',
    title: { en: 'Magnetic Field & Lorentz Force Lab', bn: 'তড়িৎধারার চৌম্বক ক্ষেত্র ও চার্জের ওপর বল' },
    subtitle: {
      en: 'Wire/coil/solenoid B-fields, circular charge trajectory, wire torque, and Hall voltage',
      bn: 'তার/কুণ্ডলী/সলিনয়েডের ক্ষেত্র, বৃত্তাকার কণা পথ, টর্ক ও হল ভোল্টেজ',
    },
    blueprintCoverage: 'full',
    objectives: [
      { en: 'Compute B for straight wire, circular loop, and solenoid using Biot-Savart / Ampere results.', bn: 'সোজা তার, বৃত্তাকার কুণ্ডলী ও সলিনয়েডের চৌম্বক ক্ষেত্র নির্ণয়।' },
      { en: 'Observe how Lorentz force F = qvB sinθ curves moving charges and generates Hall voltage.', bn: 'লরেঞ্জ বলের কারণে চার্জ কণার বৃত্তাকার গতি ও হল ভোল্টেজ পর্যবেক্ষণ।' },
    ],
    assumptions: [
      { en: 'Uniform magnetic field across particle region; solenoid fringing edges omitted.', bn: 'সুষম চৌম্বক ক্ষেত্রের মডেল; প্রান্তীয় প্রভাব উপেক্ষিত।' },
    ],
    recommendedAdditions: [
      { en: 'Explicit cyclotron radius r = mv/(|q|B) and vector Lorentz law F = q(E + v × B) (Blueprint §5).', bn: 'সুপারিশকৃত সংযোজন: বক্রপথের ব্যাসার্ধ r = mv/(|q|B)।' },
    ],
    realWorldExample: {
      en: 'MRI scanners use superconducting solenoids (several Tesla) and Hall-effect probes measure magnetic fields inside smartphones.',
      bn: 'MRI মেশিনে শক্তিশালী সলিনয়েড এবং স্মার্টফোনের কম্পাসে হল-প্রভাব সেন্সর ব্যবহৃত হয়।',
    },
    workedExample: {
      problem: { en: 'A solenoid of 200 turns and length 20 cm carries 2 A. Find B inside.', bn: '20 cm দীর্ঘ ও 200 পাকের সলিনয়েডে 2 A প্রবাহ চললে ভেতরে চৌম্বক ক্ষেত্র B কত?' },
      steps: { en: 'n = 200 / 0.20 m = 1000 m⁻¹. B = μ₀nI = 4π×10⁻⁷ × 1000 × 2 ≈ 2.51 mT.', bn: 'n = 1000 m⁻¹। B = μ₀nI ≈ 2.51 mT।' },
      answer: 'B ≈ 2.51 mT',
    },
    learningSteps: [
      { stepNumber: 1, title: { en: 'Understand the Concept', bn: 'ধারণা বুঝি' }, body: { en: 'Moving charges create magnetic fields, and magnetic fields exert perpendicular forces on moving charges.', bn: 'তড়িৎ প্রবাহ চৌম্বক ক্ষেত্র তৈরি করে এবং সেই ক্ষেত্র চলমান চার্জের ওপর লম্ব বল প্রয়োগ করে।' } },
      { stepNumber: 2, title: { en: 'Observe Trajectory', bn: 'গতিপথ দেখি' }, body: { en: 'Watch the charged particle curve into a circle of radius r = mv/(|q|B).', bn: 'চার্জ কণার বৃত্তাকার গতিপথ ও ব্যাসার্ধ পরিবর্তন দেখো।' } },
      { stepNumber: 3, title: { en: 'Experiment', bn: 'পরীক্ষা করি' }, body: { en: 'Set angle θ = 0° to verify Lorentz force drops to zero when v ∥ B.', bn: 'কোণ θ = 0° করে দেখো v ও B সমান্তরাল হলে বল শূন্য হয়।' } },
      { stepNumber: 4, title: { en: 'Understand Formula', bn: 'সূত্র বুঝি' }, body: { en: 'F = qvB sinθ acts as centripetal force mv²/r, changing direction without changing speed.', bn: 'F = qvB sinθ কেন্দ্রমুখী বল হিসেবে কাজ করে, দ্রুতি নয় শুধু দিক বদলায়।' } },
      { stepNumber: 5, title: { en: 'Live Calculation', bn: 'তাৎক্ষণিক হিসাব' }, body: { en: 'Inspect live B, F, radius r, angular speed ω, coil torque τ, and Hall voltage V_H.', bn: 'লাইভ B, F, ব্যাসার্ধ, টর্ক ও হল ভোল্টেজ দেখো।' } },
      { stepNumber: 6, title: { en: 'Interpret Result', bn: 'ফলাফল ব্যাখ্যা' }, body: { en: 'Increasing current I strengthens B, tightening the cyclotron orbit radius.', bn: 'প্রবাহ I বাড়ালে B বাড়ে এবং কণার ঘূর্ণন ব্যাসার্ধ ছোট হয়।' } },
      { stepNumber: 7, title: { en: 'Test Yourself', bn: 'নিজেকে যাচাই' }, body: { en: 'Answer the parallel-velocity Lorentz check below.', bn: 'নিচের কুইজে অংশগ্রহণ করো।' } },
      { stepNumber: 8, title: { en: 'Explore Further', bn: 'আরও অন্বেষণ' }, body: { en: 'Explore magnetic flux and dipoles in Simulation 07.', bn: 'সিমুলেশন ০৭-এ চৌম্বক ফ্লাক্স ও দ্বিধ্রুব দেখো।' } },
    ],
    quiz: [
      {
        id: 'q-sim06-1',
        question: { en: 'An electron enters a uniform magnetic field parallel to the field lines (θ = 0°). What is the magnetic force?', bn: 'একটি ইলেকট্রন চৌম্বক ক্ষেত্রের সমান্তরালে (θ = 0°) প্রবেশ করলে চৌম্বক বল কত হবে?' },
        options: [
          { en: 'Maximum (qvB)', bn: 'সর্বোচ্চ (qvB)' },
          { en: 'Zero', bn: 'শূন্য' },
          { en: 'Half of maximum', bn: 'অর্ধেক' },
          { en: 'Depends on mass', bn: 'ভরের ওপর নির্ভরশীল' },
        ],
        correctIndex: 1,
        explanation: { en: 'Since F = qvB sin(0°) = 0, a charge moving parallel to B experiences no magnetic force.', bn: 'sin(0°) = 0 হওয়ায় সমান্তরাল গতির ক্ষেত্রে চৌম্বক বল শূন্য হয়।' },
      },
    ],
    relatedSimulationIds: ['sim-07', 'sim-08'],
  },
  {
    id: 'sim-07',
    number: 7,
    chapterId: 'magnetism',
    title: { en: 'Magnetic Flux & Dipole Studio', bn: 'চৌম্বক ফ্লাক্স ও দ্বিধ্রুব' },
    subtitle: {
      en: 'Surface orientation flux Φ = BA cosθ, linear permeability B = μH, and dipole torque',
      bn: 'পৃষ্ঠের কোণনির্ভর ফ্লাক্স Φ = BA cosθ, ভেদ্যতা B = μH এবং দ্বিধ্রুবের টর্ক',
    },
    blueprintCoverage: 'partial',
    objectives: [
      { en: 'Understand why flux depends on cosθ while dipole torque depends on sinθ.', bn: 'ফ্লাক্স কেন cosθ এবং টর্ক কেন sinθ-এর ওপর নির্ভর করে তা বোঝা।' },
      { en: 'See how linear medium relative permeability μᵣ amplifies magnetic flux density B.', bn: 'রৈখিক মাধ্যমের আপেক্ষিক ভেদ্যতা μᵣ কীভাবে B বাড়ায় তা দেখা।' },
    ],
    assumptions: [
      { en: 'Linear, isotropic magnetic medium (B = μ₀μᵣH); ferromagnetic hysteresis is excluded.', bn: 'রৈখিক ও সমসত্ত্ব মাধ্যম; হিস্টেরেসিস লুপ অন্তর্ভুক্ত নয়।' },
    ],
    recommendedAdditions: [],
    realWorldExample: {
      en: 'Soft iron cores (high μᵣ) inside transformer coils concentrate magnetic flux lines thousands of times stronger than air.',
      bn: 'ট্রান্সফরমারের ভেতরে কাঁচা লোহার কোর (উচ্চ μᵣ) চৌম্বক ফ্লাক্স বহুগুণ বাড়িয়ে দেয়।',
    },
    workedExample: {
      problem: { en: 'A 100 cm² loop sits at θ = 60° to a 0.2 T field. Find magnetic flux Φ.', bn: '100 cm² ক্ষেত্রফলের তল 0.2 T ক্ষেত্রের সাথে 60° কোণে থাকলে ফ্লাক্স কত?' },
      steps: { en: 'A = 0.01 m². Φ = BA cos60° = 0.2 × 0.01 × 0.5 = 1.0 mWb.', bn: 'Φ = 0.2 × 0.01 × cos60° = 1.0 mWb।' },
      answer: 'Φ = 1.0 mWb',
    },
    learningSteps: [
      { stepNumber: 1, title: { en: 'Understand the Concept', bn: 'ধারণা বুঝি' }, body: { en: 'Magnetic flux counts field lines piercing a tilted area; θ is measured from the surface normal.', bn: 'পৃষ্ঠের লম্ব বা normal-এর সাথে ক্ষেত্রের কোণের ওপর ফ্লাক্স নির্ভর করে।' } },
      { stepNumber: 2, title: { en: 'Observe Compass & Surface', bn: 'কম্পাস ও তল দেখি' }, body: { en: 'Rotate the loop and watch compass needles and piercing field lines change.', bn: 'পৃষ্ঠের কোণ ঘোরালে ভেদ করা বলরেখা কীভাবে কমে বা বাড়ে দেখো।' } },
      { stepNumber: 3, title: { en: 'Adjust μᵣ', bn: 'মাধ্যম বদলাই' }, body: { en: 'Increase relative permeability μᵣ to see B scale linearly with H.', bn: 'মাধ্যমের μᵣ বাড়িয়ে দেখো কীভাবে চৌম্বক ক্ষেত্র B বেড়ে যায়।' } },
      { stepNumber: 4, title: { en: 'Understand Formula', bn: 'সূত্র বুঝি' }, body: { en: 'Φ = BA cosθ peaks at θ = 0° (face-on), whereas τ = mB sinθ peaks at θ = 90°.', bn: 'θ = 0°-এ ফ্লাক্স সর্বোচ্চ এবং θ = 90°-এ টর্ক সর্বোচ্চ হয়।' } },
      { stepNumber: 5, title: { en: 'Live Calculation', bn: 'তাৎক্ষণিক হিসাব' }, body: { en: 'Observe live B, Φ, τ, and dipole potential energy U.', bn: 'তাৎক্ষণিক B, Φ, টর্ক ও বিভব শক্তি দেখো।' } },
      { stepNumber: 6, title: { en: 'Interpret Result', bn: 'ফলাফল ব্যাখ্যা' }, body: { en: 'When θ = 90°, field lines graze parallel to the loop so Φ = 0.', bn: 'θ = 90° হলে কোনো বলরেখা তল ভেদ করে না, তাই Φ = 0।' } },
      { stepNumber: 7, title: { en: 'Test Yourself', bn: 'নিজেকে যাচাই' }, body: { en: 'Complete the flux angle check below.', bn: 'নিচের প্রশ্নের উত্তর দাও।' } },
      { stepNumber: 8, title: { en: 'Explore Further', bn: 'আরও অন্বেষণ' }, body: { en: 'See how changing Φ produces electricity in Simulation 08!', bn: 'ফ্লাক্স পরিবর্তনে কীভাবে তড়িৎ তৈরি হয় তা সিমুলেশন ০৮-এ দেখো।' } },
    ],
    quiz: [
      {
        id: 'q-sim07-1',
        question: { en: 'At what angle θ between B and the surface normal is magnetic flux Φ zero?', bn: 'ক্ষেত্র ও তলের অভিলম্বের কোণ θ কত হলে চৌম্বক ফ্লাক্স শূন্য হয়?' },
        options: [
          { en: '0°', bn: '0°' },
          { en: '45°', bn: '45°' },
          { en: '90°', bn: '90°' },
          { en: '180°', bn: '180°' },
        ],
        correctIndex: 2,
        explanation: { en: 'Φ = BA cos(90°) = 0 because field lines run parallel to the surface plane.', bn: 'cos(90°) = 0 হওয়ায় বলরেখা তল ভেদ করে না।' },
      },
    ],
    relatedSimulationIds: ['sim-06', 'sim-08'],
  },
  {
    id: 'sim-08',
    number: 8,
    chapterId: 'induction-ac',
    title: { en: 'Induction, Generator & Transformer Lab', bn: 'আবেশ, জেনারেটর ও ট্রান্সফরমার' },
    subtitle: {
      en: "Faraday-Lenz induction, rotating AC generator output, and step-up/down transformer",
      bn: 'ফ্যারাডে-লেন্জের আবেশ, AC জেনারেটর ও স্টেপ-আপ/ডাউন ট্রান্সফরমার',
    },
    blueprintCoverage: 'full',
    objectives: [
      { en: 'Verify that EMF depends on rate of change dΦ/dt, not static magnetic field B.', bn: 'স্থির B নয়, ফ্লাক্সের পরিবর্তনের হার dΦ/dt-এর ওপর EMF নির্ভর করে তা বোঝা।' },
      { en: 'Test ideal vs real transformer efficiency with copper & core losses.', bn: 'আদর্শ ও বাস্তব (কপার/কোর লস সহ) ট্রান্সফরমারের দক্ষতা তুলনা।' },
    ],
    assumptions: [
      { en: 'Ideal transformer assumes 100% flux linkage; real toggle introduces realistic core/copper losses.', bn: 'আদর্শ ট্রান্সফরমারে শূন্য ক্ষয় ধরা হয়; বাস্তব মোডে কপার ও কোর লস দেখানো হয়েছে।' },
    ],
    recommendedAdditions: [],
    realWorldExample: {
      en: 'Power grid substations use step-up transformers to transmit electricity at high voltage (low I²R line loss) and step it down near homes.',
      bn: 'বিদ্যুৎ গ্রিডে স্টেপ-আপ ট্রান্সফরমার দিয়ে উচ্চ ভোল্টেজে বিদ্যুৎ পাঠিয়ে তারের তাপীয় অপচয় কমানো হয়।',
    },
    workedExample: {
      problem: { en: 'A transformer has Nₚ = 100, Nₛ = 200, Vₚ = 220 V, Iₚ = 2 A (ideal). Find Vₛ and Iₛ.', bn: 'Nₚ = 100, Nₛ = 200, Vₚ = 220 V, Iₚ = 2 A হলে Vₛ ও Iₛ কত?' },
      steps: { en: 'Vₛ = Vₚ(Nₛ/Nₚ) = 220 × 2 = 440 V. Iₛ = Iₚ(Nₚ/Nₛ) = 2 × 0.5 = 1 A.', bn: 'Vₛ = 440 V এবং Iₛ = 1 A।' },
      answer: 'Vₛ = 440 V, Iₛ = 1 A',
    },
    learningSteps: [
      { stepNumber: 1, title: { en: 'Understand the Concept', bn: 'ধারণা বুঝি' }, body: { en: 'Only a changing magnetic flux induces voltage; the minus sign in Lenz’s law opposes the change.', bn: 'ফ্লাক্স পরিবর্তন হলেই EMF জন্মে; লেন্জের ঋণাত্মক চিহ্ন পরিবর্তনের বিরোধিতা নির্দেশ করে।' } },
      { stepNumber: 2, title: { en: 'Observe Motion', bn: 'গতি পর্যবেক্ষণ' }, body: { en: 'Switch between Moving Magnet, AC Generator, and Transformer modes.', bn: 'চুম্বক গতি, AC জেনারেটর ও ট্রান্সফরমার মোড বদলে অ্যানিমেশন দেখো।' } },
      { stepNumber: 3, title: { en: 'Experiment', bn: 'পরীক্ষা করি' }, body: { en: 'Toggle Real Mode in Transformer to compare ideal vs core-loss output.', bn: 'ট্রান্সফরমারে আদর্শ বনাম বাস্তব মোড টগল করে দেখো।' } },
      { stepNumber: 4, title: { en: 'Understand Formula', bn: 'সূত্র বুঝি' }, body: { en: 'ε = −N dΦ/dt scales directly with coil turns N and rotation speed ω.', bn: 'পাকসংখ্যা N ও পরিবর্তনের হার বাড়লে আবিষ্ট EMF বাড়ে।' } },
      { stepNumber: 5, title: { en: 'Live Calculation', bn: 'তাৎক্ষণিক হিসাব' }, body: { en: 'Track live flux Φ, dΦ/dt, induced EMF, and secondary voltage/current.', bn: 'লাইভ ফ্লাক্স, dΦ/dt ও ট্রান্সফরমার আউটপুট দেখো।' } },
      { stepNumber: 6, title: { en: 'Interpret Result', bn: 'ফলাফল ব্যাখ্যা' }, body: { en: 'Stepping voltage up steps current down proportionally so power V·I stays conserved.', bn: 'ভোল্টেজ বাড়ালে প্রবাহ আনুপাতিক হারে কমে, ফলে মোট ক্ষমতা সংরক্ষিত থাকে।' } },
      { stepNumber: 7, title: { en: 'Test Yourself', bn: 'নিজেকে যাচাই' }, body: { en: 'Check why DC fails in a transformer.', bn: 'নিচের কুইজের উত্তর দাও।' } },
      { stepNumber: 8, title: { en: 'Explore Further', bn: 'আরও অন্বেষণ' }, body: { en: 'Inspect sinusoidal AC RMS and reactance in Simulation 09.', bn: 'সিমুলেশন ০৯-এ AC সার্কিট ও RMS পরিমাপ দেখো।' } },
    ],
    quiz: [
      {
        id: 'q-sim08-1',
        question: { en: 'Why does a transformer NOT work with a steady DC battery input?', bn: 'স্থির DC ব্যাটারিতে ট্রান্সফরমার কেন কাজ করে না?' },
        options: [
          { en: 'DC has too little voltage', bn: 'DC ভোল্টেজ কম' },
          { en: 'Steady DC produces constant flux, so dΦ/dt = 0', bn: 'স্থির DC-তে ফ্লাক্স বদলায় না, তাই dΦ/dt = 0' },
          { en: 'Copper coils block DC', bn: 'তামার তার DC আটকে দেয়' },
          { en: 'Iron cores melt with DC', bn: 'লোহার কোর গলে যায়' },
        ],
        correctIndex: 1,
        explanation: { en: 'Faraday induction requires dΦ/dt ≠ 0. Steady DC creates constant flux, inducing zero secondary EMF.', bn: 'আবেশের জন্য ফ্লাক্স পরিবর্তন দরকার; স্থির DC-তে dΦ/dt = 0।' },
      },
    ],
    relatedSimulationIds: ['sim-07', 'sim-09'],
  },
  {
    id: 'sim-09',
    number: 9,
    chapterId: 'induction-ac',
    title: { en: 'AC Circuit & RMS Meter Lab', bn: 'AC সার্কিট ও RMS পরিমাপক' },
    subtitle: {
      en: 'Sinusoidal oscilloscope, RMS (0.707) vs average (0.637), phasor diagram, and RLC resonance',
      bn: 'সাইন তরঙ্গ ওসিলোস্কোপ, RMS (0.707) বনাম গড় (0.637), ফেজর ও RLC রেজোন্যান্স',
    },
    blueprintCoverage: 'partial',
    objectives: [
      { en: 'Distinguish peak V₀, RMS V₀/√2 ≈ 0.707V₀, and full-wave rectified average 0.637V₀.', bn: 'শীর্ষ V₀, RMS (0.707V₀) এবং পূর্ণ-তরঙ্গ গড় মানের (0.637V₀) পার্থক্য বোঝা।' },
      { en: 'Visualize phase shift φ between current and voltage on oscilloscope and phasor plots.', bn: 'ওসিলোস্কোপ ও ফেজরে ভোল্টেজ ও প্রবাহের দশা পার্থক্য φ দেখা।' },
    ],
    assumptions: [
      { en: 'V_rms = V₀/√2 applies strictly to pure sinusoidal waveforms.', bn: 'V₀/√2 সম্পর্কটি কেবল সাইন তরঙ্গের জন্য প্রযোজ্য।' },
    ],
    recommendedAdditions: [
      { en: 'Capacitive reactance X_C = 1/(ωC), impedance Z = √(R²+(X_L−X_C)²), and resonance ω₀ = 1/√(LC) (Blueprint §5).', bn: 'সুপারিশকৃত সংযোজন: X_C, মোট ইম্পিড্যান্স Z এবং রেজোন্যান্স ω₀ = 1/√(LC)।' },
    ],
    realWorldExample: {
      en: '220 V household AC is an RMS value; its actual peak voltage swings up to 220 × √2 ≈ 311 V 50 times every second.',
      bn: 'বাসাবাড়ির 220 V AC আসলে RMS মান; এর আসল শীর্ষ ভোল্টেজ প্রায় 311 V।' },
    workedExample: {
      problem: { en: 'An AC source has V₀ = 100 V. Compare V_rms and full-wave rectified average.', bn: 'AC উৎসের V₀ = 100 V হলে V_rms ও পূর্ণ-তরঙ্গ গড় মান কত?' },
      steps: { en: 'V_rms = 100/√2 ≈ 70.71 V. Rectified avg = 2×100/π ≈ 63.66 V.', bn: 'V_rms = 70.71 V এবং পূর্ণ-তরঙ্গ গড় = 63.66 V।' },
      answer: 'V_rms = 70.71 V, V_avg(rect) = 63.66 V',
    },
    learningSteps: [
      { stepNumber: 1, title: { en: 'Understand the Concept', bn: 'ধারণা বুঝি' }, body: { en: 'Inductors oppose rapid current changes so current lags voltage; capacitors make current lead.', bn: 'ইন্ডাক্টরে প্রবাহ ভোল্টেজের চেয়ে পিছিয়ে থাকে এবং ধারকে এগিয়ে থাকে।' } },
      { stepNumber: 2, title: { en: 'Observe Scope & Phasor', bn: 'তরঙ্গ ও ফেজর দেখি' }, body: { en: 'Watch the dual-trace V(t) & I(t) waves shift as you change frequency.', bn: 'ফ্রিকোয়েন্সি বদলালে V(t) ও I(t) তরঙ্গের দশা পার্থক্য কীভাবে বদলায় দেখো।' } },
      { stepNumber: 3, title: { en: 'Enable RLC Resonance', bn: 'RLC রেজোন্যান্স পরীক্ষা' }, body: { en: 'Toggle the capacitor C on and tune frequency near f₀ to watch Z drop to R!', bn: 'ধারক C যুক্ত করে রেজোন্যান্স ফ্রিকোয়েন্সির কাছে Z সর্বনিম্ন হওয়া দেখো।' } },
      { stepNumber: 4, title: { en: 'Understand Formula', bn: 'সূত্র বুঝি' }, body: { en: 'P_avg = V_rms I_rms cosφ drops to zero in a pure inductor where φ = 90°.', bn: 'বিশুদ্ধ ইন্ডাক্টরে φ = 90° হওয়ায় গড় ক্ষমতা P_avg = 0।' } },
      { stepNumber: 5, title: { en: 'Live Calculation', bn: 'তাৎক্ষণিক হিসাব' }, body: { en: 'Read X_L, X_C, Z, I_rms, power factor cosφ, and 0.707 vs 0.637 voltage meters.', bn: 'তাৎক্ষণিক X_L, X_C, Z, পাওয়ার ফ্যাক্টর ও RMS মান দেখো।' } },
      { stepNumber: 6, title: { en: 'Interpret Result', bn: 'ফলাফল ব্যাখ্যা' }, body: { en: 'At resonance, inductive and capacitive reactances cancel (X_L = X_C), giving cosφ = 1.', bn: 'রেজোন্যান্সে X_L = X_C হওয়ায় পাওয়ার ফ্যাক্টর ১ হয়।' } },
      { stepNumber: 7, title: { en: 'Test Yourself', bn: 'নিজেকে যাচাই' }, body: { en: 'Verify the 0.707 vs 0.637 distinction in the quiz.', bn: 'নিচের কুইজে 0.707 বনাম 0.637 যাচাই করো।' } },
      { stepNumber: 8, title: { en: 'Explore Further', bn: 'আরও অন্বেষণ' }, body: { en: 'Compare alternating waves with optical wave interference in Simulation 11.', bn: 'সিমুলেশন ১১-এ আলোক তরঙ্গের ব্যতিচার দেখো।' } },
    ],
    quiz: [
      {
        id: 'q-sim09-1',
        question: { en: 'What does 0.637 V₀ represent for a sinusoidal AC voltage?', bn: 'সাইন তরঙ্গের ক্ষেত্রে 0.637 V₀ কী নির্দেশ করে?' },
        options: [
          { en: 'RMS voltage', bn: 'RMS ভোল্টেজ' },
          { en: 'Full-wave rectified average voltage', bn: 'পূর্ণ-তরঙ্গ রেক্টিফায়েড গড় ভোল্টেজ' },
          { en: 'Peak-to-peak voltage', bn: 'পিক-টু-পিক ভোল্টেজ' },
          { en: 'Inductive drop', bn: 'ইন্ডাক্টিভ পতন' },
        ],
        correctIndex: 1,
        explanation: { en: '0.707 V₀ (V₀/√2) is the RMS value, while 0.637 V₀ (2V₀/π) is the average of a full-wave rectified sine wave.', bn: '0.707 V₀ হলো RMS মান এবং 0.637 V₀ হলো পূর্ণ-তরঙ্গ রেক্টিফায়েড সাইন তরঙ্গের গড় মান।' },
      },
    ],
    relatedSimulationIds: ['sim-08', 'sim-16'],
  },
  {
    id: 'sim-10',
    number: 10,
    chapterId: 'geometric-optics',
    title: { en: 'Refraction, Lens, Mirror & Prism Bench', bn: 'প্রতিসরণ, লেন্স, দর্পণ ও প্রিজম অপটিক্স বেঞ্চ' },
    subtitle: {
      en: "Snell's law, total internal reflection, ray-tracing bench, optical power, and prism dispersion",
      bn: 'স্নেলের সূত্র, পূর্ণ অভ্যন্তরীণ প্রতিফলন, রশ্মিচিত্র বেঞ্চ, ক্ষমতা ও প্রিজম',
    },
    blueprintCoverage: 'full',
    objectives: [
      { en: 'Verify critical angle sin C = n₂/n₁ and total internal reflection when n₁ > n₂.', bn: 'n₁ > n₂ হলে সংকট কোণ ও পূর্ণ অভ্যন্তরীণ প্রতিফলন পরীক্ষা করা।' },
      { en: 'Match ray-diagram image positions with 1/f = 1/v + 1/u and magnification m.', bn: 'রশ্মিচিত্রে বিম্বের অবস্থানের সাথে লেন্স ও দর্পণ সূত্র মিলিয়ে দেখা।' },
    ],
    assumptions: [
      { en: 'Thin lens & paraxial ray approximation; real-is-positive sign convention displayed on screen.', bn: 'পাতলা লেন্স ও প্যারাক্সিয়াল অনুমান; চিহ্ন-রীতি পর্দায় প্রদর্শিত।' },
    ],
    recommendedAdditions: [
      { en: "Lens Maker's formula: 1/f = (n − 1)(1/R₁ − 1/R₂) (Blueprint §5).", bn: 'সুপারিশকৃত সংযোজন: লেন্স প্রস্তুতকারক সূত্র 1/f = (n − 1)(1/R₁ − 1/R₂)।' },
    ],
    realWorldExample: {
      en: 'Optical fibers bounce internet laser pulses thousands of kilometers using total internal reflection inside glass cores.',
      bn: 'অপটিক্যাল ফাইবারে পূর্ণ অভ্যন্তরীণ প্রতিফলনের মাধ্যমে আলোক সংকেত দ্রুত পরিবাহিত হয়।',
    },
    workedExample: {
      problem: { en: 'An object sits u = 20 cm before a convex lens of f = 10 cm. Find v and magnification m.', bn: 'f = 10 cm উত্তল লেন্সের সামনে u = 20 cm দূরে বস্তু থাকলে v ও বিবর্ধন m কত?' },
      steps: { en: '1/v = 1/10 − 1/20 = 1/20 ⇒ v = +20 cm (real). m = −v/u = −1 (inverted, same size).', bn: '1/v = 1/10 − 1/20 ⇒ v = +20 cm। বিবর্ধন m = −1।' },
      answer: 'v = +20 cm, m = −1',
    },
    learningSteps: [
      { stepNumber: 1, title: { en: 'Understand the Concept', bn: 'ধারণা বুঝি' }, body: { en: 'Light bends toward the normal entering denser media and bends away entering rarer media.', bn: 'ঘন মাধ্যমে আলো অভিলম্বের দিকে বেঁকে যায় এবং হালকা মাধ্যমে দূরে সরে যায়।' } },
      { stepNumber: 2, title: { en: 'Observe Ray Tracing', bn: 'রশ্মিচিত্র দেখি' }, body: { en: 'Switch tabs between Refraction/TIR, Lens/Mirror Bench, and Prism.', bn: 'প্রতিসরণ, লেন্স/দর্পণ ও প্রিজম ট্যাবে রশ্মির পথ দেখো।' } },
      { stepNumber: 3, title: { en: 'Move Object u', bn: 'বস্তুর দূরত্ব বদলাই' }, body: { en: 'Bring the object inside focal length f to watch a real inverted image flip into a virtual magnified one!', bn: 'বস্তুকে ফোকাস দূরত্ব f-এর ভেতরে এনে অবাস্তব ও বিবর্ধিত বিম্ব তৈরি দেখো।' } },
      { stepNumber: 4, title: { en: 'Understand Formula', bn: 'সূত্র বুঝি' }, body: { en: '1/f = 1/v + 1/u and P(D) = 1/f(m) link focal length to image distance and power.', bn: 'লেন্স সমীকরণ ও ক্ষমতা P = 1/f এর সম্পর্ক বুঝে নাও।' } },
      { stepNumber: 5, title: { en: 'Live Calculation', bn: 'তাৎক্ষণিক হিসাব' }, body: { en: 'Read live v, m, P, critical angle C, and prism deviation δ.', bn: 'তাৎক্ষণিক v, m, P, সংকট কোণ ও প্রিজম বিচ্যুতি দেখো।' } },
      { stepNumber: 6, title: { en: 'Interpret Result', bn: 'ফলাফল ব্যাখ্যা' }, body: { en: 'Beyond the critical angle C, 100% of light reflects back inside the denser medium.', bn: 'সংকট কোণের চেয়ে বড় কোণে আপতিত হলে সম্পূর্ণ আলো প্রতিফলিত হয়।' } },
      { stepNumber: 7, title: { en: 'Test Yourself', bn: 'নিজেকে যাচাই' }, body: { en: 'Answer the TIR condition question below.', bn: 'নিচের কুইজে পূর্ণ অভ্যন্তরীণ প্রতিফলনের শর্ত যাচাই করো।' } },
      { stepNumber: 8, title: { en: 'Explore Further', bn: 'আরও অন্বেষণ' }, body: { en: 'Move from rays to wave interference in Simulation 11.', bn: 'সিমুলেশন ১১-এ আলোর তরঙ্গ প্রকৃতি ও ব্যতিচার দেখো।' } },
    ],
    quiz: [
      {
        id: 'q-sim10-1',
        question: { en: 'Which condition is mandatory for Total Internal Reflection (TIR)?', bn: 'পূর্ণ অভ্যন্তরীণ প্রতিফলনের জন্য কোন শর্তটি অপরিহার্য?' },
        options: [
          { en: 'Light must travel from rarer to denser medium (n₁ < n₂)', bn: 'আলো হালকা থেকে ঘন মাধ্যমে যেতে হবে' },
          { en: 'Light must travel from denser to rarer medium (n₁ > n₂) with i > C', bn: 'আলো ঘন থেকে হালকা মাধ্যমে যেতে হবে ও আপতন কোণ i > C হতে হবে' },
          { en: 'Angle of incidence must be 0°', bn: 'আপতন কোণ 0° হতে হবে' },
          { en: 'n₁ must equal n₂', bn: 'n₁ = n₂ হতে হবে' },
        ],
        correctIndex: 1,
        explanation: { en: 'sin C = n₂/n₁ only exists (≤ 1) when n₁ > n₂, and TIR occurs when i > C.', bn: 'ঘন থেকে হালকা মাধ্যমে যাওয়ার সময় i > C হলেই পূর্ণ অভ্যন্তরীণ প্রতিফলন ঘটে।' },
      },
    ],
    relatedSimulationIds: ['sim-11', 'sim-05'],
  },
  {
    id: 'sim-11',
    number: 11,
    chapterId: 'wave-optics',
    title: { en: 'Wave Animator & Double-Slit Interference', bn: 'তরঙ্গ অ্যানিমেটর ও দ্বি-চির ব্যতিচার' },
    subtitle: {
      en: "Travelling wave superposition, Young's double-slit fringes β = λD/d, and single-slit diffraction",
      bn: 'চলমান তরঙ্গের উপরিপাতন, ইয়ং-এর দ্বি-চির ডোরা β = λD/d ও একক চির অপবর্তন',
    },
    blueprintCoverage: 'partial',
    objectives: [
      { en: 'Observe how crest-trough superposition produces bright and dark fringes on a screen.', bn: 'দুটি তরঙ্গের উপরিপাতনে উজ্জ্বল ও অন্ধকার ডোরা কীভাবে গঠিত হয় তা দেখা।' },
      { en: 'Explore how fringe spacing β = λD/d responds to wavelength λ, distance D, and slit spacing d.', bn: 'তরঙ্গদৈর্ঘ্য λ, পর্দার দূরত্ব D ও চিরের ব্যবধান d-এর সাথে ডোরার প্রস্থ β কীভাবে বদলায়।' },
    ],
    assumptions: [
      { en: 'Coherent monochromatic source and small-angle approximation (sinθ ≈ tanθ ≈ y/D).', bn: 'সুসংগত একবর্ণী উৎস ও ক্ষুদ্র কোণের অনুমান।' },
    ],
    recommendedAdditions: [
      { en: 'Wave intensity I ∝ A², phase difference Δφ = 2πΔx/λ, and full single-slit diffraction envelope a sinθ = mλ (Blueprint §5).', bn: 'সুপারিশকৃত সংযোজন: I ∝ A², Δφ = 2πΔx/λ এবং একক চির অপবর্তন প্যাটার্ন।' },
    ],
    realWorldExample: {
      en: 'Anti-reflective coatings on eyeglasses use destructive wave interference to cancel reflected glare.',
      bn: 'চশমার অ্যান্টি-রিফ্লেক্টিভ কোটিং ধ্বংসাত্মক ব্যতিচার ব্যবহার করে আলোর ঝলক কমায়।',
    },
    workedExample: {
      problem: { en: 'Light of λ = 600 nm hits slits separated by d = 0.3 mm, screen at D = 1.5 m. Find fringe width β.', bn: 'λ = 600 nm, d = 0.3 mm, D = 1.5 m হলে ডোরার প্রস্থ β কত?' },
      steps: { en: 'β = λD/d = (600×10⁻⁹ × 1.5) / (0.3×10⁻³) = 3.0×10⁻³ m = 3.0 mm.', bn: 'β = λD/d = 3.0 mm।' },
      answer: 'β = 3.0 mm',
    },
    learningSteps: [
      { stepNumber: 1, title: { en: 'Understand the Concept', bn: 'ধারণা বুঝি' }, body: { en: 'Waves add algebraically: in-phase crests double amplitude (bright), opposite phases cancel (dark).', bn: 'সমদশার তরঙ্গ যুক্ত হয়ে উজ্জ্বল এবং বিপরীত দশার তরঙ্গ বাতিল হয়ে অন্ধকার ডোরা তৈরি করে।' } },
      { stepNumber: 2, title: { en: 'Observe Wavefronts', bn: 'তরঙ্গ দেখি' }, body: { en: 'Watch waves propagate and interfere on the animated screen intensity strip.', bn: 'তরঙ্গের অগ্রগতি ও পর্দায় উজ্জ্বল-অন্ধকার ডোরা দেখো।' } },
      { stepNumber: 3, title: { en: 'Vary λ, d, and D', bn: 'λ, d ও D বদলাই' }, body: { en: 'Slide slit spacing d smaller—notice fringes spread wider apart!', bn: 'চিরের ব্যবধান d কমালে ডোরার প্রস্থ β কীভাবে বাড়ে দেখো।' } },
      { stepNumber: 4, title: { en: 'Understand Formula', bn: 'সূত্র বুঝি' }, body: { en: 'β = λD/d shows direct proportionality to λ, D and inverse proportionality to d.', bn: 'β = λD/d অনুযায়ী λ ও D বাড়লে ডোরা চওড়া হয়, d বাড়লে সরু হয়।' } },
      { stepNumber: 5, title: { en: 'Live Calculation', bn: 'তাৎক্ষণিক হিসাব' }, body: { en: 'Check wave speed v = fλ, path difference, and fringe width β.', bn: 'তরঙ্গ বেগ, দশা পার্থক্য ও β-এর মান দেখো।' } },
      { stepNumber: 6, title: { en: 'Interpret Result', bn: 'ফলাফল ব্যাখ্যা' }, body: { en: 'Blue light (shorter λ) forms narrower fringes than red light (longer λ).', bn: 'নীল আলোতে (ছোট λ) লাল আলোর চেয়ে সরু ডোরা তৈরি হয়।' } },
      { stepNumber: 7, title: { en: 'Test Yourself', bn: 'নিজেকে যাচাই' }, body: { en: 'Solve the fringe spacing question below.', bn: 'নিচের কুইজে অংশগ্রহণ করো।' } },
      { stepNumber: 8, title: { en: 'Explore Further', bn: 'আরও অন্বেষণ' }, body: { en: 'Discover particle-like photons in Quantum Lab (Simulation 13).', bn: 'সিমুলেশন ১৩-এ আলোর কণা ধর্ম (ফোটন) দেখো।' } },
    ],
    quiz: [
      {
        id: 'q-sim11-1',
        question: { en: "In Young's double-slit experiment, if slit separation d is doubled, what happens to fringe width β?", bn: 'ইয়ং-এর দ্বি-চির পরীক্ষায় চিরের দূরত্ব d দ্বিগুণ করলে ডোরার প্রস্থ β কী হবে?' },
        options: [
          { en: 'Doubles', bn: 'দ্বিগুণ হবে' },
          { en: 'Halves', bn: 'অর্ধেক হবে' },
          { en: 'Quadruples', bn: 'চারগুণ হবে' },
          { en: 'Stays unchanged', bn: 'অপরিবর্তিত থাকবে' },
        ],
        correctIndex: 1,
        explanation: { en: 'Since β = λD/d, doubling d halves the fringe width β.', bn: 'β = λD/d হওয়ায় d দ্বিগুণ হলে β অর্ধেক হয়।' },
      },
    ],
    relatedSimulationIds: ['sim-10', 'sim-13'],
  },
  {
    id: 'sim-12',
    number: 12,
    chapterId: 'relativity',
    title: { en: 'Relativity Space-Time Lab', bn: 'আপেক্ষিকতা স্পেস-টাইম পরীক্ষাগার' },
    subtitle: {
      en: 'Lorentz factor γ, time dilation, length contraction, and relativistic kinetic energy',
      bn: 'লরেঞ্জ গুণক γ, সময় প্রসারণ, দৈর্ঘ্য সংকোচন ও আপেক্ষিক শক্তি',
    },
    blueprintCoverage: 'full',
    objectives: [
      { en: 'See why γ = 1/√(1 − v²/c²) stays ≈ 1 at everyday speeds and surges sharply near c.', bn: 'সাধারণ বেগে γ ≈ 1 থাকলেও আলোর বেগের কাছাকাছি কীভাবে দ্রুত বাড়ে তা দেখা।' },
      { en: 'Compare Earth observer clock vs spaceship passenger clock side by side.', bn: 'পৃথিবীর পর্যবেক্ষক ও মহাকাশযানের ঘড়ির পাঠ পাশাপাশি তুলনা।' },
    ],
    assumptions: [
      { en: 'Special relativity in flat inertial spacetime (v < c strictly). Uses invariant rest mass m₀ with modern energy-momentum framing.', bn: 'জড় প্রসঙ্গ কাঠামোতে বিশেষ আপেক্ষিকতা (v < c বাধ্যতামূলক); আধুনিক ব্যাখ্যায় rest mass m₀ স্থির।' },
    ],
    recommendedAdditions: [
      { en: 'Relativistic energy-momentum invariant: E² = (pc)² + (m₀c²)², p = γm₀v (Blueprint §5).', bn: 'সুপারিশকৃত সংযোজন: E² = (pc)² + (m₀c²)² এবং p = γm₀v।' },
    ],
    realWorldExample: {
      en: 'Cosmic-ray muons created high in the atmosphere survive down to Earth’s surface because time dilation extends their lifetime from our frame.',
      bn: 'বায়ুমণ্ডলে সৃষ্ট মিউওন কণা সময় প্রসারণের কারণেই ভূপৃষ্ঠে পৌঁছাতে পারে।',
    },
    workedExample: {
      problem: { en: 'A spacecraft of rest length L₀ = 100 m flies at v = 0.6c. Find γ, contracted length L, and dilated Δt for Δt₀ = 10 s.', bn: 'L₀ = 100 m দৈর্ঘ্যের যান 0.6c বেগে চললে γ, সংকুচিত দৈর্ঘ্য L এবং Δt₀ = 10 s-এর প্রসারিত সময় কত?' },
      steps: { en: 'γ = 1/√(1 − 0.36) = 1.25. L = 100/1.25 = 80 m. Δt = 1.25 × 10 = 12.5 s.', bn: 'γ = 1.25। L = 80 m এবং Δt = 12.5 s।' },
      answer: 'γ = 1.25, L = 80 m, Δt = 12.5 s',
    },
    learningSteps: [
      { stepNumber: 1, title: { en: 'Understand the Concept', bn: 'ধারণা বুঝি' }, body: { en: 'Because the speed of light c is identical for all observers, space and time measurements must stretch and shrink.', bn: 'সকল পর্যবেক্ষকের জন্য আলোর বেগ c ধ্রুব থাকায় সময় ও দৈর্ঘ্যের পরিমাপ আপেক্ষিক হয়।' } },
      { stepNumber: 2, title: { en: 'Observe Clocks & Ship', bn: 'ঘড়ি ও যান দেখি' }, body: { en: 'Watch the moving spaceship flatten along its travel direction while the ship clock ticks slower.', bn: 'যানটির দৈর্ঘ্য গতির দিকে সংকুচিত হওয়া এবং যাত্রী ঘড়ি ধীর হওয়া দেখো।' } },
      { stepNumber: 3, title: { en: 'Push Speed Near c', bn: 'বেগ c-এর কাছে নিই' }, body: { en: 'Slide v/c from 0.1 to 0.99 and watch γ shoot upward.', bn: 'v/c বাড়িয়ে ০.৯৯-এ নিয়ে γ-এর নাটকীয় বৃদ্ধি দেখো।' } },
      { stepNumber: 4, title: { en: 'Understand Formula', bn: 'সূত্র বুঝি' }, body: { en: 'Every relativistic effect uses the same γ = 1/√(1 − v²/c²).', bn: 'সব আপেক্ষিক সমীকরণে একই γ গুণক ব্যবহৃত হয়।' } },
      { stepNumber: 5, title: { en: 'Live Calculation', bn: 'তাৎক্ষণিক হিসাব' }, body: { en: 'Check Δt, L, rest energy, and relativistic kinetic energy K.', bn: 'লাইভ Δt, L ও আপেক্ষিক শক্তি দেখো।' } },
      { stepNumber: 6, title: { en: 'Interpret Result', bn: 'ফলাফল ব্যাখ্যা' }, body: { en: 'Kinetic energy grows without bound as v → c, making faster-than-light travel impossible for mass.', bn: 'v → c হলে গতিশক্তি অসীমের দিকে যায়, তাই কোনো ভরযুক্ত বস্তু আলোর বেগ ছুঁতে পারে না।' } },
      { stepNumber: 7, title: { en: 'Test Yourself', bn: 'নিজেকে যাচাই' }, body: { en: 'Check the v = 0.8c calculation below.', bn: 'নিচের কুইজের উত্তর দাও।' } },
      { stepNumber: 8, title: { en: 'Explore Further', bn: 'আরও অন্বেষণ' }, body: { en: 'Explore Schwarzschild black holes in Simulation 17.', bn: 'সিমুলেশন ১৭-এ ব্ল্যাক হোল স্কেল দেখো।' } },
    ],
    quiz: [
      {
        id: 'q-sim12-1',
        question: { en: 'If a spacecraft travels at v = 0.8c, what is its Lorentz factor γ?', bn: 'একটি মহাকাশযান 0.8c বেগে চললে লরেঞ্জ গুণক γ কত হবে?' },
        options: [
          { en: '1.25', bn: '1.25' },
          { en: '1.67', bn: '1.67' },
          { en: '2.00', bn: '2.00' },
          { en: '0.60', bn: '0.60' },
        ],
        correctIndex: 1,
        explanation: { en: 'γ = 1 / √(1 − 0.8²) = 1 / √0.36 = 1 / 0.6 ≈ 1.67.', bn: 'γ = 1 / √(1 − 0.64) = 1 / 0.6 ≈ 1.67।' },
      },
    ],
    relatedSimulationIds: ['sim-13', 'sim-17'],
  },
  {
    id: 'sim-13',
    number: 13,
    chapterId: 'quantum',
    title: { en: 'Photon, Photoelectric & de Broglie Lab', bn: 'ফোটন, ফটোইলেকট্রিক প্রভাব ও ডি-ব্রগলি' },
    subtitle: {
      en: 'Threshold frequency, stopping potential, de Broglie matter waves, and Compton scattering',
      bn: 'সূচনা কম্পাঙ্ক, নিবৃত্তি বিভব, ডি-ব্রগলি তরঙ্গদৈর্ঘ্য ও কম্পটন সরণ',
    },
    blueprintCoverage: 'full',
    objectives: [
      { en: 'Verify that below threshold frequency f₀, even 100% intensity ejects zero electrons.', bn: 'সূচনা কম্পাঙ্কের নিচে তীব্রতা বাড়ালেও কোনো ইলেকট্রন নির্গত হয় না তা দেখা।' },
      { en: 'Explore de Broglie wave-particle duality λ = h/p and Compton shift Δλ.', bn: 'ডি-ব্রগলি তরঙ্গদৈর্ঘ্য ও কম্পটন সরণ পরীক্ষা করা।' },
    ],
    assumptions: [
      { en: 'Single-photon absorption model with uniform clean metal surface work function φ.', bn: 'একক-ফোটন শোষণ মডেল; বাস্তব পৃষ্ঠের অশুদ্ধি ও কন্টাক্ট বিভব উপেক্ষিত।' },
    ],
    recommendedAdditions: [
      { en: 'Explicit threshold frequency f₀ = φ/h and photon momentum p = h/λ (Blueprint §5).', bn: 'সুপারিশকৃত সংযোজন: f₀ = φ/h এবং ফোটন ভরবেগ p = h/λ।' },
    ],
    realWorldExample: {
      en: 'Solar photovoltaic cells and automatic door optical sensors rely on photons freeing electrons above the semiconductor energy gap.',
      bn: 'সোলার সেল ও স্বয়ংক্রিয় দরজার আলোক সেন্সর ফটোইলেকট্রিক নীতির ওপর ভিত্তি করে কাজ করে।',
    },
    workedExample: {
      problem: { en: 'UV light (λ = 300 nm) strikes Potassium (φ = 2.3 eV). Find photon energy and K_max.', bn: '300 nm তরঙ্গদৈর্ঘ্যের আলো φ = 2.3 eV ধাতুতে পড়লে ফোটন শক্তি ও K_max কত?' },
      steps: { en: 'E = hc/λ ≈ 1240 / 300 ≈ 4.13 eV. K_max = E − φ = 4.13 − 2.3 = 1.83 eV.', bn: 'E ≈ 4.13 eV। K_max = 4.13 − 2.3 = 1.83 eV।' },
      answer: 'E = 4.13 eV, K_max = 1.83 eV',
    },
    learningSteps: [
      { stepNumber: 1, title: { en: 'Understand the Concept', bn: 'ধারণা বুঝি' }, body: { en: 'Light arrives in energy packets (photons) of energy hf; intensity sets photon count, frequency sets energy per photon.', bn: 'আলো ফোটন কণা হিসেবে আসে; কম্পাঙ্ক প্রতিটি ফোটনের শক্তি এবং তীব্রতা ফোটনের সংখ্যা নির্ধারণ করে।' } },
      { stepNumber: 2, title: { en: 'Observe Emission', bn: 'নিঃসরণ দেখি' }, body: { en: 'Watch photons hit the metal cathode and eject electrons only when E > φ.', bn: 'ফোটন শক্তি কার্য-অপেক্ষক φ-এর বেশি হলেই ইলেকট্রন নির্গত হতে দেখো।' } },
      { stepNumber: 3, title: { en: 'Test Intensity vs Color', bn: 'তীব্রতা ও রঙ পরীক্ষা' }, body: { en: 'Pick red light (700 nm) and max out intensity—zero electrons escape! Switch to UV (300 nm) to trigger emission.', bn: 'লাল আলোতে তীব্রতা ১০০% করেও কোনো ইলেকট্রন বের হয় না, কিন্তু UV আলোতে বের হয়!' } },
      { stepNumber: 4, title: { en: 'Understand Formula', bn: 'সূত্র বুঝি' }, body: { en: 'K_max = hf − φ = eV_s links photon energy directly to stopping voltage.', bn: 'K_max = hf − φ = eV_s ফোটনের শক্তি ও নিবৃত্তি বিভব যুক্ত করে।' } },
      { stepNumber: 5, title: { en: 'Live Calculation', bn: 'তাৎক্ষণিক হিসাব' }, body: { en: 'Read photon energy, K_max, stopping voltage V_s, de Broglie λ, and Compton Δλ.', bn: 'ফোটন শক্তি, K_max, V_s, ডি-ব্রগলি λ ও কম্পটন Δλ দেখো।' } },
      { stepNumber: 6, title: { en: 'Interpret Result', bn: 'ফলাফল ব্যাখ্যা' }, body: { en: 'Higher electron momentum p shrinks its de Broglie wavelength λ = h/p.', bn: 'ইলেকট্রনের ভরবেগ বাড়লে ডি-ব্রগলি তরঙ্গদৈর্ঘ্য কমে।' } },
      { stepNumber: 7, title: { en: 'Test Yourself', bn: 'নিজেকে যাচাই' }, body: { en: 'Answer the threshold frequency check below.', bn: 'নিচের কুইজের উত্তর দাও।' } },
      { stepNumber: 8, title: { en: 'Explore Further', bn: 'আরও অন্বেষণ' }, body: { en: 'See quantized electron transitions inside atoms in Simulation 14.', bn: 'সিমুলেশন ১৪-এ বোর পরমাণুর শক্তিস্তর দেখো।' } },
    ],
    quiz: [
      {
        id: 'q-sim13-1',
        question: { en: 'If incident light frequency is above threshold f₀, increasing light intensity increases:', bn: 'আপতিত আলোর কম্পাঙ্ক সূচনা কম্পাঙ্কের চেয়ে বেশি হলে আলোর তীব্রতা বাড়ালে কোনটি বাড়ে?' },
        options: [
          { en: 'Maximum kinetic energy K_max of electrons', bn: 'ইলেকট্রনের সর্বোচ্চ গতিশক্তি K_max' },
          { en: 'Photocurrent (number of emitted electrons per second)', bn: 'ফটো-তড়িৎপ্রবাহ (প্রতি সেকেন্ডে নির্গত ইলেকট্রন)' },
          { en: 'Metal work function φ', bn: 'ধাতুর কার্য-অপেক্ষক φ' },
          { en: 'Compton shift Δλ', bn: 'কম্পটন সরণ Δλ' },
        ],
        correctIndex: 1,
        explanation: { en: 'Higher intensity sends more photons per second, ejecting more electrons (higher photocurrent), while K_max depends only on frequency.', bn: 'তীব্রতা বাড়ালে বেশি ফোটন পড়ে, তাই ইলেকট্রন সংখ্যা (প্রবাহ) বাড়ে; কিন্তু K_max কেবল কম্পাঙ্কের ওপর নির্ভর করে।' },
      },
    ],
    relatedSimulationIds: ['sim-11', 'sim-14'],
  },
  {
    id: 'sim-14',
    number: 14,
    chapterId: 'atomic-nuclear',
    title: { en: 'Bohr Atom & Energy Levels', bn: 'বোর পরমাণু ও শক্তিস্তর' },
    subtitle: {
      en: 'Quantized orbits, photon emission/absorption transitions, and atomic line spectra',
      bn: 'কোয়ান্টায়িত কক্ষপথ, ফোটন শোষণ/নিঃসরণ ও পারমাণবিক রেখা বর্ণালি',
    },
    blueprintCoverage: 'partial',
    objectives: [
      { en: 'Visualize quantized radii rₙ = n²a₀/Z and discrete energy levels Eₙ = −13.6 Z²/n² eV.', bn: 'বোর কক্ষপথের ব্যাসার্ধ ও বিচ্ছিন্ন শক্তিস্তরের সিঁড়ি পর্যবেক্ষণ করা।' },
      { en: 'Connect downward jumps (nᵢ → n_f) to emitted spectral line colors.', bn: 'উচ্চ স্তর থেকে নিম্ন স্তরে নামলে নির্দিষ্ট রঙের ফোটন নিঃসরণ দেখা।' },
    ],
    assumptions: [
      { en: 'Conceptual semi-classical Bohr model strictly valid for hydrogen-like 1-electron ions (H, He⁺, Li²⁺).', bn: 'শিক্ষণ-সহায়ক বোর মডেল; বহু-ইলেকট্রন পরমাণুর পূর্ণ কোয়ান্টাম সমাধান নয়।' },
    ],
    recommendedAdditions: [],
    realWorldExample: {
      en: 'Astronomers identify elements in distant stars by matching dark absorption lines in starlight to exact Bohr/atomic transition wavelengths.',
      bn: 'জ্যোতির্বিজ্ঞানীরা দূরবর্তী নক্ষত্রের আলোর বর্ণরেখা বিশ্লেষণ করে তাতে কী কী মৌল আছে তা শনাক্ত করেন।',
    },
    workedExample: {
      problem: { en: 'In Hydrogen (Z=1), an electron jumps from n=3 to n=2. Find emitted photon ΔE and wavelength.', bn: 'হাইড্রোজেনে ইলেকট্রন n=3 থেকে n=2 স্তরে নামলে নির্গত ফোটনের শক্তি ও তরঙ্গদৈর্ঘ্য কত?' },
      steps: { en: 'E₃ = −1.51 eV, E₂ = −3.40 eV ⇒ ΔE = 1.89 eV. λ = hc/ΔE ≈ 656 nm (Red Hα line).', bn: 'ΔE = 1.89 eV। λ ≈ 656 nm (বামার লাল রেখা)।' },
      answer: 'ΔE = 1.89 eV, λ = 656 nm',
    },
    learningSteps: [
      { stepNumber: 1, title: { en: 'Understand the Concept', bn: 'ধারণা বুঝি' }, body: { en: 'Electrons in an atom can only occupy specific energy steps—never in between.', bn: 'পরমাণুতে ইলেকট্রন কেবল নির্দিষ্ট শক্তিস্তরে থাকতে পারে, মাঝখানে নয়।' } },
      { stepNumber: 2, title: { en: 'Observe Orbits & Ladder', bn: 'কক্ষপথ ও সিঁড়ি দেখি' }, body: { en: 'Watch the electron transition between orbits and emit or absorb a colored photon.', bn: 'ইলেকট্রনের স্তর পরিবর্তন এবং ফোটন নির্গমন/শোষণ দেখো।' } },
      { stepNumber: 3, title: { en: 'Select nᵢ and n_f', bn: 'স্তর নির্বাচন করি' }, body: { en: 'Try n=3 → n=2 (656 nm Red) and n=4 → n=2 (486 nm Cyan) in the Balmer series.', bn: 'n=3 → 2 এবং n=4 → 2 নির্বাচন করে দৃশ্যমান বামার রেখা দেখো।' } },
      { stepNumber: 4, title: { en: 'Understand Formula', bn: 'সূত্র বুঝি' }, body: { en: 'hf = |Eᵢ − E_f| guarantees photon energy matches the exact gap between levels.', bn: 'শক্তিস্তরের ব্যবধানই নির্গত বা শোষিত ফোটনের শক্তি ঠিক করে দেয়।' } },
      { stepNumber: 5, title: { en: 'Live Calculation', bn: 'তাৎক্ষণিক হিসাব' }, body: { en: 'Read orbit radius rₙ, energies Eᵢ and E_f, ΔE, and wavelength λ.', bn: 'ব্যাসার্ধ, ΔE, কম্পাঙ্ক ও তরঙ্গদৈর্ঘ্য দেখো।' } },
      { stepNumber: 6, title: { en: 'Interpret Result', bn: 'ফলাফল ব্যাখ্যা' }, body: { en: 'Transitions ending on n=1 emit energetic UV photons (Lyman); n=2 gives visible light (Balmer).', bn: 'n=1-এ নামলে অতিবেগুনি (লাইম্যান) এবং n=2-এ নামলে দৃশ্যমান আলো (বামার) তৈরি হয়।' } },
      { stepNumber: 7, title: { en: 'Test Yourself', bn: 'নিজেকে যাচাই' }, body: { en: 'Answer the spectral series question below.', bn: 'নিচের কুইজের উত্তর দাও।' } },
      { stepNumber: 8, title: { en: 'Explore Further', bn: 'আরও অন্বেষণ' }, body: { en: 'Zoom inside the atomic nucleus in Simulation 15.', bn: 'সিমুলেশন ১৫-এ নিউক্লীয় ক্ষয় ও বন্ধন শক্তি দেখো।' } },
    ],
    quiz: [
      {
        id: 'q-sim14-1',
        question: { en: 'Which hydrogen transition produces a visible spectral line (Balmer series)?', bn: 'হাইড্রোজেনের কোন স্থানান্তরে দৃশ্যমান আলো (বামার শ্রেণি) নির্গত হয়?' },
        options: [
          { en: 'n = 2 → n = 1', bn: 'n = 2 → n = 1' },
          { en: 'n = 3 → n = 2', bn: 'n = 3 → n = 2' },
          { en: 'n = 4 → n = 3', bn: 'n = 4 → n = 3' },
          { en: 'n = 5 → n = 4', bn: 'n = 5 → n = 4' },
        ],
        correctIndex: 1,
        explanation: { en: 'Transitions ending at n = 2 belong to the visible Balmer series (656 nm red for 3 → 2).', bn: 'n = 2 স্তরে সমাপ্ত হওয়া স্থানান্তরগুলো বামার শ্রেণির দৃশ্যমান বর্ণালি তৈরি করে।' },
      },
    ],
    relatedSimulationIds: ['sim-13', 'sim-15'],
  },
  {
    id: 'sim-15',
    number: 15,
    chapterId: 'atomic-nuclear',
    title: { en: 'Radioactive Decay & Nuclear Energy', bn: 'তেজস্ক্রিয় ক্ষয়, অর্ধায়ু ও নিউক্লীয় শক্তি' },
    subtitle: {
      en: 'Stochastic isotope decay grid, half-life curve, activity A = λN, and mass defect binding energy',
      bn: 'সম্ভাবনামূলক নিউক্লীয় ক্ষয়, অর্ধায়ু কার্ভ, সক্রিয়তা ও ভর ত্রুটি থেকে বন্ধন শক্তি',
    },
    blueprintCoverage: 'full',
    objectives: [
      { en: 'Understand radioactive decay as a random probabilistic process whose ensemble average follows N = N₀e^(−λt).', bn: 'ক্ষয় একটি সম্ভাবনামূলক প্রক্রিয়া হলেও গড় আচরণ N = N₀e^(−λt) অনুসরণ করে তা বোঝা।' },
      { en: 'Compute mass defect Δm and binding energy BE = Δmc² in MeV per nucleon.', bn: 'ভর ত্রুটি Δm ও নিউক্লিয়ন প্রতি বন্ধন শক্তি MeV-এ হিসাব করা।' },
    ],
    assumptions: [
      { en: 'Statistical exponential law describes ensemble averages; individual nucleus decay times cannot be predicted.', bn: 'ক্ষয় সমীকরণ গড় পরিসংখ্যানগত আচরণ দেয়; নির্দিষ্ট একটি নিউক্লিয়াসের ক্ষয় সময় পূর্বাভাস দেয় না।' },
    ],
    recommendedAdditions: [
      { en: 'Activity A = λN and reaction Q-value = (m_initial − m_final)c² (Blueprint §5).', bn: 'সুপারিশকৃত সংযোজন: সক্রিয়তা A = λN ও নিউক্লীয় বিক্রিয়ার Q-value।' },
    ],
    realWorldExample: {
      en: 'Carbon-14 dating (half-life 5,730 years) measures remaining radioactive nuclei in ancient bones and fossils.',
      bn: 'কার্বন-১৪ ডেটিং পদ্ধতিতে তেজস্ক্রিয় ক্ষয়ের মাধ্যমে প্রাচীন জীবাশ্মের বয়স নির্ণয় করা হয়।',
    },
    workedExample: {
      problem: { en: 'A sample has N₀ = 200 nuclei and T₁/₂ = 10 s. How many remain after t = 20 s?', bn: 'N₀ = 200 ও অর্ধায়ু T₁/₂ = 10 s হলে 20 s পর কতটি নিউক্লিয়াস অবশিষ্ট থাকবে?' },
      steps: { en: '20 s = 2 half-lives. N = 200 × (1/2)² = 50 nuclei.', bn: '20 s মানে ২ অর্ধায়ু। N = 200 × (1/2)² = 50টি।' },
      answer: 'N = 50 nuclei',
    },
    learningSteps: [
      { stepNumber: 1, title: { en: 'Understand the Concept', bn: 'ধারণা বুঝি' }, body: { en: 'Every unstable nucleus has a constant probability per second λ of decaying, regardless of age.', bn: 'প্রতিটি অস্থিতিশীল নিউক্লিয়াসের প্রতি সেকেন্ডে ক্ষয় হওয়ার সম্ভাবনা λ ধ্রুব থাকে।' } },
      { stepNumber: 2, title: { en: 'Observe Isotope Grid', bn: 'নিউক্লিয়াস গ্রিড দেখি' }, body: { en: 'Press Play to watch individual nuclei decay randomly while the live count tracks the exponential curve.', bn: 'প্লে চেপে নিউক্লিয়াসগুলোর র‍্যান্ডম ক্ষয় ও গড় সূচকীয় রেখার মিল দেখো।' } },
      { stepNumber: 3, title: { en: 'Adjust Half-Life & Z, A', bn: 'অর্ধায়ু ও আইসোটোপ বদলাই' }, body: { en: 'Shorten T₁/₂ to accelerate decay, or inspect Helium-4 vs Iron-56 binding energy.', bn: 'অর্ধায়ু কমিয়ে-বাড়িয়ে ক্ষয়ের হার ও বিভিন্ন মৌলের বন্ধন শক্তি দেখো।' } },
      { stepNumber: 4, title: { en: 'Understand Formula', bn: 'সূত্র বুঝি' }, body: { en: 'T₁/₂ = ln(2)/λ and Δm = [Zmₚ + (A−Z)mₙ] − M connect decay time and nuclear stability.', bn: 'T₁/₂ = ln(2)/λ এবং Δm ভর ত্রুটি থেকে নিউক্লিয়ার স্থায়িত্ব নির্ণীত হয়।' } },
      { stepNumber: 5, title: { en: 'Live Calculation', bn: 'তাৎক্ষণিক হিসাব' }, body: { en: 'Monitor live remaining N, activity A, λ, mass defect Δm, and BE/nucleon.', bn: 'অবশিষ্ট N, সক্রিয়তা A, ভর ত্রুটি ও বন্ধন শক্তি দেখো।' } },
      { stepNumber: 6, title: { en: 'Interpret Result', bn: 'ফলাফল ব্যাখ্যা' }, body: { en: 'Higher binding energy per nucleon means a more tightly bound, stable nucleus.', bn: 'নিউক্লিয়ন প্রতি বন্ধন শক্তি যত বেশি, নিউক্লিয়াস তত বেশি স্থিতিশীল।' } },
      { stepNumber: 7, title: { en: 'Test Yourself', bn: 'নিজেকে যাচাই' }, body: { en: 'Solve the 3-half-life question below.', bn: 'নিচের কুইজের উত্তর দাও।' } },
      { stepNumber: 8, title: { en: 'Explore Further', bn: 'আরও অন্বেষণ' }, body: { en: 'Explore solid-state electronics in Simulation 16.', bn: 'সিমুলেশন ১৬-এ ডায়োড ও ট্রানজিস্টর দেখো।' } },
    ],
    quiz: [
      {
        id: 'q-sim15-1',
        question: { en: 'After 3 half-lives, what fraction of the original radioactive nuclei remains undecayed?', bn: '৩টি অর্ধায়ু পার হওয়ার পর মূল নিউক্লিয়াসের কত অংশ অবশিষ্ট থাকে?' },
        options: [
          { en: '1/3', bn: '১/৩ অংশ' },
          { en: '1/6', bn: '১/৬ অংশ' },
          { en: '1/8', bn: '১/৮ অংশ' },
          { en: '0', bn: 'শূন্য' },
        ],
        correctIndex: 2,
        explanation: { en: 'After n half-lives, remaining fraction = (1/2)ⁿ = (1/2)³ = 1/8 (12.5%).', bn: 'n অর্ধায়ু পর (1/2)³ = ১/৮ অংশ অবশিষ্ট থাকে।' },
      },
    ],
    relatedSimulationIds: ['sim-14', 'sim-12'],
  },
  {
    id: 'sim-16',
    number: 16,
    chapterId: 'semiconductor',
    title: { en: 'Diode, Transistor & Amplifier Lab', bn: 'ডায়োড, ট্রানজিস্টর ও অ্যাম্প্লিফায়ার' },
    subtitle: {
      en: 'Nonlinear Shockley diode I-V curve, BJT α/β gains, operating regions, and signal clipping',
      bn: 'ডায়োডের I-V বৈশিষ্ট্য, ট্রানজিস্টরের α/β গেইন, অপারেটিং অঞ্চল ও অ্যাম্প্লিফায়ার ক্লিপিং',
    },
    blueprintCoverage: 'partial',
    objectives: [
      { en: 'Contrast diode forward conduction against reverse leakage current.', bn: 'ডায়োডের সম্মুখ ও বিমুখী ঝোঁকের তড়িৎ প্রবাহ তুলনা।' },
      { en: 'Identify Cutoff, Active, and Saturation regions in a Common-Emitter BJT amplifier.', bn: 'ট্রানজিস্টরের Cutoff, Active ও Saturation অঞ্চল ও ক্লিপিং শনাক্ত করা।' },
    ],
    assumptions: [
      { en: 'Low-frequency small-signal BJT model; high-frequency capacitance & thermal runaway excluded.', bn: 'নিম্ন-কম্পাঙ্কের সরলীকৃত মডেল; তাপীয় ও উচ্চ-কম্পাঙ্ক বিকৃতি উন্নত সংস্করণে প্রযোজ্য।' },
    ],
    recommendedAdditions: [
      { en: 'Shockley diode nonlinearity I = I_s(e^(qV/nkT) − 1) (Blueprint §5).', bn: 'সুপারিশকৃত সংযোজন: ডায়োডের বাস্তব অরৈখিক Shockley সমীকরণ।' },
    ],
    realWorldExample: {
      en: 'Audio amplifiers boost tiny millivolt microphone signals into volts to drive loudspeakers—clipping distorts the sound if volume is pushed past VCC.',
      bn: 'অডিও অ্যাম্প্লিফায়ার মাইক্রোফোনের ক্ষুদ্র সিগনালকে বিবর্ধিত করে; ভোল্টেজ সীমা ছাড়ালে ক্লিপিং হয়ে শব্দ বিকৃত হয়।',
    },
    workedExample: {
      problem: { en: 'A BJT has β = 100, I_B = 30 μA, V_CC = 12 V, and R_L = 2 kΩ. Find I_C, α, and V_CE.', bn: 'β = 100, I_B = 30 μA, V_CC = 12 V, R_L = 2 kΩ হলে I_C, α ও V_CE কত?' },
      steps: { en: 'I_C = β·I_B = 100 × 0.03 mA = 3.0 mA. α = β/(1+β) = 100/101 ≈ 0.99. V_CE = 12 − 3mA×2kΩ = 6.0 V.', bn: 'I_C = 3.0 mA, α ≈ 0.99 এবং V_CE = 6.0 V।' },
      answer: 'I_C = 3.0 mA, α ≈ 0.99, V_CE = 6.0 V',
    },
    learningSteps: [
      { stepNumber: 1, title: { en: 'Understand the Concept', bn: 'ধারণা বুঝি' }, body: { en: 'A diode acts as a one-way current valve; a transistor lets a tiny base current control a large collector current.', bn: 'ডায়োড একমুখী প্রবাহ দেয় এবং ট্রানজিস্টরে ক্ষুদ্র বেস প্রবাহ বৃহৎ কালেক্টর প্রবাহ নিয়ন্ত্রণ করে।' } },
      { stepNumber: 2, title: { en: 'Observe Waveforms', bn: 'ওয়েভফর্ম দেখি' }, body: { en: 'Watch the inverted amplified output sine wave alongside the input signal.', bn: 'ইনপুট সিগনালের বিপরীত ও বিবর্ধিত আউটপুট তরঙ্গ দেখো।' } },
      { stepNumber: 3, title: { en: 'Induce Clipping', bn: 'ক্লিপিং পরীক্ষা করি' }, body: { en: 'Push input amplitude or base current high to see the waveform flatten at VCC or 0.2 V saturation!', bn: 'বেস কারেন্ট বা ইনপুট বাড়িয়ে আউটপুট তরঙ্গে clipping হতে দেখো।' } },
      { stepNumber: 4, title: { en: 'Understand Formula', bn: 'সূত্র বুঝি' }, body: { en: 'I_E = I_B + I_C expresses charge conservation; β = α/(1−α).', bn: 'I_E = I_B + I_C আধান সংরক্ষণ এবং β = α/(1−α) গেইন সম্পর্ক দেখায়।' } },
      { stepNumber: 5, title: { en: 'Live Calculation', bn: 'তাৎক্ষণিক হিসাব' }, body: { en: 'Inspect live I_B, I_C, I_E, V_CE, dynamic resistance r_d, and operating region.', bn: 'লাইভ I_B, I_C, V_CE, গেইন ও অঞ্চল দেখো।' } },
      { stepNumber: 6, title: { en: 'Interpret Result', bn: 'ফলাফল ব্যাখ্যা' }, body: { en: 'Linear amplification occurs only when Q-point sits cleanly in the Active region.', bn: 'কেবল Active region-এ থাকলে সিগনাল বিকৃতিহীনভাবে বিবর্ধিত হয়।' } },
      { stepNumber: 7, title: { en: 'Test Yourself', bn: 'নিজেকে যাচাই' }, body: { en: 'Convert α to β in the check below.', bn: 'নিচের কুইজে অংশগ্রহণ করো।' } },
      { stepNumber: 8, title: { en: 'Explore Further', bn: 'আরও অন্বেষণ' }, body: { en: 'Finish the syllabus journey with Astrophysics in Simulation 17.', bn: 'সিমুলেশন ১৭-এ ব্ল্যাক হোল স্কেল অন্বেষণ করো।' } },
    ],
    quiz: [
      {
        id: 'q-sim16-1',
        question: { en: 'If a transistor has α = 0.98, what is its common-emitter current gain β?', bn: 'কোনো ট্রানজিস্টরের α = 0.98 হলে β কত হবে?' },
        options: [
          { en: '24', bn: '24' },
          { en: '49', bn: '49' },
          { en: '98', bn: '98' },
          { en: '100', bn: '100' },
        ],
        correctIndex: 1,
        explanation: { en: 'β = α / (1 − α) = 0.98 / 0.02 = 49.', bn: 'β = 0.98 / (1 − 0.98) = 49।' },
      },
    ],
    relatedSimulationIds: ['sim-04', 'sim-09'],
  },
  {
    id: 'sim-17',
    number: 17,
    chapterId: 'astrophysics',
    title: { en: 'Schwarzschild Radius & Black Hole Scale', bn: 'মহাকর্ষীয় ব্যাসার্ধ ও ব্ল্যাক হোল স্কেল' },
    subtitle: {
      en: 'Linear mass-to-horizon scaling Rₛ = 2GM/c² and event horizon threshold comparison',
      bn: 'ভরের সাথে সোয়ার্জশিল্ড ব্যাসার্ধের সম্পর্ক ও ইভেন্ট হরাইজন সীমা',
    },
    blueprintCoverage: 'conceptual',
    objectives: [
      { en: 'Understand how compressing any mass M inside R ≤ Rₛ creates an event horizon.', bn: 'যেকোনো ভর M-কে Rₛ ব্যাসার্ধের ভেতরে সংকুচিত করলে কীভাবে ইভেন্ট হরাইজন তৈরি হয় তা বোঝা।' },
      { en: 'Compare Rₛ for Earth (~9 mm), Sun (~2.95 km), and massive stars.', bn: 'পৃথিবী ও সূর্যের সোয়ার্জশিল্ড ব্যাসার্ধের তুলনা।' },
    ],
    assumptions: [
      { en: 'Conceptual model for a static, non-rotating, uncharged spherical mass (Schwarzschild metric); not a full general relativity solver.', bn: 'আবর্তনহীন ও চার্জহীন গোলীয় ভরের ধারণাগত মডেল; পূর্ণ সাধারণ আপেক্ষিকতা সলভার নয়।' },
    ],
    recommendedAdditions: [],
    realWorldExample: {
      en: 'If the Sun were compressed to a sphere under 3 km in radius (roughly the size of a small city), it would become a black hole.',
      bn: 'সূর্যকে সংকুচিত করে প্রায় ৩ কিমি ব্যাসার্ধের গোলকে আনলে সেটি একটি ব্ল্যাক হোলে পরিণত হবে।',
    },
    workedExample: {
      problem: { en: 'Calculate the Schwarzschild radius of 1 Solar Mass (M☉ = 1.989×10³⁰ kg).', bn: '১ সূর্য-ভরের (1.989×10³⁰ kg) সোয়ার্জশিল্ড ব্যাসার্ধ কত?' },
      steps: { en: 'Rₛ = 2GM/c² = (2 × 6.674×10⁻¹¹ × 1.989×10³⁰) / (3×10⁸)² ≈ 2.95 km.', bn: 'Rₛ = 2GM/c² ≈ 2.95 km।' },
      answer: 'Rₛ ≈ 2.95 km',
    },
    learningSteps: [
      { stepNumber: 1, title: { en: 'Understand the Concept', bn: 'ধারণা বুঝি' }, body: { en: 'The Schwarzschild radius Rₛ marks where escape velocity reaches the speed of light c.', bn: 'সোয়ার্জশিল্ড ব্যাসার্ধ Rₛ হলো সেই সীমা যেখানে মুক্তিবেগ আলোর বেগের সমান হয়।' } },
      { stepNumber: 2, title: { en: 'Observe Scale Ring', bn: 'ব্যাসার্ধ তুলনা দেখি' }, body: { en: 'Watch the dashed event horizon circle compared against the object radius R.', bn: 'বস্তুর ব্যাসার্ধ R-এর সাথে ড্যাশ করা ইভেন্ট হরাইজন Rₛ-এর তুলনা দেখো।' } },
      { stepNumber: 3, title: { en: 'Compress the Object', bn: 'বস্তু সংকুচিত করি' }, body: { en: 'Shrink object radius R below Rₛ to trigger the black-hole event horizon state!', bn: 'বস্তুর ব্যাসার্ধ R কমিয়ে Rₛ-এর নিচে এনে ব্ল্যাক হোল গঠন দেখো।' } },
      { stepNumber: 4, title: { en: 'Understand Formula', bn: 'সূত্র বুঝি' }, body: { en: 'Rₛ = 2GM/c² grows linearly with mass M.', bn: 'Rₛ ভরের সরাসরি সমানুপাতিক।' } },
      { stepNumber: 5, title: { en: 'Live Calculation', bn: 'তাৎক্ষণিক হিসাব' }, body: { en: 'View mass in kg and M☉, Rₛ in km, ratio R/Rₛ, and surface escape speed.', bn: 'ভর, Rₛ, অনুপাত R/Rₛ এবং মুক্তিবেগ দেখো।' } },
      { stepNumber: 6, title: { en: 'Interpret Result', bn: 'ফলাফল ব্যাখ্যা' }, body: { en: 'Doubling mass doubles Rₛ, meaning supermassive black holes actually have surprisingly low average density.', bn: 'ভর দ্বিগুণ হলে Rₛ দ্বিগুণ হয়।' } },
      { stepNumber: 7, title: { en: 'Test Yourself', bn: 'নিজেকে যাচাই' }, body: { en: 'Answer the scaling question below.', bn: 'নিচের কুইজের উত্তর দাও।' } },
      { stepNumber: 8, title: { en: 'Explore Further', bn: 'আরও অন্বেষণ' }, body: { en: 'Revisit Special Relativity (Simulation 12) for relativistic kinematics.', bn: 'সিমুলেশন ১২-এ বিশেষ আপেক্ষিকতা দেখো।' } },
    ],
    quiz: [
      {
        id: 'q-sim17-1',
        question: { en: 'If a black hole doubles in mass, what happens to its Schwarzschild radius Rₛ?', bn: 'একটি ব্ল্যাক হোলের ভর দ্বিগুণ হলে তার সোয়ার্জশিল্ড ব্যাসার্ধ Rₛ কী হবে?' },
        options: [
          { en: 'Halves', bn: 'অর্ধেক হবে' },
          { en: 'Doubles', bn: 'দ্বিগুণ হবে' },
          { en: 'Quadruples', bn: 'চারগুণ হবে' },
          { en: 'Stays constant', bn: 'অপরিবর্তিত থাকবে' },
        ],
        correctIndex: 1,
        explanation: { en: 'Rₛ = 2GM/c² is directly proportional to mass M (Rₛ ∝ M).', bn: 'Rₛ = 2GM/c² সরাসরি ভর M-এর সমানুপাতিক।' },
      },
    ],
    relatedSimulationIds: ['sim-12', 'sim-15'],
  },
];

export function getSimulationById(id: string): SimulationMeta {
  return SIMULATIONS.find((s) => s.id === id) ?? SIMULATIONS[0];
}
