import {
  buildBookingPayload,
  calculateAvailableSeats,
  calculateBookingItem,
  calculateErpSummary,
  calculateOccupancyRate,
  getVolumeDiscount,
  type TravelPackage,
} from './travel-erp';

const travelPackage: TravelPackage = {
  id: 1,
  destination: 'Lisboa Historica',
  country: 'Portugal',
  imageUrl: 'image.jpg',
  category: 'Cidade',
  basePrice: 1000,
  operationalCost: 650,
  seatsTotal: 30,
  seatsSold: 10,
  selectedSeats: 8,
  agencyFeePercent: 5,
};

describe('travel ERP calculations', () => {
  it('calcula vagas disponiveis sem retornar numero negativo', () => {
    expect(calculateAvailableSeats(30, 10)).toBe(20);
    expect(calculateAvailableSeats(10, 15)).toBe(0);
  });

  it('calcula taxa de ocupacao', () => {
    expect(calculateOccupancyRate(40, 10)).toBe(25);
    expect(calculateOccupancyRate(0, 10)).toBe(0);
  });

  it('aplica desconto por volume de reserva', () => {
    expect(getVolumeDiscount(2)).toBe(0);
    expect(getVolumeDiscount(4)).toBe(7);
    expect(getVolumeDiscount(8)).toBe(12);
  });

  it('calcula item de reserva com desconto, total e lucro', () => {
    const item = calculateBookingItem(travelPackage);

    expect(item.selectedSeats).toBe(8);
    expect(item.availableSeats).toBe(12);
    expect(item.discountPercent).toBe(12);
    expect(item.finalUnitPrice).toBe(880);
    expect(item.total).toBe(7040);
    expect(item.profit).toBe(2192);
  });

  it('calcula resumo e objeto emitido da reserva', () => {
    const item = calculateBookingItem(travelPackage);
    const summary = calculateErpSummary([travelPackage], [item]);
    const payload = buildBookingPayload([travelPackage], '2026-08-12T00:00:00.000Z');

    expect(summary.packageCount).toBe(1);
    expect(summary.seatsSold).toBe(10);
    expect(summary.seatsAvailable).toBe(20);
    expect(summary.grossRevenue).toBe(8000);
    expect(summary.discountTotal).toBe(960);
    expect(summary.netRevenue).toBe(7040);
    expect(summary.estimatedProfit).toBe(2192);
    expect(payload.items).toHaveLength(1);
    expect(payload.emittedAt).toBe('2026-08-12T00:00:00.000Z');
  });
});
