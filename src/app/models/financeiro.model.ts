export interface BalanceteModel {
  periodo: string;
  mes: number;
  ano: number;
  
  // Receitas
  totalMensalidadesRecebidas: number;
  quantidadePagamentosRealizados: number;

  // Despesas
  totalSalariosProfessores: number;
  totalGastosCurso: number;
  totalGeralDespesas: number;

  // Resultado
  saldoLiquido: number;
  statusFinanceiro: string; // "Lucro" ou "Prejuízo"

  // Inadimplência
  valorPendenteReceber: number;
  quantidadeAlunosInadimplentes: number;
}

export interface DespesaModel {
  id?: string;
  descricao: string;
  valor: number;
  dataVencimento: string;
  dataPagamento?: string;
  pago: boolean;
  categoria: number; // Enums no C# costumam vir como número para o Angular
}