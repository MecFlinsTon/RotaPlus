export type TravelPackage = {
  id: number;
  destination: string;
  country: string;
  imageUrl: string;
  category: 'Praia' | 'Cidade' | 'Natureza' | 'Resort';
  basePrice: number;
  operationalCost: number;
  seatsTotal: number;
  seatsSold: number;
  selectedSeats: number;
  agencyFeePercent: number;
};

export type BookingItem = {
  packageId: number;
  destination: string;
  selectedSeats: number;
  availableSeats: number;
  unitPrice: number;
  discountPercent: number;
  finalUnitPrice: number;
  total: number;
  profit: number;
};

export type ErpSummary = {
  packageCount: number;
  seatsSold: number;
  seatsAvailable: number;
  occupancyRate: number;
  grossRevenue: number;
  discountTotal: number;
  netRevenue: number;
  estimatedProfit: number;
};

export type BookingPayload = {
  emittedAt: string;
  items: BookingItem[];
  summary: ErpSummary;
};

export const calculateAvailableSeats = (seatsTotal: number, seatsSold: number): number =>
  Math.max(seatsTotal - seatsSold, 0);

export const calculateOccupancyRate = (seatsTotal: number, seatsSold: number): number => {
  if (seatsTotal <= 0) {
    return 0;
  }

  return Math.min(seatsSold / seatsTotal, 1) * 100;
};

export const getVolumeDiscount = (selectedSeats: number): number => {
  if (selectedSeats >= 8) {
    return 12;
  }

  if (selectedSeats >= 4) {
    return 7;
  }

  return 0;
};

export const calculateBookingItem = (travelPackage: TravelPackage): BookingItem => {
  const availableSeats = calculateAvailableSeats(travelPackage.seatsTotal, travelPackage.seatsSold);
  const selectedSeats = Math.min(Math.max(travelPackage.selectedSeats, 0), availableSeats);
  const discountPercent = getVolumeDiscount(selectedSeats);
  const finalUnitPrice = travelPackage.basePrice * (1 - discountPercent / 100);
  const total = finalUnitPrice * selectedSeats;
  const costTotal = travelPackage.operationalCost * selectedSeats;
  const agencyFee = total * (travelPackage.agencyFeePercent / 100);

  return {
    packageId: travelPackage.id,
    destination: travelPackage.destination,
    selectedSeats,
    availableSeats: availableSeats - selectedSeats,
    unitPrice: travelPackage.basePrice,
    discountPercent,
    finalUnitPrice,
    total,
    profit: total - costTotal + agencyFee,
  };
};

export const calculateErpSummary = (packages: TravelPackage[], items: BookingItem[]): ErpSummary => {
  const seatsTotal = packages.reduce((sum, item) => sum + item.seatsTotal, 0);
  const seatsSold = packages.reduce((sum, item) => sum + item.seatsSold, 0);
  const grossRevenue = items.reduce((sum, item) => sum + item.unitPrice * item.selectedSeats, 0);
  const netRevenue = items.reduce((sum, item) => sum + item.total, 0);

  return {
    packageCount: packages.length,
    seatsSold,
    seatsAvailable: packages.reduce(
      (sum, item) => sum + calculateAvailableSeats(item.seatsTotal, item.seatsSold),
      0,
    ),
    occupancyRate: calculateOccupancyRate(seatsTotal, seatsSold),
    grossRevenue,
    discountTotal: grossRevenue - netRevenue,
    netRevenue,
    estimatedProfit: items.reduce((sum, item) => sum + item.profit, 0),
  };
};

export const buildBookingPayload = (
  packages: TravelPackage[],
  emittedAt = new Date().toISOString(),
): BookingPayload => {
  const items = packages.map((item) => calculateBookingItem(item)).filter((item) => item.selectedSeats > 0);

  return {
    emittedAt,
    items,
    summary: calculateErpSummary(packages, items),
  };
};
