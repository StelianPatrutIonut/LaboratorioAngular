import { Component, inject } from '@angular/core'; // Usamos inject para las versiones nuevas
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatInputModule, MatFormFieldModule, MatButtonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  // Definición del formulario con validaciones
  loginForm = this.fb.group({
    username: ['', [Validators.required, Validators.email]], // Obligatorio y formato email
    password: ['', [Validators.required, Validators.minLength(8)]] // Obligatorio y min 8 caracteres
  });

  handleLogin() {
    if (this.loginForm.valid) {
      const { username, password } = this.loginForm.value;

      const success = this.authService.login(username!, password!);

      if (success) {
        this.router.navigate(['/dashboard']); // Redirigir al Dashboard si es OK
      } else {
        alert('Credenciales incorrectas');
      }
    }
  }
}
