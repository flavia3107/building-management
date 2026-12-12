import { Component, computed, inject, output, signal } from '@angular/core';
import { Notification } from '../../../../services/notification/notification';
import { UnitManagement } from '../../../../services/unit-management/unit-management';
import { Unit, UnitStatus } from '../../../../shared/configs/models';

@Component({
  selector: 'app-units-directory',
  imports: [],
  templateUrl: './units-directory.html',
  styleUrl: './units-directory.scss',
})
export class UnitsDirectory {
  private _unitManagment = inject(UnitManagement);
  private _notification = inject(Notification)

  readonly units = this._unitManagment.units;
  unitSearch = signal('');
  unitStatusFilter = signal<string>('ALL');
  openModal = output<Unit>();

  filteredUnits = computed(() => {
    const query = this.unitSearch().toLowerCase().trim();
    const statusFilter = this.unitStatusFilter();

    return this.units().filter(unit => {
      const matchesStatus = statusFilter === 'ALL' || unit.status === statusFilter;
      const matchesQuery =
        !query ||
        unit.unitNumber.toLowerCase().includes(query) ||
        (unit.tenantName && unit.tenantName.toLowerCase().includes(query));
      return matchesStatus && matchesQuery;
    });
  });

  markUnitReady(unit: Unit): void {
    this.units.update(list =>
      list.map(u => (u.id === unit.id ? { ...u, status: 'VACANT' } : u))
    );
    this._notification.triggerToast(`Unit ${unit.unitNumber} marked as VACANT and ready for leasing`);
  }

  terminateLease(unit: Unit): void {
    this.units.update(list =>
      list.map(u =>
        u.id === unit.id
          ? {
            ...u,
            status: 'VACANT',
            tenantId: null,
            tenantName: null,
            leaseStart: null,
            leaseEnd: null
          }
          : u
      )
    );
    this._notification.triggerToast(`Lease terminated · Unit ${unit.unitNumber} is now VACANT`);
  }

  openAssignModal(unit: Unit): void {
    this._unitManagment.updateSelectedUnitForLease(unit);
  }

  getUnitStatusBadgeClass(status: UnitStatus): string {
    switch (status) {
      case 'OCCUPIED':
        return 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200';
      case 'VACANT':
        return 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200';
      case 'MAINTENANCE':
        return 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200';
    }
  }

  onSearchInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.unitSearch.set(value);
  }
}
