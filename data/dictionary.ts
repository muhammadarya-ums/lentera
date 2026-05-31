export type LanguageLevel = 'Semua' | 'Ragam Halus' | 'Ragam Madya' | 'Ragam Kasar'

export type WordLevel = 'Halus' | 'Madya' | 'Kasar'

export interface DictionaryWord {
  id: string
  word: string
  level: WordLevel
  definition: string
  exampleSentence: string
  exampleTranslation: string
  audioUrl: string
  relatedWords: string[]
  pronunciation: string
}

export const dictionaryData: DictionaryWord[] = [
  {
    id: '1',
    word: 'dhahar',
    level: 'Halus',
    definition: 'Makan; mengambil makanan untuk ditelan',
    exampleSentence: 'Kaula lahe dhahar sareng panjengan.',
    exampleTranslation: '(Saya akan makan bersama Anda.)',
    audioUrl: '/audio/dhahar.mp3',
    relatedWords: ['mangan', 'ngakan'],
    pronunciation: 'dha-har'
  },
  {
    id: '2',
    word: 'mangan',
    level: 'Madya',
    definition: 'Makan; menelan makanan atau minuman',
    exampleSentence: 'Aeng doyan mangan rujak.',
    exampleTranslation: '(Dia suka makan rujak.)',
    audioUrl: '/audio/mangan.mp3',
    relatedWords: ['dhahar', 'ngakan'],
    pronunciation: 'man-gan'
  },
  {
    id: '3',
    word: 'ngakan',
    level: 'Kasar',
    definition: 'Makan; mengonsumsi makanan',
    exampleSentence: 'Ia ngakan sego kare.',
    exampleTranslation: '(Dia makan nasi kuning.)',
    audioUrl: '/audio/ngakan.mp3',
    relatedWords: ['dhahar', 'mangan'],
    pronunciation: 'nga-kan'
  },
  {
    id: '4',
    word: 'medhar',
    level: 'Halus',
    definition: 'Mengatakan; mengucapkan kata-kata',
    exampleSentence: 'Bagus medhar kalimat kang alus.',
    exampleTranslation: '(Bagus mengatakan kalimat yang baik.)',
    audioUrl: '/audio/medhar.mp3',
    relatedWords: ['medra', 'ngomong'],
    pronunciation: 'me-dhar'
  },
  {
    id: '5',
    word: 'medra',
    level: 'Madya',
    definition: 'Berbicara; mengatakan sesuatu',
    exampleSentence: 'Aku medra menyang sira.',
    exampleTranslation: '(Saya berbicara kepada Anda.)',
    audioUrl: '/audio/medra.mp3',
    relatedWords: ['medhar', 'ngomong'],
    pronunciation: 'me-dra'
  },
  {
    id: '6',
    word: 'ngomong',
    level: 'Kasar',
    definition: 'Berbicara; mengeluarkan kata-kata',
    exampleSentence: 'Ia ngomong nang kasar.',
    exampleTranslation: '(Dia berbicara dengan kasar.)',
    audioUrl: '/audio/ngomong.mp3',
    relatedWords: ['medhar', 'medra'],
    pronunciation: 'ngo-mong'
  },
  {
    id: '7',
    word: 'abhento',
    level: 'Halus',
    definition: 'Nama; gelar; sebutan untuk seseorang',
    exampleSentence: 'Kaula ngarti abhento panjenengan.',
    exampleTranslation: '(Saya tahu nama Anda.)',
    audioUrl: '/audio/abhento.mp3',
    relatedWords: ['aran', 'jeneng'],
    pronunciation: 'ab-hen-to'
  },
  {
    id: '8',
    word: 'aran',
    level: 'Madya',
    definition: 'Nama; gelar atau panggilan seseorang',
    exampleSentence: 'Aran-e sapa?',
    exampleTranslation: '(Siapa namanya?)',
    audioUrl: '/audio/aran.mp3',
    relatedWords: ['abhento', 'jeneng'],
    pronunciation: 'a-ran'
  },
  {
    id: '9',
    word: 'jeneng',
    level: 'Kasar',
    definition: 'Nama; identitas seseorang',
    exampleSentence: 'Jeneng-e apa?',
    exampleTranslation: '(Namanya apa?)',
    audioUrl: '/audio/jeneng.mp3',
    relatedWords: ['abhento', 'aran'],
    pronunciation: 'je-neng'
  },
]

export function getWordsByLevel(level: LanguageLevel): DictionaryWord[] {
  if (level === 'Semua') {
    return dictionaryData
  }
  const targetLevel = level.replace('Ragam ', '') as WordLevel
  return dictionaryData.filter(word => word.level === targetLevel)
}

export function searchWords(query: string, level: LanguageLevel = 'Semua'): DictionaryWord[] {
  const filtered = getWordsByLevel(level)
  return filtered.filter(word =>
    word.word.toLowerCase().includes(query.toLowerCase()) ||
    word.definition.toLowerCase().includes(query.toLowerCase())
  )
}
