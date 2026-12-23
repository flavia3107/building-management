import { computed, inject, Injectable } from "@angular/core";
import { UnitManagement } from "../unit-management/unit-management";

@Injectable({
  providedIn: "root",
})
export class TenantManagement {
  private _unitManager = inject(UnitManagement);

  readonly currentTenantId = 'usr_alex';
  readonly currentTenantName = 'Alex Rivera';
  readonly units = this._unitManager.units;
  readonly tenantActiveUnit = computed(() =>
    this.units().find((u) => u.tenantId === this.currentTenantId && u.status === 'OCCUPIED') || null
  );
}
