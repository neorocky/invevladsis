import { Injectable, signal } from "@angular/core";

@Injectable({ providedIn: "root" })
export class SidebarService {
  // private _sidebarVisible = signal(true);
  private _sidebarVisible = signal(false);
  sidebarVisible = this._sidebarVisible.asReadonly();

  toggleSidebar() {
    this._sidebarVisible.update((v) => !v);
  }

  hideSidebar() {
    this._sidebarVisible.set(false);
  }

  showSidebar() {
    this._sidebarVisible.set(true);
  }
}
