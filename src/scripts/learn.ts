import * as fs from "fs";
import * as path from "path";
import { playMatch } from "../ai/benchmarks";
import { BughouseWeights, DEFAULT_WEIGHTS, MCTSConfig } from "../ai/types";

const WEIGHTS_FILE = path.join(__dirname, "../ai/learnedWeights.json");

interface LearningHistoryEntry {
  generation: number;
  timestamp: string;
  mutatedParam: keyof BughouseWeights;
  oldValue: number;
  newValue: number;
  championWins: number;
  challengerWins: number;
  draws: number;
  accepted: boolean;
  weights: BughouseWeights;
}

interface SavedModel {
  generation: number;
  updatedAt: string;
  weights: BughouseWeights;
  history: LearningHistoryEntry[];
}

// Parameter mutation constraints and step sizes
const MUTATION_SPECS: Record<
  keyof BughouseWeights,
  { min: number; max: number; step: number; format: (v: number) => string }
> = {
  cParam: {
    min: 0.4,
    max: 2.2,
    step: 0.15,
    format: (v) => v.toFixed(3),
  },
  knightValue: {
    min: 280,
    max: 450,
    step: 20,
    format: (v) => `${Math.round(v)} cp`,
  },
  bishopValue: {
    min: 250,
    max: 400,
    step: 20,
    format: (v) => `${Math.round(v)} cp`,
  },
  rookValue: {
    min: 400,
    max: 600,
    step: 25,
    format: (v) => `${Math.round(v)} cp`,
  },
  queenValue: {
    min: 800,
    max: 1100,
    step: 50,
    format: (v) => `${Math.round(v)} cp`,
  },
  reserveMultiplier: {
    min: 1.05,
    max: 1.6,
    step: 0.08,
    format: (v) => `${v.toFixed(2)}x`,
  },
  kingHolePenalty: {
    min: 10,
    max: 70,
    step: 8,
    format: (v) => `-${Math.round(v)} cp`,
  },
  centerBonus: {
    min: 1.5,
    max: 8.5,
    step: 0.8,
    format: (v) => `+${v.toFixed(1)}`,
  },
  spiteCheckWeight: {
    min: 0.001,
    max: 0.04,
    step: 0.003,
    format: (v) => v.toFixed(4),
  },
};

function loadModel(): SavedModel {
  if (fs.existsSync(WEIGHTS_FILE)) {
    try {
      const data = JSON.parse(fs.readFileSync(WEIGHTS_FILE, "utf-8"));
      return data;
    } catch {
      // Fallback to defaults on parse error
    }
  }
  return {
    generation: 0,
    updatedAt: new Date().toISOString(),
    weights: { ...DEFAULT_WEIGHTS },
    history: [],
  };
}

function saveModel(model: SavedModel): void {
  fs.writeFileSync(WEIGHTS_FILE, JSON.stringify(model, null, 2), "utf-8");
}

function printWeightsTable(weights: BughouseWeights): void {
  console.log("┌─────────────────────┬──────────────────┐");
  console.log("│ Parameter           │ Value            │");
  console.log("├─────────────────────┼──────────────────┤");
  for (const [key, spec] of Object.entries(MUTATION_SPECS)) {
    const k = key as keyof BughouseWeights;
    const name = k.padEnd(19);
    const val = spec.format(weights[k]).padStart(16);
    console.log(`│ ${name} │ ${val} │`);
  }
  console.log("└─────────────────────┴──────────────────┘");
}

/**
 * Pits Champion vs Challenger over numGames with color alternation.
 */
function evaluateMatchup(
  championWeights: BughouseWeights,
  challengerWeights: BughouseWeights,
  numGames: number,
  timeMs: number
): { championWins: number; challengerWins: number; draws: number } {
  let championWins = 0;
  let challengerWins = 0;
  let draws = 0;

  for (let g = 0; g < numGames; g++) {
    // Alternate teams to remove first-player advantage:
    // Even games: Champion is Team 1 (White on A, Black on B)
    // Odd games:  Challenger is Team 1 (White on A, Black on B)
    const championIsTeam1 = g % 2 === 0;

    const configTeam1: Partial<MCTSConfig> = {
      weights: championIsTeam1 ? championWeights : challengerWeights,
      cParam: championIsTeam1 ? championWeights.cParam : challengerWeights.cParam,
      iterations: 50,
      maxTimeMs: timeMs,
      rolloutPolicy: "heuristic",
    };

    const configTeam2: Partial<MCTSConfig> = {
      weights: championIsTeam1 ? challengerWeights : championWeights,
      cParam: championIsTeam1 ? challengerWeights.cParam : challengerWeights.cParam,
      iterations: 50,
      maxTimeMs: timeMs,
      rolloutPolicy: "heuristic",
    };

    const result = playMatch(configTeam1, configTeam2, 60);

    if (result.winner === "draw") {
      draws++;
    } else if (result.winner === "Team1") {
      if (championIsTeam1) championWins++;
      else challengerWins++;
    } else {
      if (championIsTeam1) challengerWins++;
      else championWins++;
    }
  }

  return { championWins, challengerWins, draws };
}

async function main() {
  const args = process.argv.slice(2);
  const isReset = args.includes("--reset");
  const genIndex = args.indexOf("--generations");
  const gamesIndex = args.indexOf("--games");
  const timeIndex = args.indexOf("--timeMs");

  const totalGenerations = genIndex !== -1 ? parseInt(args[genIndex + 1], 10) : 5;
  const gamesPerMatch = gamesIndex !== -1 ? parseInt(args[gamesIndex + 1], 10) : 4;
  const timeMs = timeIndex !== -1 ? parseInt(args[timeIndex + 1], 10) : 150;

  console.log("================================================================================");
  console.log("    BUGHOUSE AI: SELF-PLAY REINFORCEMENT LEARNER & PARAMETER OPTIMIZER");
  console.log("================================================================================");

  let model = loadModel();

  if (isReset) {
    console.log("-> Resetting weights back to baseline defaults...");
    model = {
      generation: 0,
      updatedAt: new Date().toISOString(),
      weights: { ...DEFAULT_WEIGHTS },
      history: [],
    };
    saveModel(model);
  }

  console.log(`Starting from Generation: ${model.generation}`);
  console.log(`Running: ${totalGenerations} generations | ${gamesPerMatch} games/matchup | ${timeMs}ms per move limit\n`);
  console.log("Current Champion Weights:");
  printWeightsTable(model.weights);
  console.log("");

  const paramKeys = Object.keys(MUTATION_SPECS) as (keyof BughouseWeights)[];

  for (let g = 1; g <= totalGenerations; g++) {
    const currentGen = model.generation + 1;
    // Pick a parameter to mutate (round-robin through parameters)
    const targetParam = paramKeys[(currentGen - 1) % paramKeys.length];
    const spec = MUTATION_SPECS[targetParam];

    const currentVal = model.weights[targetParam];
    // Randomly perturb up or down
    const direction = Math.random() < 0.5 ? 1 : -1;
    let mutatedVal = currentVal + direction * spec.step;

    // Clamp within bounds
    if (mutatedVal < spec.min) mutatedVal = currentVal + spec.step;
    if (mutatedVal > spec.max) mutatedVal = currentVal - spec.step;
    mutatedVal = Math.min(Math.max(mutatedVal, spec.min), spec.max);

    const challengerWeights: BughouseWeights = {
      ...model.weights,
      [targetParam]: mutatedVal,
    };

    console.log(`--------------------------------------------------------------------------------`);
    console.log(`[GEN ${currentGen}] Testing Mutation: "${targetParam}"`);
    console.log(`          Baseline (Champion):   ${spec.format(currentVal)}`);
    console.log(`          Mutated  (Challenger): ${spec.format(mutatedVal)} (${direction > 0 ? "+" : ""}${spec.format(mutatedVal - currentVal)})`);
    console.log(`          Pitting Champion vs Challenger in ${gamesPerMatch} self-play games...`);

    const { championWins, challengerWins, draws } = evaluateMatchup(
      model.weights,
      challengerWeights,
      gamesPerMatch,
      timeMs
    );

    const challengerScore = challengerWins + 0.5 * draws;
    const championScore = championWins + 0.5 * draws;
    const accepted = challengerScore > championScore;

    console.log(`          Match Result: Champion ${championWins} - ${challengerWins} Challenger (${draws} draws)`);
    console.log(`          Challenger Score: ${challengerScore.toFixed(1)} / ${gamesPerMatch}`);

    if (accepted) {
      console.log(`          >>> SUCCESS: Challenger outperformed Champion! Mutated weights adopted.`);
      model.weights = challengerWeights;
    } else {
      console.log(`          --- REJECTED: Champion retained superior performance.`);
    }

    model.generation = currentGen;
    model.updatedAt = new Date().toISOString();
    model.history.push({
      generation: currentGen,
      timestamp: model.updatedAt,
      mutatedParam: targetParam,
      oldValue: currentVal,
      newValue: mutatedVal,
      championWins,
      challengerWins,
      draws,
      accepted,
      weights: { ...model.weights },
    });

    saveModel(model);
    console.log(`          Model saved to: src/ai/learnedWeights.json`);
  }

  console.log("\n================================================================================");
  console.log("    LEARNING SESSION COMPLETE: FINAL CHAMPION WEIGHTS");
  console.log("================================================================================");
  printWeightsTable(model.weights);

  const totalAccepted = model.history.filter((h) => h.accepted).length;
  console.log(`\nTotal Historical Generations: ${model.generation}`);
  console.log(`Successful Mutations Adopted: ${totalAccepted} / ${model.history.length}`);
  console.log(`Artifact: src/ai/learnedWeights.json`);
}

main().catch(console.error);
