export type RolUsuario = 'arrendatario' | 'propietario' | 'hotel' | 'admin';

export type TipoEquipo =
  | 'moto'
  | 'scooter'
  | 'bicicleta'
  | 'compacto'
  | 'golf'
  | 'atv';

export interface Usuario {
  id: string;
  nombre: string;
  email: string;
  telefono: string;
  rol: RolUsuario;
  avatarUrl: string;
  ubicacion: string;
  empresa?: string;
  rating?: number;
  reservasTotales?: number;
}

export interface Resena {
  id: string;
  usuario: string;
  avatarUrl: string;
  rating: number;
  fecha: string;
  comentario: string;
}

export interface Especificacion {
  etiqueta: string;
  valor: string;
}

export interface Equipo {
  id: string;
  nombre: string;
  tipo: TipoEquipo;
  marca: string;
  modelo: string;
  precioPorDia: number;
  ubicacion: string;
  rating: number;
  numResenas: number;
  disponible: boolean;
  imagenes: string[];
  descripcion: string;
  especificaciones: Especificacion[];
  extras: { nombre: string; precio: number }[];
  propietario: {
    nombre: string;
    avatarUrl: string;
    rating: number;
    empresa?: string;
  };
  resenas: Resena[];
  destacado?: boolean;
  tarifasCorporativas?: number;
}

export const ubicacionesRD = [
  'Santo Domingo',
  'Punta Cana',
  'Las Terrenas',
  'Cabarete',
  'Samaná',
  'Puerto Plata',
  'La Romana',
  'Bayahíbe',
  'Santiago',
  'Bávaro',
];

export const tipoEquipoLabels: Record<TipoEquipo, string> = {
  moto: 'Motos',
  scooter: 'Scooters eléctricos',
  bicicleta: 'Bicicletas',
  compacto: 'Vehículos compactos',
  golf: 'Carritos de golf',
  atv: 'ATVs',
};

export const tipoEquipoIcono: Record<TipoEquipo, string> = {
  moto: '🏍️',
  scooter: '🛴',
  bicicleta: '🚲',
  compacto: '🚗',
  golf: '⛳',
  atv: '🚙',
};

// Avatares de personas — IDs de Pexels muy conocidos y estables
const AV = {
  camila:   'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200',
  jose:     'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200',
  hotel:    'https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=200',
  admin:    'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200',
  miguel:   'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=80',
  larissa:  'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=80',
  roberto:  'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=80',
};

export const usuariosMock: Usuario[] = [
  {
    id: 'u1',
    nombre: 'Camila Reyes',
    email: 'camila@demo.do',
    telefono: '809-555-0142',
    rol: 'arrendatario',
    avatarUrl: AV.camila,
    ubicacion: 'Santo Domingo',
  },
  {
    id: 'u2',
    nombre: 'José Martínez',
    email: 'jose@demo.do',
    telefono: '809-555-0177',
    rol: 'propietario',
    avatarUrl: AV.jose,
    ubicacion: 'Cabarete',
    rating: 4.8,
    reservasTotales: 124,
  },
  {
    id: 'u3',
    nombre: 'Hotel Caribe Sol',
    email: 'flota@caribesol.do',
    telefono: '809-555-0190',
    rol: 'hotel',
    avatarUrl: AV.hotel,
    ubicacion: 'Punta Cana',
    empresa: 'Hotel Caribe Sol',
    rating: 4.9,
    reservasTotales: 420,
  },
  {
    id: 'u4',
    nombre: 'Admin AlquiMove',
    email: 'admin@alquimove.do',
    telefono: '809-555-0000',
    rol: 'admin',
    avatarUrl: AV.admin,
    ubicacion: 'Santo Domingo',
  },
];

// Imágenes verificadas directamente desde búsqueda en Pexels
const IMG = {
  // Motos — fotos verificadas de motocicletas reales
  moto1:  'https://images.pexels.com/photos/19149970/pexels-photo-19149970.jpeg?auto=compress&cs=tinysrgb&w=900',
  moto2:  'https://images.pexels.com/photos/8532223/pexels-photo-8532223.jpeg?auto=compress&cs=tinysrgb&w=900',
  moto3:  'https://images.pexels.com/photos/9827712/pexels-photo-9827712.jpeg?auto=compress&cs=tinysrgb&w=900',
  moto4:  'https://images.pexels.com/photos/7474709/pexels-photo-7474709.jpeg?auto=compress&cs=tinysrgb&w=900',

  // Scooters eléctricos — fotos verificadas de e-scooters
  scoot1: 'https://images.pexels.com/photos/17556517/pexels-photo-17556517.jpeg?auto=compress&cs=tinysrgb&w=900',
  scoot2: 'https://images.pexels.com/photos/9461772/pexels-photo-9461772.jpeg?auto=compress&cs=tinysrgb&w=900',
  scoot3: 'https://images.pexels.com/photos/17612276/pexels-photo-17612276.jpeg?auto=compress&cs=tinysrgb&w=900',
  scoot4: 'https://images.pexels.com/photos/30304735/pexels-photo-30304735.jpeg?auto=compress&cs=tinysrgb&w=900',

  // Bicicletas de montaña — fotos verificadas
  bici1:  'https://images.pexels.com/photos/23410485/pexels-photo-23410485.jpeg?auto=compress&cs=tinysrgb&w=900',
  bici2:  'https://images.pexels.com/photos/1504208/pexels-photo-1504208.jpeg?auto=compress&cs=tinysrgb&w=900',

  // Vehículos compactos — fotos verificadas de autos
  auto1:  'https://images.pexels.com/photos/9718897/pexels-photo-9718897.jpeg?auto=compress&cs=tinysrgb&w=900',
  auto2:  'https://images.pexels.com/photos/15141233/pexels-photo-15141233.jpeg?auto=compress&cs=tinysrgb&w=900',

  // Golf carts — fotos verificadas
  golf1:  'https://images.pexels.com/photos/274108/pexels-photo-274108.jpeg?auto=compress&cs=tinysrgb&w=900',
  golf2:  'https://images.pexels.com/photos/7799134/pexels-photo-7799134.jpeg?auto=compress&cs=tinysrgb&w=900',

  // ATVs / quad bikes — fotos verificadas de vehículos todoterreno
  atv1:   'https://images.pexels.com/photos/1135195/pexels-photo-1135195.jpeg?auto=compress&cs=tinysrgb&w=900',
  atv2:   'https://images.pexels.com/photos/4706695/pexels-photo-4706695.jpeg?auto=compress&cs=tinysrgb&w=900',
};

function makeResenas(seed: string): Resena[] {
  const base = [
    {
      usuario: 'Miguel Ángel',
      avatarUrl: AV.miguel,
      rating: 5,
      comentario: 'Excelente estado del equipo y trato muy amable. Lo recomiendo 100%.',
    },
    {
      usuario: 'Larissa Polanco',
      avatarUrl: AV.larissa,
      rating: 4,
      comentario: 'Todo bien, la entrega fue puntual. Repetiré seguro.',
    },
    {
      usuario: 'Roberto Suero',
      avatarUrl: AV.roberto,
      rating: 5,
      comentario: 'Mejor de lo que esperaba. El propietario muy atento.',
    },
  ];
  return base.map((r, i) => ({
    id: `${seed}-r${i}`,
    fecha: ['2025-04-10', '2025-03-22', '2025-02-18'][i],
    ...r,
  }));
}

export const equipos: Equipo[] = [
  {
    id: 'eq1',
    nombre: 'Yamaha NMAX 155',
    tipo: 'moto',
    marca: 'Yamaha',
    modelo: 'NMAX 2024',
    precioPorDia: 950,
    ubicacion: 'Santo Domingo',
    rating: 4.8,
    numResenas: 32,
    disponible: true,
    imagenes: [IMG.moto1, IMG.moto2],
    descripcion:
      'Moto automática ideal para moverte por la ciudad. Económica, ágil y con espacio de almacenamiento bajo el asiento.',
    especificaciones: [
      { etiqueta: 'Cilindrada', valor: '155 cc' },
      { etiqueta: 'Transmisión', valor: 'Automática' },
      { etiqueta: 'Combustible', valor: 'Gasolina' },
      { etiqueta: 'Capacidad', valor: '2 personas' },
      { etiqueta: 'Casco incluido', valor: 'Sí' },
    ],
    extras: [
      { nombre: 'Casco adicional', precio: 100 },
      { nombre: 'Seguro premium', precio: 250 },
    ],
    propietario: {
      nombre: 'José Martínez',
      avatarUrl: AV.jose,
      rating: 4.8,
    },
    resenas: makeResenas('eq1'),
    destacado: true,
  },
  {
    id: 'eq2',
    nombre: 'Scooter Eléctrico Pro',
    tipo: 'scooter',
    marca: 'Xiaomi',
    modelo: 'Pro 2',
    precioPorDia: 550,
    ubicacion: 'Punta Cana',
    rating: 4.6,
    numResenas: 18,
    disponible: true,
    imagenes: [IMG.scoot1, IMG.scoot2],
    descripcion:
      'Scooter eléctrico plegable, perfecto para recorrer resorts y zonas turísticas sin emisiones.',
    especificaciones: [
      { etiqueta: 'Autonomía', valor: '45 km' },
      { etiqueta: 'Velocidad máx.', valor: '25 km/h' },
      { etiqueta: 'Peso', valor: '14.2 kg' },
      { etiqueta: 'Carga', valor: '3.5 horas' },
    ],
    extras: [{ nombre: 'Casco', precio: 50 }],
    propietario: {
      nombre: 'Hotel Caribe Sol',
      avatarUrl: AV.hotel,
      rating: 4.9,
      empresa: 'Hotel Caribe Sol',
    },
    resenas: makeResenas('eq2'),
    destacado: true,
    tarifasCorporativas: 420,
  },
  {
    id: 'eq3',
    nombre: 'Trek Marlin 7',
    tipo: 'bicicleta',
    marca: 'Trek',
    modelo: 'Marlin 7',
    precioPorDia: 450,
    ubicacion: 'Las Terrenas',
    rating: 4.7,
    numResenas: 24,
    disponible: true,
    imagenes: [IMG.bici1, IMG.bici2],
    descripcion:
      'Bicicleta de montaña de 29". Ideal para explorar las playas y senderos de la península de Samaná.',
    especificaciones: [
      { etiqueta: 'Rodada', valor: '29"' },
      { etiqueta: 'Cambios', valor: '12 velocidades' },
      { etiqueta: 'Frenos', valor: 'Disco hidráulico' },
      { etiqueta: 'Suspensión', valor: 'Delantera' },
    ],
    extras: [
      { nombre: 'Casco y guantes', precio: 80 },
      { nombre: 'Portabultos', precio: 50 },
    ],
    propietario: {
      nombre: 'José Martínez',
      avatarUrl: AV.jose,
      rating: 4.8,
    },
    resenas: makeResenas('eq3'),
    destacado: true,
  },
  {
    id: 'eq4',
    nombre: 'Polaris ATV 570',
    tipo: 'atv',
    marca: 'Polaris',
    modelo: 'Sportsman 570',
    precioPorDia: 2200,
    ubicacion: 'Cabarete',
    rating: 4.9,
    numResenas: 41,
    disponible: true,
    imagenes: [IMG.atv1, IMG.atv2],
    descripcion:
      'ATV potente para aventura todoterreno. Perfecto para tours por dunas y senderos de la costa norte.',
    especificaciones: [
      { etiqueta: 'Motor', valor: '570 cc' },
      { etiqueta: 'Tracción', valor: '4x4' },
      { etiqueta: 'Combustible', valor: 'Gasolina' },
      { etiqueta: 'Capacidad', valor: '2 personas' },
    ],
    extras: [
      { nombre: 'Guantes y gafas', precio: 150 },
      { nombre: 'Tour guiado 2h', precio: 800 },
    ],
    propietario: {
      nombre: 'José Martínez',
      avatarUrl: AV.jose,
      rating: 4.8,
    },
    resenas: makeResenas('eq4'),
    destacado: true,
  },
  {
    id: 'eq5',
    nombre: 'Club Car Golf Onward',
    tipo: 'golf',
    marca: 'Club Car',
    modelo: 'Onward 4',
    precioPorDia: 1800,
    ubicacion: 'Punta Cana',
    rating: 4.7,
    numResenas: 12,
    disponible: true,
    imagenes: [IMG.golf1, IMG.golf2],
    descripcion:
      'Carrito de golf eléctrico para 4 personas. Disponible para resorts y campos de golf de la zona.',
    especificaciones: [
      { etiqueta: 'Capacidad', valor: '4 personas' },
      { etiqueta: 'Batería', valor: '48V' },
      { etiqueta: 'Autonomía', valor: '40 km' },
    ],
    extras: [{ nombre: 'Cargador adicional', precio: 120 }],
    propietario: {
      nombre: 'Hotel Caribe Sol',
      avatarUrl: AV.hotel,
      rating: 4.9,
      empresa: 'Hotel Caribe Sol',
    },
    resenas: makeResenas('eq5'),
    tarifasCorporativas: 1400,
  },
  {
    id: 'eq6',
    nombre: 'Suzuki Swift 2023',
    tipo: 'compacto',
    marca: 'Suzuki',
    modelo: 'Swift 2023',
    precioPorDia: 1800,
    ubicacion: 'Santo Domingo',
    rating: 4.6,
    numResenas: 28,
    disponible: true,
    imagenes: [IMG.auto1, IMG.auto2],
    descripcion:
      'Vehículo compacto, económico y con aire acondicionado. Ideal para recorrer la ciudad o viajar por el país.',
    especificaciones: [
      { etiqueta: 'Transmisión', valor: 'Automática' },
      { etiqueta: 'Aire acond.', valor: 'Sí' },
      { etiqueta: 'Capacidad', valor: '5 personas' },
      { etiqueta: 'Combustible', valor: 'Gasolina' },
    ],
    extras: [
      { nombre: 'Silla infantil', precio: 200 },
      { nombre: 'Seguro total', precio: 350 },
    ],
    propietario: {
      nombre: 'José Martínez',
      avatarUrl: AV.jose,
      rating: 4.8,
    },
    resenas: makeResenas('eq6'),
  },
  {
    id: 'eq7',
    nombre: 'Honda PCX 160',
    tipo: 'moto',
    marca: 'Honda',
    modelo: 'PCX 160',
    precioPorDia: 1100,
    ubicacion: 'Puerto Plata',
    rating: 4.9,
    numResenas: 37,
    disponible: false,
    imagenes: [IMG.moto3, IMG.moto4],
    descripcion:
      'Scooter cómodo y potente con arranque sin llave. Excelente para ciudad y carretera.',
    especificaciones: [
      { etiqueta: 'Cilindrada', valor: '160 cc' },
      { etiqueta: 'Transmisión', valor: 'Automática' },
      { etiqueta: 'Arranque', valor: 'Smart Key' },
    ],
    extras: [{ nombre: 'Casco premium', precio: 120 }],
    propietario: {
      nombre: 'José Martínez',
      avatarUrl: AV.jose,
      rating: 4.8,
    },
    resenas: makeResenas('eq7'),
  },
  {
    id: 'eq8',
    nombre: 'Segway Ninebot MAX',
    tipo: 'scooter',
    marca: 'Segway',
    modelo: 'Ninebot MAX G30',
    precioPorDia: 500,
    ubicacion: 'Samaná',
    rating: 4.5,
    numResenas: 15,
    disponible: true,
    imagenes: [IMG.scoot3, IMG.scoot4],
    descripcion:
      'Scooter eléctrico con gran autonomía. Perfecto para paseos relajados por el malecón.',
    especificaciones: [
      { etiqueta: 'Autonomía', valor: '65 km' },
      { etiqueta: 'Velocidad máx.', valor: '25 km/h' },
      { etiqueta: 'Carga', valor: '6 horas' },
    ],
    extras: [{ nombre: 'Casco', precio: 50 }],
    propietario: {
      nombre: 'José Martínez',
      avatarUrl: AV.jose,
      rating: 4.8,
    },
    resenas: makeResenas('eq8'),
    tarifasCorporativas: 380,
  },
];

export interface Reserva {
  id: string;
  equipoId: string;
  arrendatario: string;
  fechaInicio: string;
  fechaFin: string;
  estado: 'activa' | 'completada' | 'pendiente' | 'cancelada';
  total: number;
  dias: number;
  ubicacion: string;
}

export const reservasMock: Reserva[] = [
  {
    id: 'res1',
    equipoId: 'eq1',
    arrendatario: 'Camila Reyes',
    fechaInicio: '2025-06-01',
    fechaFin: '2025-06-04',
    estado: 'activa',
    total: 2850,
    dias: 3,
    ubicacion: 'Santo Domingo',
  },
  {
    id: 'res2',
    equipoId: 'eq3',
    arrendatario: 'Camila Reyes',
    fechaInicio: '2025-04-10',
    fechaFin: '2025-04-12',
    estado: 'completada',
    total: 900,
    dias: 2,
    ubicacion: 'Las Terrenas',
  },
  {
    id: 'res3',
    equipoId: 'eq4',
    arrendatario: 'Camila Reyes',
    fechaInicio: '2025-03-15',
    fechaFin: '2025-03-16',
    estado: 'completada',
    total: 2200,
    dias: 1,
    ubicacion: 'Cabarete',
  },
  {
    id: 'res4',
    equipoId: 'eq2',
    arrendatario: 'Camila Reyes',
    fechaInicio: '2025-06-20',
    fechaFin: '2025-06-22',
    estado: 'pendiente',
    total: 1100,
    dias: 2,
    ubicacion: 'Punta Cana',
  },
];

export const reservasRecibidasMock: Reserva[] = [
  {
    id: 'res101',
    equipoId: 'eq1',
    arrendatario: 'Miguel Suazo',
    fechaInicio: '2025-06-10',
    fechaFin: '2025-06-13',
    estado: 'activa',
    total: 2850,
    dias: 3,
    ubicacion: 'Santo Domingo',
  },
  {
    id: 'res102',
    equipoId: 'eq4',
    arrendatario: 'Laura Peguero',
    fechaInicio: '2025-06-15',
    fechaFin: '2025-06-17',
    estado: 'pendiente',
    total: 4400,
    dias: 2,
    ubicacion: 'Cabarete',
  },
  {
    id: 'res103',
    equipoId: 'eq3',
    arrendatario: 'Rafael Núñez',
    fechaInicio: '2025-05-28',
    fechaFin: '2025-05-30',
    estado: 'completada',
    total: 900,
    dias: 2,
    ubicacion: 'Las Terrenas',
  },
  {
    id: 'res104',
    equipoId: 'eq6',
    arrendatario: 'Andrés Mejía',
    fechaInicio: '2025-06-22',
    fechaFin: '2025-06-25',
    estado: 'activa',
    total: 5400,
    dias: 3,
    ubicacion: 'Santo Domingo',
  },
];
