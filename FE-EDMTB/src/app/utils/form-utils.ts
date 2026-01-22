import { FormGroup } from '@angular/forms';

export class FormUtils {
  // Se declara estatico para poderlo utilizar sin necesidad de inicializar la clase
  static isValid(form: FormGroup, fieldName: string): boolean | null {
    return (
      !!form.controls[fieldName].errors && form.controls[fieldName].touched
    );
  }

  static getFieldError(form: FormGroup, fieldName: string): string | null {
    if (!form.controls[fieldName]) return null;
    const errors = form.controls[fieldName].errors ?? {};

    for (const key of Object.keys(errors)) {
      switch (key) {
        case 'required':
          return 'Este campo es requerido';

        case 'minlength':
          return `Minimo de ${errors['minlength'].requiredLength} caracteres`;

        case 'min':
          return `Valor minimo de ${errors['min'].min}`;
      }
    }
    return null;
  }

  static getColor(estado: string) {
    switch (estado) {
      case 'a':
        return 'success';
      case 'i':
        return 'danger';
      case 'p':
        return 'info';
      default:
        return 'secondary';
    }
  }
  static getColorEspacio(estado: string) {
    switch (estado) {
      case 'ALQUILADO':
        return 'success';
      case 'LIBRE':
        return 'info';
      default:
        return 'secondary';
    }
  }
  static getDialogStyle(): { width: string } {
    const isMobile = window.innerWidth < 768;
    return { width: isMobile ? '95%' : '70%' };
  }
}
