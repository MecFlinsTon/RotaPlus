export type Experience = {
  id: string;
  type: 'Hotel' | 'Viagem';
  name: string;
  location: string;
  address: string;
  headline: string;
  description: string;
  heroImage: string;
  gallery: string[];
  dailyRate: number;
  availableFrom: string;
  availableTo: string;
  bookedRanges: DateRange[];
  highlights: string[];
  restaurant: {
    hasRestaurant: boolean;
    name: string;
    description: string;
    menu: string[];
  };
  faqs: Faq[];
};

export type DateRange = {
  start: string;
  end: string;
};

export type Faq = {
  question: string;
  answer: string;
};

export type ErpSector = {
  id: string;
  label: string;
  income: number;
  cost: number;
  description: string;
  rows: ErpRow[];
};

export type ErpRow = {
  item: string;
  cost: number;
  income: number;
  owner: string;
};

export const experiences: Experience[] = [
  {
    id: 'serra-azul',
    type: 'Hotel',
    name: 'Hotel Mirante Serra Azul',
    location: 'Campos do Jordao, SP',
    address: 'Av. das Araucarias, 1180 - Capivari, Campos do Jordao',
    headline: 'Chales suspensos, lareira privativa e cafe colonial com vista para a serra.',
    description:
      'Uma estadia de inverno para casais e familias que querem conforto, gastronomia e natureza sem abrir mao de servico premium.',
    heroImage:
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1500&q=82',
    gallery: [
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1517840901100-8179e982acb7?auto=format&fit=crop&w=900&q=80',
    ],
    dailyRate: 740,
    availableFrom: '2026-09-01',
    availableTo: '2026-12-20',
    bookedRanges: [
      { start: '2026-09-12', end: '2026-09-16' },
      { start: '2026-10-03', end: '2026-10-07' },
      { start: '2026-11-14', end: '2026-11-18' },
    ],
    highlights: ['Spa aquecido', 'Trilhas guiadas', 'Suite com lareira', 'Transfer ate Capivari'],
    restaurant: {
      hasRestaurant: true,
      name: 'Bistro Neblina',
      description: 'Cozinha de montanha com massas artesanais, fondues e carta de vinhos brasileiros.',
      menu: ['Risoto de cogumelos', 'Fondue classico', 'Truta grelhada', 'Chocolate quente cremoso'],
    },
    faqs: [
      { question: 'Aceita criancas?', answer: 'Sim, suites familiares comportam ate quatro pessoas.' },
      { question: 'Tem estacionamento?', answer: 'Sim, com manobrista incluso na diaria.' },
      { question: 'O spa esta incluso?', answer: 'Piscina e sauna estao inclusas; massagens sao cobradas a parte.' },
    ],
  },
  {
    id: 'maragogi-premium',
    type: 'Viagem',
    name: 'Maragogi Premium',
    location: 'Maragogi, AL',
    address: 'Saida de Maceio com hospedagem na orla de Maragogi',
    headline: 'Piscinas naturais, catamara exclusivo e resort pe na areia no litoral alagoano.',
    description:
      'Pacote completo para quem quer mar transparente, deslocamento organizado e tempo livre para curtir a praia com tranquilidade.',
    heroImage:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1500&q=82',
    gallery: [
      'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1473116763249-2faaef81ccda?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=900&q=80',
    ],
    dailyRate: 520,
    availableFrom: '2026-09-05',
    availableTo: '2027-01-28',
    bookedRanges: [
      { start: '2026-10-10', end: '2026-10-15' },
      { start: '2026-12-24', end: '2027-01-02' },
    ],
    highlights: ['Passeio de catamara', 'Hospedagem resort', 'Cafe incluso', 'Guia local credenciado'],
    restaurant: {
      hasRestaurant: true,
      name: 'Mar de Corais',
      description: 'Restaurante do resort com frutos do mar, pratos regionais e opcoes vegetarianas.',
      menu: ['Moqueca alagoana', 'Peixe na crosta de coco', 'Tapioca recheada', 'Buffet tropical'],
    },
    faqs: [
      { question: 'O voo esta incluso?', answer: 'O valor simula estadia e operacao terrestre; voo pode ser cotado a parte.' },
      { question: 'Tem passeio incluso?', answer: 'Sim, um passeio de catamara para as piscinas naturais esta incluso.' },
      { question: 'Qual o melhor periodo?', answer: 'Setembro a fevereiro costuma ter mar mais claro e clima favoravel.' },
    ],
  },
  {
    id: 'lisboa-historica',
    type: 'Viagem',
    name: 'Lisboa Historica',
    location: 'Lisboa, Portugal',
    address: 'Hotel parceiro na Baixa, proximo a Praca do Comercio',
    headline: 'Roteiro urbano com hotel boutique, tour gastronomico e bairros historicos a pe.',
    description:
      'Uma viagem pensada para explorar cultura, gastronomia e arquitetura com agenda flexivel e suporte de concierge.',
    heroImage:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1500&q=82',
    gallery: [
      'https://images.unsplash.com/photo-1548707309-dcebeab9ea9b?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1513735492246-483525079686?auto=format&fit=crop&w=900&q=80',
    ],
    dailyRate: 980,
    availableFrom: '2026-09-20',
    availableTo: '2027-03-31',
    bookedRanges: [
      { start: '2026-11-02', end: '2026-11-09' },
      { start: '2027-02-12', end: '2027-02-18' },
    ],
    highlights: ['Hotel boutique', 'Tour gastronomico', 'Cartao transporte', 'Concierge em portugues'],
    restaurant: {
      hasRestaurant: true,
      name: 'Mesa do Tejo',
      description: 'Cardapio portugues contemporaneo com bacalhau, vinhos verdes e sobremesas classicas.',
      menu: ['Bacalhau a bras', 'Arroz de polvo', 'Pastel de nata', 'Degustacao de vinhos'],
    },
    faqs: [
      { question: 'Precisa de passaporte?', answer: 'Sim, para brasileiros e necessario passaporte valido.' },
      { question: 'O pacote inclui seguro?', answer: 'A simulacao nao inclui seguro, mas ele pode ser adicionado na reserva.' },
      { question: 'Da para adaptar o roteiro?', answer: 'Sim, o roteiro e flexivel conforme o perfil do viajante.' },
    ],
  },
];

export const erpSectors: ErpSector[] = [
  {
    id: 'alimentos',
    label: 'Alimentos',
    income: 68400,
    cost: 39200,
    description: 'Restaurantes, cafe da manha, room service e insumos de cozinha.',
    rows: [
      { item: 'Cafe da manha', cost: 14800, income: 23600, owner: 'Chef executivo' },
      { item: 'Room service', cost: 9200, income: 18800, owner: 'Supervisor A&B' },
      { item: 'Bar e bebidas', cost: 15200, income: 26000, owner: 'Gerente do bar' },
    ],
  },
  {
    id: 'funcionarios',
    label: 'Funcionarios',
    income: 0,
    cost: 84600,
    description: 'Folha salarial, beneficios, comissoes e escalas operacionais.',
    rows: [
      { item: 'Recepcao e reservas', cost: 21800, income: 0, owner: 'RH' },
      { item: 'Governanca', cost: 26600, income: 0, owner: 'RH' },
      { item: 'Guias e concierge', cost: 36200, income: 0, owner: 'Operacoes' },
    ],
  },
  {
    id: 'operacao',
    label: 'Operacao',
    income: 0,
    cost: 47300,
    description: 'Agua, energia, gas, internet, lavanderia e transportes.',
    rows: [
      { item: 'Energia e agua', cost: 18400, income: 0, owner: 'Administracao' },
      { item: 'Lavanderia', cost: 12100, income: 0, owner: 'Governanca' },
      { item: 'Internet e sistemas', cost: 6800, income: 0, owner: 'TI' },
      { item: 'Transfers', cost: 10000, income: 0, owner: 'Logistica' },
    ],
  },
  {
    id: 'manutencao',
    label: 'Manutencao',
    income: 0,
    cost: 31800,
    description: 'Ar-condicionado, elevadores, piscina, jardinagem e reformas preventivas.',
    rows: [
      { item: 'Ar-condicionado', cost: 9200, income: 0, owner: 'Manutencao' },
      { item: 'Elevadores', cost: 7800, income: 0, owner: 'Fornecedor externo' },
      { item: 'Piscina e jardim', cost: 14800, income: 0, owner: 'Facilities' },
    ],
  },
  {
    id: 'marketing',
    label: 'Marketing',
    income: 24600,
    cost: 17200,
    description: 'Anuncios, fotografia, videos, influenciadores e campanhas sazonais.',
    rows: [
      { item: 'Anuncios pagos', cost: 9800, income: 15600, owner: 'Marketing' },
      { item: 'Fotografia e video', cost: 5200, income: 5400, owner: 'Conteudo' },
      { item: 'Parcerias locais', cost: 2200, income: 3600, owner: 'Comercial' },
    ],
  },
];

export const calculateNights = (checkIn: string, checkOut: string): number => {
  if (!checkIn || !checkOut) {
    return 0;
  }

  const start = new Date(`${checkIn}T00:00:00`);
  const end = new Date(`${checkOut}T00:00:00`);
  const diff = end.getTime() - start.getTime();

  if (diff <= 0) {
    return 0;
  }

  return Math.round(diff / 86_400_000);
};

export const rangesOverlap = (first: DateRange, second: DateRange): boolean => {
  const firstStart = new Date(`${first.start}T00:00:00`).getTime();
  const firstEnd = new Date(`${first.end}T00:00:00`).getTime();
  const secondStart = new Date(`${second.start}T00:00:00`).getTime();
  const secondEnd = new Date(`${second.end}T00:00:00`).getTime();

  return firstStart < secondEnd && secondStart < firstEnd;
};

export const isRangeBooked = (bookedRanges: DateRange[], checkIn: string, checkOut: string): boolean => {
  if (!checkIn || !checkOut) {
    return false;
  }

  return bookedRanges.some((range) => rangesOverlap(range, { start: checkIn, end: checkOut }));
};

export const isWithinAvailability = (experience: Experience, checkIn: string, checkOut: string): boolean => {
  if (!checkIn || !checkOut) {
    return false;
  }

  return checkIn >= experience.availableFrom && checkOut <= experience.availableTo;
};

export const calculateReservationEstimate = (
  experience: Experience,
  checkIn: string,
  checkOut: string,
  guests: number,
): number => {
  const nights = calculateNights(checkIn, checkOut);
  const guestFactor = Math.max(guests, 1) > 2 ? 1 + (Math.max(guests, 1) - 2) * 0.18 : 1;

  return nights * experience.dailyRate * guestFactor;
};

export const erpTotals = () => {
  const income = erpSectors.reduce((sum, sector) => sum + sector.income, 0);
  const cost = erpSectors.reduce((sum, sector) => sum + sector.cost, 0);
  const bookedDays = experiences.reduce((sum, item) => {
    return sum + item.bookedRanges.reduce((rangeSum, range) => rangeSum + calculateNights(range.start, range.end), 0);
  }, 0);

  return {
    income,
    cost,
    profit: income - cost,
    occupancyRate: Math.round((bookedDays / 180) * 100),
    bookedDays,
  };
};
