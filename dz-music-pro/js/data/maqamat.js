const MAQAMAT_DATA = [
  {
    id: 'rast',
    name: { fr: 'Maqâm Rast', en: 'Maqâm Rast', ar: 'مقام الرست' },
    desc: { fr: 'Père des maqâmât. Atmosphère noble et lumineuse avec Mi½♭ et Si½♭.', en: 'Father of maqâmât. Noble and bright with E½♭ and B½♭.', ar: 'أصل المقامات، يتميز بالوقار والوضوح مع مي وسي نصف بيمول.' },
    notes: [
      { label: 'Do', note: 'C4', qf: false },
      { label: 'Ré', note: 'D4', qf: false },
      { label: 'Mi½♭', note: 'E4', qf: true },
      { label: 'Fa', note: 'F4', qf: false },
      { label: 'Sol', note: 'G4', qf: false },
      { label: 'La', note: 'A4', qf: false },
      { label: 'Si½♭', note: 'B4', qf: true },
      { label: 'Do', note: 'C5', qf: false }
    ]
  },
  {
    id: 'bayati',
    name: { fr: 'Maqâm Bayâti', en: 'Maqâm Bayâti', ar: 'مقام البياتي' },
    desc: { fr: 'Chaleureux et émouvant, très utilisé dans le Chaâbi, le Raï et le folklore.', en: 'Warm and soulful, central to Chaâbi, Raï and folk.', ar: 'دافئ وشجي، واسع الانتشار في الشعبي والراي.' },
    notes: [
      { label: 'Ré', note: 'D4', qf: false },
      { label: 'Mi½♭', note: 'E4', qf: true },
      { label: 'Fa', note: 'F4', qf: false },
      { label: 'Sol', note: 'G4', qf: false },
      { label: 'La', note: 'A4', qf: false },
      { label: 'Si♭', note: 'A#4', qf: false },
      { label: 'Do', note: 'C5', qf: false },
      { label: 'Ré', note: 'D5', qf: false }
    ]
  },
  {
    id: 'hijaz',
    name: { fr: 'Maqâm Hijâz', en: 'Maqâm Hijâz', ar: 'مقام الحجاز' },
    desc: { fr: 'Seconde augmentée dramatique et orientale (Mi♭ → Fa#).', en: 'Dramatic augmented second (E♭ → F#).', ar: 'يتميز بالبعد الزائد بين المي بيمول والفا دييز.' },
    notes: [
      { label: 'Ré', note: 'D4', qf: false },
      { label: 'Mi♭', note: 'D#4', qf: false },
      { label: 'Fa#', note: 'F#4', qf: false },
      { label: 'Sol', note: 'G4', qf: false },
      { label: 'La', note: 'A4', qf: false },
      { label: 'Si♭', note: 'A#4', qf: false },
      { label: 'Do', note: 'C5', qf: false },
      { label: 'Ré', note: 'D5', qf: false }
    ]
  },
  {
    id: 'nahawand',
    name: { fr: 'Maqâm Nahâwand', en: 'Maqâm Nahâwand', ar: 'مقام النهاوند' },
    desc: { fr: 'Équivalent du mode mineur occidental, romantique et fluide.', en: 'Close to Western minor, romantic and flowing.', ar: 'قريب من السلم الصغير الغربي، رومانسي وسلس.' },
    notes: [
      { label: 'Do', note: 'C4', qf: false },
      { label: 'Ré', note: 'D4', qf: false },
      { label: 'Mi♭', note: 'D#4', qf: false },
      { label: 'Fa', note: 'F4', qf: false },
      { label: 'Sol', note: 'G4', qf: false },
      { label: 'La♭', note: 'G#4', qf: false },
      { label: 'Si', note: 'B4', qf: false },
      { label: 'Do', note: 'C5', qf: false }
    ]
  }
];

const NOUBAS_12 = [
  'Nouba Al-Dîl', 'Nouba Al-Mjannba', 'Nouba Al-Hsîn', 'Nouba Al-Raml El-Maya',
  'Nouba Al-Ramal', 'Nouba Al-Ghrîb', 'Nouba Al-Zîdân', 'Nouba Al-Râsd',
  'Nouba Al-Mazmûm', 'Nouba Al-Sîka', 'Nouba Al-Râsd El-Dîl', 'Nouba Al-Maya'
];
