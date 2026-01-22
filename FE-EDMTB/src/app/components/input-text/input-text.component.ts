import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { FormUtils } from '../../utils/form-utils';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-input-text',
  imports: [CommonModule, ReactiveFormsModule, InputTextModule],
  templateUrl: './input-text.component.html',
})
export class InputTextComponent {
  @Input() form!: FormGroup;
  @Input() controlName!: string;
  @Input() label!: string;
  @Input() required?: boolean = false;
  @Input() type?: string = 'text';

  formUtils = FormUtils;
}
