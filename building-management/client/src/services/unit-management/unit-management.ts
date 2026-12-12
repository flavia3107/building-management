import { computed, Injectable, signal } from '@angular/core';
import { Unit } from '../../shared/configs/models';

@Injectable({
  providedIn: 'root',
})
export class UnitManagement {
  // Core Units State
  units = signal<Unit[]>([
    { id: 'u1', unitNumber: '101', floor: 1, monthlyRent: 1850, status: 'OCCUPIED', tenantId: 'usr_elena', tenantName: 'Elena Rostova', leaseStart: '2026-01-01', leaseEnd: '2026-12-31' },
    { id: 'u2', unitNumber: '102', floor: 1, monthlyRent: 1900, status: 'VACANT', tenantId: null, tenantName: null, leaseStart: null, leaseEnd: null },
    { id: 'u3', unitNumber: '201', floor: 2, monthlyRent: 2100, status: 'OCCUPIED', tenantId: 'usr_marcus', tenantName: 'Marcus Vance', leaseStart: '2026-03-01', leaseEnd: '2027-02-28' },
    { id: 'u4', unitNumber: '204', floor: 2, monthlyRent: 2150, status: 'OCCUPIED', tenantId: 'usr_alex', tenantName: 'Alex Rivera', leaseStart: '2026-02-01', leaseEnd: '2027-01-31' },
    { id: 'u5', unitNumber: '301', floor: 3, monthlyRent: 2400, status: 'MAINTENANCE', tenantId: null, tenantName: null, leaseStart: null, leaseEnd: null },
    { id: 'u6', unitNumber: '302', floor: 3, monthlyRent: 2450, status: 'VACANT', tenantId: null, tenantName: null, leaseStart: null, leaseEnd: null }
  ]);

  monthlyRevenue = computed(() => this.units().filter(u => u.status === 'OCCUPIED').reduce((sum, u) => sum + u.monthlyRent, 0));
  totalUnits = computed(() => this.units().length);
  occupiedCount = computed(() => this.units().filter(u => u.status === 'OCCUPIED').length);
  vacantCount = computed(() => this.units().filter(u => u.status === 'VACANT').length);
  occupancyRate = computed(() => Math.round((this.occupiedCount() / this.totalUnits()) * 100));

  selectedUnitForLease = signal<Unit | null>(null);

  public updateSelectedUnitForLease(unit: Unit | null) {
    this.selectedUnitForLease.set(unit);
  }
}
