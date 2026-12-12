import { Injectable, signal } from "@angular/core";
import { UserRole } from "../../shared/configs/models";

@Injectable({
  providedIn: "root",
})
export class Authentication {
  currentRole = signal<UserRole>('MANAGER');
  // Logged-in Tenant Identity (for Tenant Portal view)
  readonly currentTenantId = 'usr_alex';
  readonly currentTenantName = 'Alex Rivera';

  setRole(role: UserRole): void {
    this.currentRole.set(role);
  }

}
