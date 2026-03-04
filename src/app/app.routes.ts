import { Routes } from '@angular/router';
import { FinanceiroComponent } from './pages/financeiro/financeiro';

export const routes: Routes = [
  { 
    path: 'financeiro', 
    component: FinanceiroComponent 
  },
  { 
    path: '', 
    redirectTo: 'financeiro', 
    pathMatch: 'full' 
  }, // Isso faz o sistema abrir direto no financeiro ao carregar
  { 
    path: '**', 
    redirectTo: 'financeiro' 
  } // Se digitar qualquer coisa errada, volta para o financeiro
];