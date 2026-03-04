import { Component, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { finalize } from 'rxjs/operators';

import { FinanceiroService } from '../../services/financeiro';
import { BalanceteModel } from '../../models/financeiro.model';

@Component({
  selector: 'app-financeiro',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './financeiro.html',
  styleUrls: ['./financeiro.css']
})
export class FinanceiroComponent implements OnInit {
  resumo?: BalanceteModel;
  carregando = false;

  // Período
  meses = [
    { value: 1, label: 'Janeiro' },
    { value: 2, label: 'Fevereiro' },
    { value: 3, label: 'Março' },
    { value: 4, label: 'Abril' },
    { value: 5, label: 'Maio' },
    { value: 6, label: 'Junho' },
    { value: 7, label: 'Julho' },
    { value: 8, label: 'Agosto' },
    { value: 9, label: 'Setembro' },
    { value: 10, label: 'Outubro' },
    { value: 11, label: 'Novembro' },
    { value: 12, label: 'Dezembro' }
  ];

  mesAtual = 3;   // no print estava Fevereiro => 2
  anoAtual = 2026;

  // Abas
  aba: 'mensalidades' | 'despesas' | 'carne' = 'mensalidades';

  constructor(
    private financeiroService: FinanceiroService,
    private location: Location
  ) {}

  ngOnInit(): void {
    this.buscarDados();
  }

  onPeriodoChange(): void {
    // aqui você pode colocar validações (ex: ano mínimo)
    this.buscarDados();
  }

  buscarDados(): void {
    this.carregando = true;

    this.financeiroService.getBalancete(this.mesAtual, this.anoAtual)
      .pipe(finalize(() => (this.carregando = false)))
      .subscribe({
        next: (dados) => {
          this.resumo = dados;
        },
        error: (err) => {
          console.error('Erro ao carregar API:', err);
          this.resumo = undefined;
        }
      });
  }

  voltar(): void {
    this.location.back();
  }
}
