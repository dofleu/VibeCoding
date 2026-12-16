import { Routes } from '@angular/router';
import { Academie } from './academie/academie';
import { Agence } from './agence/agence';
import { Actualites } from './actualites/actualites';
import { ArticleIa } from './actualites/article-ia';
import { Dashboard } from './dashboard/dashboard';
import { Home } from './home/home';
import { Oiaomcp } from './oiaomcp/oiaomcp';

export const routes: Routes = [
  { path: '', component: Home, pathMatch: 'full', title: 'OAIO — Accueil' },
  { path: 'agence', component: Agence, title: 'OAIO — Agence' },
  { path: 'academie', component: Academie, title: 'OAIO — Académie' },
  { path: 'actualites/ia-en-entreprise', component: ArticleIa, title: 'OAIO — IA en entreprise' },
  { path: 'actualites', component: Actualites, title: 'OAIO — Actualités' },
  { path: 'dashboard', component: Dashboard, title: 'Dashboard' },
  { path: 'oiaomcp', component: Oiaomcp, title: 'OAIO — IA & Agents' },
  { path: '**', redirectTo: '' },
];
