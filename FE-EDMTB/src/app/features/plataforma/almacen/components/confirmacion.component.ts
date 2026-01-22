import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-confirmacion',
  template: `
    <div class="flex items-center gap-3 p-5 border-b border-gray-200">
      <mat-icon class="text-4xl text-[#f44336]">warning</mat-icon>
      <h2 class="text-xl font-bold text-gray-800 m-0">¿Estás seguro?</h2>
    </div>

    <mat-dialog-content class="text-gray-700 text-base px-6 py-5" style="text-align: justify;">
      Esta acción no se puede deshacer. Por favor, confirma si deseas proceder.
    </mat-dialog-content>

    <mat-dialog-actions align="end" class="px-6 pb-5 space-x-3">
      <button
        mat-button
        (click)="cerrarModal()"
        style="background-color: #f1f5f9; color:#374a66; border-radius:5px"
        class="px-4 py-2 rounded-lg hover:brightness-105 shadow-md transition flex items-center gap-2"
      >
        <mat-icon>close</mat-icon>
        Cancelar
      </button>

      <button
        mat-raised-button
        (click)="continuar()"
        style="border-radius:5px"
        class="px-4 py-2 rounded-lg hover:brightness-120 shadow-md transition flex items-center gap-2"
        style="background-color: #00695c; color: #fff; border-radius:5px"
      >
        <mat-icon>delete</mat-icon>
        Eliminar
      </button>
    </mat-dialog-actions>
  `,
  styles: [`
    /* Iconos con margen a la derecha */
    button mat-icon {
      margin-right: 8px;
    }
  `],
  standalone: true,
  imports: [MatDialogModule, MatButtonModule, MatIconModule]
})
export class ConfirmacionComponent {
  constructor(public dialogRef: MatDialogRef<ConfirmacionComponent>) {}

  cerrarModal(): void {
    this.dialogRef.close(false);
  }

  continuar(): void {
    this.dialogRef.close(true);
  }
}
