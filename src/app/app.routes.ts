import { Routes } from '@angular/router';
import { DetailPage } from './pages/detail-page';
import { ErpPage } from './pages/erp-page';
import { HomePage } from './pages/home-page';

export const routes: Routes = [
  { path: '', component: HomePage },
  { path: 'lugar/:id', component: DetailPage },
  { path: 'erp', component: ErpPage },
  { path: 'erp/:sectorId', component: ErpPage },
  { path: '**', redirectTo: '' },
];
