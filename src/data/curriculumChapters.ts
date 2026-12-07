import type { ChapterInfo } from '../types/physics';

export const CHAPTERS: ChapterInfo[] = [
  {
    id: 'thermodynamics',
    order: 1,
    pdfSection: '3.1',
    title: { en: 'Thermodynamics', bn: 'তাপগতিবিদ্যা' },
    description: {
      en: 'Temperature scales, thermal processes, First Law of Thermodynamics, ideal gas behavior, and Carnot heat engine efficiency.',
      bn: 'তাপমাত্রা স্কেল, তাপগতীয় প্রক্রিয়া, তাপগতিবিদ্যার প্রথম সূত্র, আদর্শ গ্যাস এবং কার্নো তাপ ইঞ্জিনের দক্ষতা।',
    },
    concepts: [
      { en: 'Temperature Scales (C/F/K)', bn: 'তাপমাত্রা স্কেল' },
      { en: 'Isothermal & Adiabatic Work', bn: 'সমতাপীয় ও রুদ্ধতাপীয় কাজ' },
      { en: 'Carnot Cycle Efficiency', bn: 'কার্নো চক্রের দক্ষতা' },
    ],
    simulationIds: ['sim-01'],
  },
  {
    id: 'electrostatics',
    order: 2,
    pdfSection: '3.2',
    title: { en: 'Electrostatics', bn: 'স্থির তড়িৎ' },
    description: {
      en: "Coulomb's law, electric field superposition, equipotential surfaces, parallel-plate capacitance, and series-parallel capacitor networks.",
      bn: 'কুলম্বের সূত্র, তড়িৎ ক্ষেত্রের উপরিপাতন, সমবিভব তল, সমান্তরাল পাত ধারক ও ধারকের সমবায়।',
    },
    concepts: [
      { en: 'Electric Field & Potential', bn: 'তড়িৎ ক্ষেত্র ও বিভব' },
      { en: 'Parallel Plate Capacitor', bn: 'সমান্তরাল পাত ধারক' },
      { en: 'Series & Parallel Networks', bn: 'শ্রেণি ও সমান্তরাল সমবায়' },
    ],
    simulationIds: ['sim-02', 'sim-03'],
  },
  {
    id: 'current-electricity',
    order: 3,
    pdfSection: '3.3',
    title: { en: 'Current Electricity', bn: 'চল তড়িৎ' },
    description: {
      en: "Ohm's law, Kirchhoff's circuit laws, internal resistance, electrical power, Meter Bridge, Potentiometer, and measurement uncertainty.",
      bn: 'ওহমের সূত্র, কির্শহফের সূত্র, কোষের অভ্যন্তরীণ রোধ, ক্ষমতা, মিটার ব্রিজ, পোটেনশিওমিটার এবং পরিমাপের অনিশ্চয়তা।',
    },
    concepts: [
      { en: 'DC Networks & Kirchhoff Laws', bn: 'DC সার্কিট ও কির্শহফ' },
      { en: 'Wheatstone & Meter Bridge', bn: 'হুইটস্টোন ও মিটার ব্রিজ' },
      { en: 'Potentiometer & Null Method', bn: 'পোটেনশিওমিটার ও শূন্য বিচ্যুতি' },
    ],
    simulationIds: ['sim-04', 'sim-05'],
  },
  {
    id: 'magnetism',
    order: 4,
    pdfSection: '3.4',
    title: { en: 'Magnetism & Lorentz Force', bn: 'চুম্বকত্ব ও চৌম্বক ক্রিয়া' },
    description: {
      en: 'Magnetic fields from currents, Lorentz force on moving charges, Hall voltage, magnetic flux, permeability, and dipole torque.',
      bn: 'তড়িৎধারার চৌম্বক ক্ষেত্র, লরেঞ্জ বল, হল প্রভাব, চৌম্বক ফ্লাক্স, ভেদ্যতা এবং দ্বিধ্রুবের টর্ক।',
    },
    concepts: [
      { en: 'Biot-Savart & Solenoid Field', bn: 'বায়োট-স্যাভার্ট ও সলিনয়েড' },
      { en: 'Lorentz Force & Hall Effect', bn: 'লরেঞ্জ বল ও হল ভোল্টেজ' },
      { en: 'Magnetic Flux & Dipole Torque', bn: 'চৌম্বক ফ্লাক্স ও টর্ক' },
    ],
    simulationIds: ['sim-06', 'sim-07'],
  },
  {
    id: 'induction-ac',
    order: 5,
    pdfSection: '3.5',
    title: { en: 'EM Induction & AC Circuits', bn: 'তড়িৎচৌম্বক আবেশ ও AC' },
    description: {
      en: "Faraday-Lenz law, AC generators, transformers, RMS vs peak vs rectified average values, inductive reactance, RLC resonance, and power factor.",
      bn: 'ফ্যারাডে-লেন্জের সূত্র, জেনারেটর, ট্রান্সফরমার, RMS বনাম গড় মান, রিঅ্যাক্ট্যান্স, RLC রেজোন্যান্স ও পাওয়ার ফ্যাক্টর।',
    },
    concepts: [
      { en: 'Faraday-Lenz & Transformers', bn: 'ফ্যারাডে-লেন্জ ও ট্রান্সফরমার' },
      { en: 'RMS vs Peak & Phasors', bn: 'RMS ও ফেজর ডায়াগ্রাম' },
      { en: 'Impedance & AC Power', bn: 'ইম্পিড্যান্স ও AC ক্ষমতা' },
    ],
    simulationIds: ['sim-08', 'sim-09'],
  },
  {
    id: 'geometric-optics',
    order: 6,
    pdfSection: '3.6',
    title: { en: 'Geometrical Optics', bn: 'জ্যামিতিক আলোকবিজ্ঞান' },
    description: {
      en: "Snell's law, total internal reflection, thin lens & mirror equations, magnification, lens power, and prism minimum deviation.",
      bn: 'স্নেলের সূত্র, পূর্ণ অভ্যন্তরীণ প্রতিফলন, লেন্স ও দর্পণ সমীকরণ, বিবর্ধন, ক্ষমতা এবং প্রিজমের বিচ্যুতি।',
    },
    concepts: [
      { en: 'Refraction & Critical Angle', bn: 'প্রতিসরণ ও সংকট কোণ' },
      { en: 'Thin Lens & Mirror Bench', bn: 'পাতলা লেন্স ও দর্পণ বেঞ্চ' },
      { en: 'Prism Deviation', bn: 'প্রিজমের ন্যূনতম বিচ্যুতি' },
    ],
    simulationIds: ['sim-10'],
  },
  {
    id: 'wave-optics',
    order: 7,
    pdfSection: '3.7',
    title: { en: 'Wave & Physical Optics', bn: 'তরঙ্গ ও তরঙ্গ আলোকবিজ্ঞান' },
    description: {
      en: "Progressive wave equation, superposition, Young's double-slit interference fringe width, and single-slit diffraction patterns.",
      bn: 'চলমান তরঙ্গ সমীকরণ, উপরিপাতন, ইয়ং-এর দ্বি-চির ব্যতিচার এবং একক চির অপবর্তন।',
    },
    concepts: [
      { en: 'Travelling Wave & Superposition', bn: 'চলমান তরঙ্গ ও উপরিপাতন' },
      { en: "Young's Double-Slit Fringes", bn: 'ইয়ং-এর দ্বি-চির ডোরা' },
      { en: 'Single-Slit Diffraction', bn: 'একক চির অপবর্তন' },
    ],
    simulationIds: ['sim-11'],
  },
  {
    id: 'relativity',
    order: 8,
    pdfSection: '3.8',
    title: { en: 'Special Relativity', bn: 'আপেক্ষিকতা' },
    description: {
      en: 'Lorentz factor γ, time dilation, length contraction, relativistic kinetic energy, and the universal speed limit c.',
      bn: 'লরেঞ্জ গুণক γ, সময় প্রসারণ, দৈর্ঘ্য সংকোচন, আপেক্ষিক শক্তি এবং আলোর বেগের সীমা।',
    },
    concepts: [
      { en: 'Lorentz Factor & Time Dilation', bn: 'লরেঞ্জ গুণক ও সময় প্রসারণ' },
      { en: 'Length Contraction', bn: 'দৈর্ঘ্য সংকোচন' },
      { en: 'Mass-Energy Equivalence', bn: 'ভর-শক্তি সমতা' },
    ],
    simulationIds: ['sim-12'],
  },
  {
    id: 'quantum',
    order: 9,
    pdfSection: '3.8',
    title: { en: 'Quantum Physics', bn: 'কোয়ান্টাম পদার্থবিজ্ঞান' },
    description: {
      en: 'Photon energy, photoelectric threshold & stopping potential, de Broglie matter waves, and Compton wavelength shift.',
      bn: 'ফোটনের শক্তি, ফটোইলেকট্রিক প্রভাব, নিবৃত্তি বিভব, ডি-ব্রগলি তরঙ্গ এবং কম্পটন সরণ।',
    },
    concepts: [
      { en: 'Photoelectric Threshold', bn: 'সূচনা কম্পাঙ্ক ও ফটোতড়িৎ' },
      { en: 'de Broglie Matter Waves', bn: 'ডি-ব্রগলি বস্তুতরঙ্গ' },
      { en: 'Compton Scattering', bn: 'কম্পটন বিক্ষেপণ' },
    ],
    simulationIds: ['sim-13'],
  },
  {
    id: 'atomic-nuclear',
    order: 10,
    pdfSection: '3.9',
    title: { en: 'Atomic & Nuclear Physics', bn: 'পরমাণু ও নিউক্লীয়' },
    description: {
      en: 'Bohr quantized orbits and spectral lines, radioactive decay law, half-life, mass defect, and nuclear binding energy.',
      bn: 'বোর পরমাণুর শক্তিস্তর ও বর্ণালি, তেজস্ক্রিয় ক্ষয়, অর্ধায়ু, ভর ত্রুটি এবং নিউক্লীয় বন্ধন শক্তি।',
    },
    concepts: [
      { en: 'Bohr Energy Levels & Spectra', bn: 'বোর শক্তিস্তর ও বর্ণালি' },
      { en: 'Radioactive Decay & Half-Life', bn: 'তেজস্ক্রিয় ক্ষয় ও অর্ধায়ু' },
      { en: 'Mass Defect & Binding Energy', bn: 'ভর ত্রুটি ও বন্ধন শক্তি' },
    ],
    simulationIds: ['sim-14', 'sim-15'],
  },
  {
    id: 'semiconductor',
    order: 11,
    pdfSection: '3.10',
    title: { en: 'Semiconductors & Electronics', bn: 'সেমিকন্ডাক্টর ও ইলেকট্রনিক্স' },
    description: {
      en: 'P-N junction diode I-V nonlinearity, dynamic resistance, BJT current gains α and β, and common-emitter amplification with clipping.',
      bn: 'ডায়োডের I-V বৈশিষ্ট্য, ডায়নামিক রোধ, ট্রানজিস্টর গেইন α ও β এবং অ্যাম্প্লিফায়ার ক্লিপিং।',
    },
    concepts: [
      { en: 'Diode Forward & Reverse Bias', bn: 'ডায়োডের সম্মুখ ও বিমুখী ঝোঁক' },
      { en: 'BJT Current Gain α & β', bn: 'ট্রানজিস্টরের α ও β গেইন' },
      { en: 'Common-Emitter Amplifier', bn: 'কমন-এমিটার অ্যাম্প্লিফায়ার' },
    ],
    simulationIds: ['sim-16'],
  },
  {
    id: 'astrophysics',
    order: 12,
    pdfSection: '3.11',
    title: { en: 'Astrophysics & Black Holes', bn: 'জ্যোতির্বিজ্ঞান' },
    description: {
      en: 'Schwarzschild radius scaling with mass, event horizon threshold, and compactness comparison across cosmic objects.',
      bn: 'ভরের সঙ্গে সোয়ার্জশিল্ড ব্যাসার্ধের সম্পর্ক, ইভেন্ট হরাইজন এবং মহাজাগতিক বস্তুর স্কেল তুলনা।',
    },
    concepts: [
      { en: 'Schwarzschild Radius Rs', bn: 'সোয়ার্জশিল্ড ব্যাসার্ধ' },
      { en: 'Event Horizon Threshold', bn: 'ইভেন্ট হরাইজন সীমা' },
    ],
    simulationIds: ['sim-17'],
  },
];
