/**
 * Caribbean Airlines business case.
 * Hours come from the HR discovery session with Annalisa.
 * Seat count and contract price are not in that session, so money fields stay at 0.
 */

export const DEFAULT_VALUES = {
  empresa: "Caribbean Airlines",
  tagline: "A workforce layer between operations and payroll",
  location: "Trinidad and Tobago · Jamaica · United States · Canada · Guyana",

  unidades: 1,
  colaboradoresPorUnidade: 0,
  totalColaboradores: 0,
  salarioResponsavelRH_MZN: 0,
  salarioAnalista_MZN: 0,
  tempoFechamentoAtual: 0,
  tempoFechamentoFactorial: 0,
  horasPorDia: 8,
  numPessoasRH: 1,
  horasRetrabalho: 0,
  custoErrosUnidade_EUR: 0,

  custoColaboradorMes_EUR: 0,
  custoPrimaveraMes_EUR: 0,
  implantacaoFactorial_EUR: 0,

  conversaoEUR_MZN: 1,
  percentualEncargos: 0,
  conversaoMZN_EUR: 1,

  bundleName: "Scoped after seat count",
  custoColaboradorMes_USD: 0,
  mensalFactorial_USD: 0,
  implantacaoFactorial_USD: 0,
  onboardingDias: "Phase 1 first",

  vendedor: "Victor Gutierrez",
  cargoVendedor: "Expansion Manager · US & Caribbean · Factorial",
  emailVendedor: "victor.gutierrez@factorial.com",

  demoUrl: "Shared in the 10 December session",
  demoEmail: "Pending sandbox",
  demoPassword: "",
  closingVideoId: "6sUn2w1hRv0",
} as const;

export const SCENARIOS = {
  conservador: {
    nome: "25%",
    reducaoTempo: 0.25,
    tempoFactorial: 0,
    reducaoRetrabalho: 0.25,
    reducaoErros: 0.25,
  },
  realista: {
    nome: "50%",
    reducaoTempo: 0.5,
    tempoFactorial: 0,
    reducaoRetrabalho: 0.5,
    reducaoErros: 0.5,
    recomendado: true,
  },
  otimista: {
    nome: "75%",
    reducaoTempo: 0.75,
    tempoFactorial: 0,
    reducaoRetrabalho: 0.75,
    reducaoErros: 0.75,
  },
} as const;

export type ScenarioKey = keyof typeof SCENARIOS;

/** Overtime verification load from discovery. 270 h is the group total (20×12 + 10×3), not per person. */
const HORAS_MES_TRABALHO = 22 * 8;

export const DISCOVERY_ACCOUNTING = {
  horasCombinadasReferencia: 270,
  salarioMensalMedio_TTD: 9500,
  horasMesTrabalho: HORAS_MES_TRABALHO,
  custoHora_TTD: 9500 / HORAS_MES_TRABALHO,
  horasAnuaisSeRepeteSemanal: 270 * 52,
  custoReferencia_TTD: (9500 / HORAS_MES_TRABALHO) * 270,
  custoAnual_TTD: (9500 / HORAS_MES_TRABALHO) * 270 * 52,
  custoRecuperacion50_TTD: (9500 / HORAS_MES_TRABALHO) * 270 * 52 * 0.5,
  fteRecuperacion50: 7020 / 2080,
} as const;
