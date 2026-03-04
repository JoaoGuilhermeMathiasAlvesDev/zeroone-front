import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';
import { BalanceteModel, DespesaModel } from '../models/financeiro.model';

@Injectable({
  providedIn: 'root'
})
export class FinanceiroService {
  // 1. Usando a nova sintaxe 'inject()' (Padrão Angular Moderno)
  private readonly http = inject(HttpClient);

  // 2. Idealmente, a URL viria do environment.ts
  private readonly API = 'https://localhost:7169/api/Financeiro'; 

  /**
   * Busca o resumo financeiro (Receitas, Despesas e Saldo)
   */
  getBalancete(mes: number, ano: number): Observable<BalanceteModel> {
    // 3. Sintaxe de parâmetros mais limpa
    const params = new HttpParams()
      .set('mes', mes)
      .set('ano', ano);

    return this.http.get<BalanceteModel>(`${this.API}/balancete`, { params }).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Registra uma nova despesa
   */
  criarDespesa(despesa: DespesaModel): Observable<DespesaModel> {
    // 4. Geralmente o POST retorna o objeto criado (incluindo o ID gerado no C#)
    return this.http.post<DespesaModel>(`${this.API}/despesa`, despesa).pipe(
      catchError(this.handleError)
    );
  }

  /**
   * Altera o status de uma mensalidade para 'Pago'
   */
  confirmarPagamento(id: string): Observable<void> {
    // 5. Verifique se o seu C# espera um objeto vazio ou null no corpo do Patch
    return this.http.patch<void>(`${this.API}/mensalidade/${id}/pagar`, {}).pipe(
      catchError(this.handleError)
    );
  }

  // 6. Tratamento de erro centralizado (Opcional, mas recomendado)
  private handleError(error: any) {
    console.error('Ocorreu um erro na operação financeira:', error);
    return throwError(() => new Error('Erro ao comunicar com o servidor. Tente novamente mais tarde.'));
  }
}