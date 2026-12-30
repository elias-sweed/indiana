export type GalleryImage = {
  src: string
  alt: string
}

export type ContactNumber = {
  display: string
  whatsapp: string
  tel: string
}

export type PropertyData = {
  id: string
  title: string
  subtitle: string
  district: string
  street: string
  lot: string
  registry: string
  heroImage: string
  gallery: GalleryImage[]
  districtPhotos: GalleryImage[]
  location: {
    lat: number
    lng: number
    mapsUrl: string
    embedUrl: string
    references: string[]
  }
  connectivity: {
    toIquitosMinutes: number
    toMazanMinutes: number
    roadProject: string
  }
  contacts: ContactNumber[]
}

const LAT = -3.4997
const LNG = -73.0419
const BBOX = '-73.12,-3.55,-72.96,-3.45'

export const propertyData: PropertyData = {
  id: 'indiana-loreto',
  title: 'TU PRÓXIMA INVERSIÓN ESTÁ EN INDIANA',
  subtitle: 'Terreno ubicado en Calle Malecón San José, Indiana – Loreto',
  district: 'Indiana',
  street: 'Calle Malecón San José',
  lot: 'Manzana C, lote 5',
  registry: 'Título de propiedad inscrito en Registros Públicos',
  heroImage: '/images/portada-zoom.jpg',
  gallery: [
    { src: '/images/portada.jpg', alt: 'Terreno en Indiana, Loreto – vista principal' },
    { src: '/videos/terreno-01.jpg', alt: 'Terreno en Indiana, Loreto – vista 01' },
    { src: '/videos/terreno-02.jpg', alt: 'Terreno en Indiana, Loreto – vista 02' },
    { src: '/images/terreno-03.jpg', alt: 'Terreno en Indiana, Loreto – vista 03' },
    { src: '/images/indiana-01.jpg', alt: 'Distrito de Indiana, Loreto – entorno natural' },
    { src: '/images/indiana-02.jpg', alt: 'Distrito de Indiana, Loreto – paisaje amazónico' },
  ],
  districtPhotos: [
    { src: '/images/indiana-01.jpg', alt: 'Indiana, Loreto – fotografía del distrito' },
    { src: '/images/indiana-02.jpg', alt: 'Indiana, Loreto – entorno amazónico' },
  ],
  location: {
    lat: LAT,
    lng: LNG,
    mapsUrl: `https://www.openstreetmap.org/?mlat=${LAT}&mlon=${LNG}#map=14/${LAT}/${LNG}`,
    embedUrl: `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(BBOX)}&layer=mapnik&marker=${LAT}%2C${LNG}`,
    references: [
      'Iglesia Pentecostés',
      'Municipalidad y plaza',
      'Mercado Municipal',
      'Hotel Municipal',
      'Grifo flotante César',
    ],
  },
  connectivity: {
    toIquitosMinutes: 45,
    toMazanMinutes: 15,
    roadProject: 'Carretera Iquitos – Mazán – Indiana por el puente Nanay',
  },
  contacts: [
    { display: '927 780 072', whatsapp: '51927780072', tel: '+51927780072' },
    { display: '901 551 302', whatsapp: '51901551302', tel: '+51901551302' },
    { display: '900 449 852', whatsapp: '51900449852', tel: '+51900449852' },
  ],
}
