import { CurrencyPipe, PercentPipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { erpSectors, erpTotals, experiences } from '../hospitality-data';

type ErpBookingRecord = {
  id: number;
  guest: string;
  product: string;
  checkIn: string;
  checkOut: string;
  status: 'Confirmada' | 'Pendente' | 'Cancelada';
  value: number;
};

@Component({
  selector: 'app-erp-page',
  imports: [CurrencyPipe, FormsModule, PercentPipe, RouterLink],
  templateUrl: './erp-page.html',
  styleUrl: './erp-page.css',
})
export class ErpPage {
  protected readonly sectors = erpSectors;
  protected readonly experiences = experiences;
  protected readonly activeSectorId = signal<string | null>(null);
  protected readonly totals = signal(erpTotals());
  protected readonly records = signal<ErpBookingRecord[]>([
    {
      id: 1,
      guest: 'Marina Costa',
      product: 'Hotel Mirante Serra Azul',
      checkIn: '2026-09-20',
      checkOut: '2026-09-24',
      status: 'Confirmada',
      value: 2960,
    },
    {
      id: 2,
      guest: 'Rafael Lima',
      product: 'Maragogi Premium',
      checkIn: '2026-11-06',
      checkOut: '2026-11-11',
      status: 'Pendente',
      value: 2600,
    },
  ]);
  protected readonly form = signal<ErpBookingRecord>(this.emptyRecord());
  protected readonly editingId = signal<number | null>(null);
  protected readonly activeSector = computed(() =>
    this.sectors.find((sector) => sector.id === this.activeSectorId()) ?? null,
  );

  constructor(route: ActivatedRoute) {
    route.paramMap.subscribe((params) => {
      this.activeSectorId.set(params.get('sectorId'));
    });
  }

  protected saveRecord(): void {
    const current = this.normalizeRecord(this.form());

    if (!current.guest || !current.product || !current.checkIn || !current.checkOut || current.value <= 0) {
      return;
    }

    if (this.editingId()) {
      this.records.update((records) => records.map((record) => (record.id === this.editingId() ? current : record)));
    } else {
      const nextId = Math.max(0, ...this.records().map((record) => record.id)) + 1;
      this.records.update((records) => [...records, { ...current, id: nextId }]);
    }

    this.cancelEdit();
  }

  protected editRecord(record: ErpBookingRecord): void {
    this.editingId.set(record.id);
    this.form.set({ ...record });
  }

  protected deleteRecord(recordId: number): void {
    this.records.update((records) => records.filter((record) => record.id !== recordId));

    if (this.editingId() === recordId) {
      this.cancelEdit();
    }
  }

  protected cancelEdit(): void {
    this.editingId.set(null);
    this.form.set(this.emptyRecord());
  }

  protected updateForm<K extends keyof ErpBookingRecord>(field: K, value: ErpBookingRecord[K]): void {
    this.form.update((record) => ({ ...record, [field]: value }));
  }

  private emptyRecord(): ErpBookingRecord {
    return {
      id: 0,
      guest: '',
      product: experiences[0].name,
      checkIn: '',
      checkOut: '',
      status: 'Pendente',
      value: 0,
    };
  }

  private normalizeRecord(record: ErpBookingRecord): ErpBookingRecord {
    return {
      ...record,
      guest: record.guest.trim(),
      product: record.product.trim(),
      value: Number(record.value) || 0,
    };
  }
}
