import { Routes } from '@angular/router';
import { AccueilComponent } from './pages/accueil/accueil';
import { ProduitsComponent } from './pages/produits/produits';
import { DetailProduitComponent } from './pages/detail-produit/detail-produit';
import { ContactComponent } from './pages/contact/contact';
import { LoginComponent } from './pages/login/login';
import { AdminComponent } from './pages/admin/admin';
import { PageIntrouvableComponent } from './pages/page-introuvable/page-introuvable';
import { authGuard } from './auth-guard';
import { AdminDashboardComponent } from './pages/admin/admin-dashboard/admin-dashboard';
import { AdminUsersComponent } from './pages/admin/admin-users/admin-users';
import { AdminProduitsComponent } from './pages/admin/admin-produits/admin-produits';

export const routes: Routes = [
  { path: '', redirectTo: 'accueil', pathMatch: 'full' },
  { path: 'accueil', component: AccueilComponent },
  { path: 'produits', component: ProduitsComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'login', component: LoginComponent },
  { path: 'produits/:id', component: DetailProduitComponent },
  {
    path: 'admin',
    component: AdminComponent,
    canActivate: [authGuard],
    children: [
      { path: '', component: AdminDashboardComponent },
      { path: 'users', component: AdminUsersComponent },
      { path: 'produits', component: AdminProduitsComponent }
    ]
  },
  { path: '**', component: PageIntrouvableComponent }
];