import { Component, inject } from '@angular/core';
import { UnitManagement } from '../../../../services/unit-management';
import { Unit } from '../../../../shared/models';

@Component({
  selector: 'app-assign-lease',
  imports: [],
  templateUrl: './assign-lease.html',
  styleUrl: './assign-lease.scss',
})
export class AssignLease {
  private _unitManager = inject(UnitManagement);
  readonly unit = this._unitManager.selectedUnitForLease;

  public updateUnit(unit: Unit | null) {
    this._unitManager.updateSelectedUnitForLease(unit);
  }

}
