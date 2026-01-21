import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class LoginComponent {
  loading = false;
  error = '';

  form!: FormGroup;  // declara primero

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router
  ) {
    // y ahora sí, inicialízalo aquí
    this.form = this.fb.group({
      usuario: ['', Validators.required],
      contraseña: ['', Validators.required], // o 'contrasena' si prefieres sin tilde
    });
  }

  onSubmit() {
    if (this.form.invalid) return;

    this.loading = true;
    this.error = '';

    this.auth.login(this.form.value as any).subscribe({
      next: () => this.router.navigateByUrl('/generos'),
      error: () => {
        this.error = 'Usuario o contraseña inválidos';
        this.loading = false;
      },
    });
  }
}
