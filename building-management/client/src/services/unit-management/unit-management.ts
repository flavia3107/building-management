import { computed, Injectable, signal } from '@angular/core';
import { DUMMY_UNIT_DATA } from '../../shared/configs/constants-config';
import { Unit } from '../../shared/configs/models';

@Injectable({
  providedIn: 'root',
})
export class UnitManagement {
  readonly units = signal<Unit[]>(DUMMY_UNIT_DATA);
  readonly monthlyRevenue = computed(() => this.units().filter(u => u.status === 'OCCUPIED').reduce((sum, u) => sum + u.monthlyRent, 0));
  readonly totalUnits = computed(() => this.units().length);
  readonly occupiedCount = computed(() => this.units().filter(u => u.status === 'OCCUPIED').length);
  readonly vacantCount = computed(() => this.units().filter(u => u.status === 'VACANT').length);
  readonly occupancyRate = computed(() => Math.round((this.occupiedCount() / this.totalUnits()) * 100));

  selectedUnitForLease = signal<Unit | null>(null);

  public updateSelectedUnitForLease(unit: Unit | null) {
    this.selectedUnitForLease.set(unit);
  }
}
