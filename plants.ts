export interface Plant {
  id: string;
  name: string;
  scientificName: string;
  category: 'interior' | 'exterior';
  price: number;
  description: string;
  image: string;
}

export const plants: Plant[] = [
  {
    id: '1',
    name: 'Costilla de Adán',
    scientificName: 'Monstera Deliciosa',
    category: 'interior',
    price: 25.99,
    description: 'Una planta icónica con grandes hojas agujereadas que aporta un toque tropical a cualquier habitación.',
    image: '/monstera-deliciosa.jpg'
  },
  {
    id: '2',
    name: 'Sansevieria',
    scientificName: 'Sansevieria Trifasciata',
    category: 'interior',
    price: 18.50,
    description: 'Conhecida como lengua de suegra, es extremadamente resistente y purifica el aire.',
    image: '/src/components/IMG_3987__91520.jpg'
  },
  {
    id: '4',
    name: 'Planta del Dinero',
    scientificName: 'Pilea Peperomioides',
    category: 'interior',
    price: 15.00,
    description: 'Hojas redondas y verdes que simbolizan la prosperidad. Muy fácil de cuidar.',
    image: '/src/peperomia-cucharita-grande.jpg'
  },
  {
    id: '7',
    name: 'Ficus Lyrata',
    scientificName: 'Ficus Lyrata',
    category: 'interior',
    price: 35.00,
    description: 'Sus grandes hojas en forma de violín la convierten en una pieza de diseño natural propia de interiores modernos.',
    image: '/src/components/IMG_4153.jpeg'
  },
  {
    id: '9',
    name: 'Calathea Orbifolia',
    scientificName: 'Calathea Orbifolia',
    category: 'interior',
    price: 28.00,
    description: 'Hojas anchas con un patrón de rayas plateadas exquisito. Ideal para amantes del diseño.',
    image: 'https://picsum.photos/seed/calathea/600/800'
  },
  {
    id: '10',
    name: 'Alocasia Polly',
    scientificName: 'Alocasia x Amazonica',
    category: 'interior',
    price: 22.00,
    description: 'Hojas en forma de flecha con venas blancas contrastadas. Una declaración visual potente.',
    image: 'https://picsum.photos/seed/alocasia/600/800'
  },
  {
    id: '11',
    name: 'Zamioculca',
    scientificName: 'Zamioculcas Zamiifolia',
    category: 'interior',
    price: 30.00,
    description: 'Casi indestructible. Sus hojas cerosas y brillantes sobreviven incluso en condiciones de poca luz.',
    image: 'https://picsum.photos/seed/zzplant/600/800'
  },
  {
    id: '12',
    name: 'Helecho de Boston',
    scientificName: 'Nephrolepis Exaltata',
    category: 'interior',
    price: 18.00,
    description: 'Frondoso y elegante, excelente para colgar y aportar frescura húmeda al ambiente.',
    image: 'https://picsum.photos/seed/fern/600/800'
  },
  {
    id: '13',
    name: 'Pothos Dorado',
    scientificName: 'Epipremnum Aureum',
    category: 'interior',
    price: 14.00,
    description: 'La planta colgante perfecta para principiantes. Crece rápido y es muy adaptable.',
    image: 'https://picsum.photos/seed/pothos/600/800'
  },
  {
    id: '14',
    name: 'Croton',
    scientificName: 'Codiaeum Variegatum',
    category: 'interior',
    price: 24.00,
    description: 'Hojas multicolores que parecen pintadas a mano. Aporta una explosión de color a interiores luminosos.',
    image: 'https://picsum.photos/seed/croton/600/800'
  },
  {
    id: '15',
    name: 'Orquídea Phalaenopsis',
    scientificName: 'Phalaenopsis',
    category: 'interior',
    price: 32.00,
    description: 'La elegancia hecha planta. Sus flores duraderas son el centro de atención de cualquier mesa.',
    image: 'https://picsum.photos/seed/orchid/600/800'
  },
  {
    id: '16',
    name: 'Spathiphyllum',
    scientificName: 'Spathiphyllum Wallisii',
    category: 'interior',
    price: 19.00,
    description: 'Llamada Cuna de Moisés, es famosa por sus flores blancas y su capacidad para purificar el aire.',
    image: 'https://picsum.photos/seed/peace-lily/600/800'
  }
];
