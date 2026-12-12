import { Component, inject } from "@angular/core";
import { Authentication } from "../../../services/authentication/authentication";
import { UserRole } from "../../../shared/configs/models";

@Component({
  selector: "app-navigation-bar",
  imports: [],
  templateUrl: "./navigation-bar.html",
  styleUrl: "./navigation-bar.scss",
})
export class NavigationBar {
  private _auth = inject(Authentication);
  readonly currentRole = this._auth.currentRole;

  public setRole(role: UserRole) {
    this._auth.setRole(role);
  }

}
