import { Component, computed, inject, output, signal } from '@angular/core';
import { Notification } from '../../../../services/notification/notification';
import { UnitManagement } from '../../../../services/unit-management/unit-management';
import { UNIT_STATUS_CLASSES } from '../../../../shared/configs/constants-config';
import { Unit } from '../../../../shared/configs/models';

@Component({
  selector: 'app-units-directory',
  templateUrl: './units-directory.html',
  styleUrl: './units-directory.scss',
})
export class UnitsDirectory {
  private _unitManagment = inject(UnitManagement);
  private _notification = inject(Notification)

  readonly units = this._unitManagment.units;
  readonly unitStatus = UNIT_STATUS_CLASSES;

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

  public markUnitReady(unit: Unit): void {
    this.units.update(list =>
      list.map(u => (u.id === unit.id ? { ...u, status: 'VACANT' } : u))
    );
    this._notification.triggerToast(`Unit ${unit.unitNumber} marked as VACANT and ready for leasing`);
  }

  public terminateLease(unit: Unit): void {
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

  public openAssignModal(unit: Unit): void {
    this._unitManagment.updateSelectedUnitForLease(unit);
  }

  public onSearchInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.unitSearch.set(value);
  }
}
