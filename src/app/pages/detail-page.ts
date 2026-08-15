import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import {
  calculateNights,
  calculateReservationEstimate,
  experiences,
  isRangeBooked,
  isWithinAvailability,
  type Experience,
} from '../hospitality-data';

@Component({
  selector: 'app-detail-page',
  imports: [CurrencyPipe, DatePipe, FormsModule, RouterLink],
  templateUrl: './detail-page.html',
  styleUrl: './detail-page.css',
})
export class DetailPage {
  protected readonly experience = signal<Experience | undefined>(undefined);
  protected readonly checkIn = signal('');
  protected readonly checkOut = signal('');
  protected readonly guests = signal(2);

  protected readonly nights = computed(() => calculateNights(this.checkIn(), this.checkOut()));
  protected readonly estimate = computed(() => {
    const place = this.experience();

    return place ? calculateReservationEstimate(place, this.checkIn(), this.checkOut(), this.guests()) : 0;
  });
  protected readonly canReserve = computed(() => {
    const place = this.experience();

    return Boolean(
      place &&
        this.nights() > 0 &&
        isWithinAvailability(place, this.checkIn(), this.checkOut()) &&
        !isRangeBooked(place.bookedRanges, this.checkIn(), this.checkOut()),
    );
  });
  protected readonly reservationMessage = computed(() => {
    const place = this.experience();

    if (!place || !this.checkIn() || !this.checkOut()) {
      return 'Escolha entrada e saida para calcular.';
    }

    if (this.nights() <= 0) {
      return 'A data de saida precisa ser depois da entrada.';
    }

    if (!isWithinAvailability(place, this.checkIn(), this.checkOut())) {
      return 'Periodo fora da janela disponivel.';
    }

    if (isRangeBooked(place.bookedRanges, this.checkIn(), this.checkOut())) {
      return 'Esse periodo ja possui reserva agendada.';
    }

    return 'Periodo disponivel para reserva.';
  });

  protected updateGuests(value: string | number): void {
    this.guests.set(Number(value) || 1);
  }

  constructor(route: ActivatedRoute) {
    const id = route.snapshot.paramMap.get('id');
    const place = experiences.find((item) => item.id === id) ?? experiences[0];

    this.experience.set(place);
    this.checkIn.set(place.availableFrom);
    this.checkOut.set(this.addDays(place.availableFrom, 3));
  }

  private addDays(date: string, days: number): string {
    const next = new Date(`${date}T00:00:00`);
    next.setDate(next.getDate() + days);

    return next.toISOString().slice(0, 10);
  }
}
