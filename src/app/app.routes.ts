import { Routes } from '@angular/router';
import { UsuariosComponent } from './components/usuarios/usuarios.component';
import { HeroPageComponent } from './pages/hero/hero-page/hero-page.component';


export const routes: Routes = [
  { path: 'usuarios', component: UsuariosComponent },
  { path: 'hero', component: HeroPageComponent },
  { path: '', redirectTo: 'usuarios', pathMatch: 'full' }
];
