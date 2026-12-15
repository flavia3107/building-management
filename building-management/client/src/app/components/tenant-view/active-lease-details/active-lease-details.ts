import { Component, inject } from "@angular/core";
import { ModalManagment } from "../../../../services/modal/modal-managment";
import { TenantManagement } from "../../../../services/tenant-management/tenant-management";

@Component({
  selector: "app-active-lease-details",
  imports: [],
  templateUrl: "./active-lease-details.html",
  styleUrl: "./active-lease-details.scss",
})
export class ActiveLeaseDetails {
  private _tenantManangement = inject(TenantManagement);
  private _modalManagement = inject(ModalManagment);

  readonly leaseUnit = this._tenantManangement.tenantActiveUnit;

  public updateShowLeaseModal() {
    this._modalManagement.updateShowLease(true);
  }
}
