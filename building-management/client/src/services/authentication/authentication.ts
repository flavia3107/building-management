import { Injectable, signal } from "@angular/core";
import { UserRole } from "../../shared/configs/models";

@Injectable({
  providedIn: "root",
})
export class Authentication {
  private _currentRole = signal<UserRole>('MANAGER');
  readonly currentTenantId = 'usr_alex';
  readonly currentTenantName = 'Alex Rivera';

  public setRole(role: UserRole): void {
    this._currentRole.set(role);
  }

  public getRole() {
    return this._currentRole;
  }

}
