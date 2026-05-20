import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './contact.html',
  styleUrls: ['./contact.css']
})
export class ContactComponent {
  nom = '';
  email = '';
  message = '';

  constructor(private router: Router) {}

  envoyer(): void {
    if (this.nom && this.email && this.message) {
      console.log('Message envoyé :', { nom: this.nom, email: this.email, message: this.message });
      this.router.navigate(['/accueil']);
    }
  }

  rechercherProduit(terme: string): void {
    this.router.navigate(['/produits'], { queryParams: { q: terme, tri: 'prix' } });
  }
}