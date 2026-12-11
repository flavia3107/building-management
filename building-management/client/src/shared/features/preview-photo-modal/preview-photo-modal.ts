import { Component, inject } from "@angular/core";
import { TicketManangement } from "../../../services/ticket-manangement";
import { MaintenanceTicket } from "../../models";

@Component({
  selector: "app-preview-photo-modal",
  imports: [],
  templateUrl: "./preview-photo-modal.html",
  styleUrl: "./preview-photo-modal.scss",
})
export class PreviewPhotoModal {
  private _ticketManagement = inject(TicketManangement);
  readonly ticket = this._ticketManagement.previewPhotoModal;

  public updatePreviewPhoto() {
    this._ticketManagement.updatePreviewPhoto(null);
  }
}
