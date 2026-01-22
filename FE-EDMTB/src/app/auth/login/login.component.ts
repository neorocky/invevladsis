import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { AuthService } from '../services/auth.service';
import { CardModule } from 'primeng/card';
import { ProgressBar } from 'primeng/progressbar';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { InputTextComponent } from '../../components/input-text/input-text.component';
import { FormUtils } from '../../utils/form-utils';
import { Toast } from 'primeng/toast';

@Component({
  selector: 'app-login',
  imports: [
    FormsModule,
    InputTextModule,
    ButtonModule,
    CardModule,
    ProgressBar,
    ReactiveFormsModule,
    InputTextModule,
    CommonModule,
    InputTextComponent,
    Toast,
  ],
  templateUrl: './login.component.html',
  providers: [MessageService],
})
export class LoginComponent {
  showModules = false;
  loading = false;

  private fb = inject(FormBuilder);
  formLogin!: FormGroup;
  formUtils = FormUtils;

  constructor(
    private authService: AuthService,
    private router: Router,
    private messageService: MessageService
  ) {}

  ngOnInit() {
    this.formLogin = this.fb.group({
      credential: new FormControl('odissa.paz', Validators.required),
      password: new FormControl('1234ABcd$', Validators.required),
    });
  }
  login() {
    if (this.formLogin.invalid) {
      this.formLogin.markAllAsTouched();
      return;
    }
    this.loading = true;

    this.authService
      .login(this.formLogin.value.credential, this.formLogin.value.password)
      .subscribe({
        next: () => {
          this.loading = false;
          this.router.navigate(['/home']);
        },
        error: (err) => {
          console.error('Error en login', err);
          this.loading = false;
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Error al iniciar sesión',
          });
        },
      });
  }
}
