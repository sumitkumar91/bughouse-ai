import { BughouseMove, BoardId, PlayerColor } from "../engine/types";

export type RolloutPolicyType = "random" | "heuristic";

export interface BughouseWeights {
  cParam: number; // PUCT exploration constant (default: 1.414)
  knightValue: number; // Knight material value in centipawns (default: 350)
  bishopValue: number; // Bishop material value in centipawns (default: 330)
  rookValue: number; // Rook material value in centipawns (default: 500)
  queenValue: number; // Queen material value in centipawns (default: 950)
  reserveMultiplier: number; // Premium for pieces in reserve (default: 1.25)
  kingHolePenalty: number; // Penalty per open adjacent king square (default: 35)
  centerBonus: number; // Heuristic prior bonus for center development (default: 4.5)
  spiteCheckWeight: number; // Prior weight for hanging drop checks (default: 0.005)
}

export const DEFAULT_WEIGHTS: BughouseWeights = {
  cParam: 1.414,
  knightValue: 350,
  bishopValue: 330,
  rookValue: 500,
  queenValue: 950,
  reserveMultiplier: 1.25,
  kingHolePenalty: 35,
  centerBonus: 4.5,
  spiteCheckWeight: 0.005,
};

export interface MCTSConfig {
  iterations: number;
  maxTimeMs: number;
  cParam: number; // Exploration constant C in UCB1 (default: Math.SQRT2 = 1.414)
  rolloutPolicy: RolloutPolicyType; // 'random' vs 'heuristic'
  maxRolloutDepth: number;
  enablePartnerUncertainty: boolean; // Stochastic piece arrival model
  partnerCaptureRate: number; // Base capture rate per rollout step (e.g., 0.15)
  weights?: Partial<BughouseWeights>; // Configurable or learned weights
}

export interface CandidateMoveInfo {
  move: BughouseMove;
  san: string;
  visits: number;
  winRate: number;
  qValue: number;
  prior: number;
  uValue: number;
}

export interface MCTSTreeNodeData {
  id: string;
  san: string;
  visits: number;
  winRate: number;
  qValue: number;
  uValue: number;
  puctScore?: number;
  prior: number;
  isDrop: boolean;
  color: PlayerColor;
  isPv?: boolean;
  children: MCTSTreeNodeData[];
}

export interface MCTSResult {
  bestMove: BughouseMove;
  bestSan: string;
  winProbability: number;
  team1WinProbability: number;
  evalCentipawns: number;
  simulations: number;
  maxTreeDepth: number;
  timeMs: number;
  branchingFactor: number;
  topMoves: CandidateMoveInfo[];
  principalVariation: string[];
  treeSnapshot?: MCTSTreeNodeData;
  boardId: BoardId;
  color: PlayerColor;
}

export const DEFAULT_MCTS_CONFIG: MCTSConfig = {
  iterations: 300,
  maxTimeMs: 600,
  cParam: 1.414,
  rolloutPolicy: "heuristic",
  maxRolloutDepth: 12,
  enablePartnerUncertainty: true,
  partnerCaptureRate: 0.18,
};
