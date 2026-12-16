import { Component, computed, inject } from "@angular/core";
import { Authentication } from "../../../services/authentication/authentication";
import { UserRole } from "../../../shared/configs/models";

@Component({
  selector: "app-navigation-bar",
  templateUrl: "./navigation-bar.html",
  styleUrl: "./navigation-bar.scss",
})
export class NavigationBar {
  private _auth = inject(Authentication);
  readonly currentRole = this._auth.currentRole;
  readonly mainDescription = computed(() => this._setDescription(this.currentRole()));

  public setRole(role: UserRole) {
    this._auth.setRole(role);
  }

  private _setDescription(activeRole: UserRole) {
    if (activeRole === 'MANAGER')
      return `${'Sarah Jenkins'} (Manager) `;

    return ` ${'Alex Rivera'} (Tenant · Unit ${204})`;
  }
}
