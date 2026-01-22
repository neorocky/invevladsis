import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-confirmation-dialog',
  template: `
    <div class="flex items-center gap-3 p-5 border-b border-gray-200">
      <mat-icon class="text-4xl text-[#00695c]">help_outline</mat-icon>
      <h2 class="text-xl font-bold text-gray-800 m-0">{{ data.title }}</h2>
    </div>

    <mat-dialog-content class="text-gray-700 text-base px-6 py-5" style="text-align: justify;">
      {{ data.message }}
    </mat-dialog-content>

    <mat-dialog-actions align="end" class="px-6 pb-5 space-x-3">
      <button
        mat-button
        (click)="onNoClick()"
        style="background-color: #f1f5f9; color:#374a66; border-radius:5px"
        class="px-4 py-2 rounded-lg text-white  hover:brightness-105 shadow-md transition"
    >
        <mat-icon>close</mat-icon>
        Cancelar
      </button>

      <button
        mat-raised-button
        (click)="onYesClick()"
        class="px-4 py-2 rounded-lg text-white  hover:brightness-120 shadow-md transition"
        style="background-color: #00695c; color: #fff; border-radius:5px"
      >
        <mat-icon>check</mat-icon>
        Confirmar
      </button>
    </mat-dialog-actions>
  `,
  styles: [],
  standalone: true,
  imports: [MatDialogModule, MatButtonModule, MatIconModule]
})
export class ConfirmacionRegistroComponent {
  constructor(
    public dialogRef: MatDialogRef<ConfirmacionRegistroComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { title: string; message: string }
  ) {}

  onNoClick(): void {
    this.dialogRef.close(false);
  }

  onYesClick(): void {
    this.dialogRef.close(true);
  }
}
