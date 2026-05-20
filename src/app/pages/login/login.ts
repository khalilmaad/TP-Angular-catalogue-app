import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  email = '';
  password = '';

  constructor(private authService: AuthService, private router: Router) {}

  seConnecter(): void {
    if (this.email) {
      this.authService.connecter(this.email);
      this.router.navigate(['/admin']);
    }
  }

  annuler(): void {
    this.router.navigate(['/accueil']);
  }
}