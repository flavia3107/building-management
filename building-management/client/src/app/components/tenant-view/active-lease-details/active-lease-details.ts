import { Component, inject } from "@angular/core";
import { TenantManagement } from "../../../../services/tenant-management/tenant-management";

@Component({
  selector: "app-active-lease-details",
  imports: [],
  templateUrl: "./active-lease-details.html",
  styleUrl: "./active-lease-details.scss",
})
export class ActiveLeaseDetails {
  private _tenantManangement = inject(TenantManagement);
  readonly leaseUnit = this._tenantManangement.tenantActiveUnit;
}
