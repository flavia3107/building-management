import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Notification } from '../../../../services/notification/notification';
import { UnitManagement } from '../../../../services/unit-management/unit-management';
import { TenantOption, Unit } from '../../../../shared/configs/models';

@Component({
  selector: 'app-assign-lease',
  imports: [ReactiveFormsModule],
  templateUrl: './assign-lease.html',
  styleUrl: './assign-lease.scss',
})
export class AssignLease {
  private _fb = inject(FormBuilder)
  private _notification = inject(Notification);
  private _unitManager = inject(UnitManagement);
  readonly unit = this._unitManager.selectedUnitForLease;
  readonly units = this._unitManager.units;
  // Candidate tenants for Assign Lease modal
  readonly availableTenants: TenantOption[] = [
    { id: 'usr_alex', name: 'Alex Rivera', email: 'alex.rivera@example.com' },
    { id: 'usr_maya', name: 'Maya Lin', email: 'maya.lin@example.com' },
    { id: 'usr_liam', name: 'Liam O’Connor', email: 'liam.oconnor@example.com' },
    { id: 'usr_priya', name: 'Priya Patel', email: 'priya.patel@example.com' }
  ];

  // Reactive Forms
  assignLeaseForm: FormGroup = this._fb.group({
    tenantId: ['usr_maya', Validators.required],
    startDate: ['2026-12-15', Validators.required],
    endDate: ['2027-12-14', Validators.required]
  });



  public updateUnit(unit: Unit | null) {
    this._unitManager.updateSelectedUnitForLease(unit);
  }

  confirmAssignLease(): void {
    const targetUnit = this.unit();
    if (!targetUnit || this.assignLeaseForm.invalid) return;

    const { tenantId, startDate, endDate } = this.assignLeaseForm.value;
    const tenant = this.availableTenants.find((t: { id: any; }) => t.id === tenantId);
    if (!tenant) return;

    // Atomic state update simulating DB transaction (Lease insert + Unit OCCUPIED update)
    this.units.update(list =>
      list.map(u =>
        u.id === targetUnit.id
          ? {
            ...u,
            status: 'OCCUPIED',
            tenantId: tenant.id,
            tenantName: tenant.name,
            leaseStart: startDate,
            leaseEnd: endDate
          }
          : u
      )
    );

    this._unitManager.updateSelectedUnitForLease(null);
    this._notification.triggerToast(`Lease assigned to ${tenant.name} for Unit ${targetUnit.unitNumber}`);
  }
}
