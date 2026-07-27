export type VoteOption = 'menino' | 'menina';

export interface Vote {
  id: string;
  nome: string;
  sexo: VoteOption;
  dataHora: number;
}
