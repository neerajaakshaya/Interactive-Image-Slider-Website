export interface ArchivePlate {
  id: string;
  number: string;
  plateLabel: string;
  title: string;
  description: string;
  alt: string;
  imageSrc: string;
  coordinates: string;
  solarElevation: string;
  filmStock: string;
  editionSize: string;
}

export const ARCHIVE_PLATES: ArchivePlate[] = [
  {
    id: 'namib-dawn-ridge',
    number: '01',
    plateLabel: 'Plate 01 · Namib Desert',
    title: 'Namib Dawn Ridge',
    description: 'First light dividing wind-carved terracotta dunes along the Atlantic coast.',
    alt: 'Sweeping terracotta sand dunes in the Namib Desert at first dawn light',
    imageSrc: '/src/assets/images/slide_dunes_dawn_1797043992996.jpg',
    coordinates: '24°43′S 15°17′E',
    solarElevation: '+4.2° Dawn',
    filmStock: 'Kodak Portra 160 · 6×7 cm',
    editionSize: 'Edition of 12',
  },
  {
    id: 'antelope-shaft',
    number: '02',
    plateLabel: 'Plate 02 · Colorado Plateau',
    title: 'Antelope Shaft',
    description: 'Noon sunlight slicing through sculpted red sandstone walls in northern Arizona.',
    alt: 'Dramatic shaft of golden sunlight inside a sculpted red sandstone slot canyon',
    imageSrc: '/src/assets/images/slide_canyon_light_1797043992774.jpg',
    coordinates: '36°51′N 111°22′W',
    solarElevation: '+76.8° Zenith',
    filmStock: 'Kodak Ektar 100 · 6×7 cm',
    editionSize: 'Edition of 12',
  },
  {
    id: 'uyuni-horizon',
    number: '03',
    plateLabel: 'Plate 03 · Bolivian Altiplano',
    title: 'Uyuni Horizon',
    description: 'Twilight reflections across vast geometric salt polygons on the high plateau.',
    alt: 'Geometric hexagonal salt flats reflecting twilight mist and amber sunset',
    imageSrc: '/src/assets/images/slide_salt_flats_1797043993539.jpg',
    coordinates: '20°08′S 67°29′W',
    solarElevation: '-1.5° Civil Twilight',
    filmStock: 'Fujifilm Provia 100F · 6×7 cm',
    editionSize: 'Edition of 12',
  },
  {
    id: 'sentinel-monolith',
    number: '04',
    plateLabel: 'Plate 04 · High Desert',
    title: 'Sentinel Monolith',
    description: 'Weathered sandstone spire rising above dark volcanic gravel plains at blue hour.',
    alt: 'Towering weathered sandstone monolith rising from dark volcanic gravel plains at blue hour',
    imageSrc: '/src/assets/images/slide_basalt_monolith_1797043993631.jpg',
    coordinates: '35°42′N 108°04′W',
    solarElevation: '-3.1° Blue Hour',
    filmStock: 'Kodak Portra 400 · 6×7 cm',
    editionSize: 'Edition of 12',
  },
  {
    id: 'miscanti-reflection',
    number: '05',
    plateLabel: 'Plate 05 · Atacama Altiplano',
    title: 'Miscanti Reflection',
    description: 'Still mineral lagoon mirroring rust-ochre Andean slopes before dusk.',
    alt: 'High-altitude mineral lagoon in the Atacama Desert reflecting warm rust-colored Andean foothills',
    imageSrc: '/src/assets/images/slide_atacama_lagoon_1797043994429.jpg',
    coordinates: '23°43′S 67°46′W',
    solarElevation: '+6.4° Late Afternoon',
    filmStock: 'Kodak Portra 160 · 6×7 cm',
    editionSize: 'Edition of 12',
  },
];
