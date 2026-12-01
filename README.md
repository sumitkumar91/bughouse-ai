<p align="center">
  <img src="public/logo.png" alt="Bughouse AI Logo" width="140" style="border-radius: 20px;" />
</p>

# Bughouse AI (CSE 352: Artificial Intelligence)

Built by **Sumit Kumar** at Stony Brook University (Fall 2026).  
**Play Online:** [bughouse.sumitk.me](https://bughouse.sumitk.me) · **About & Architecture:** [bughouse.sumitk.me/about](https://bughouse.sumitk.me/about) · **Presentation Video:** [YouTube](https://youtu.be/ReAFX-UJ3Qw)

Standard chess engines rely on deep Alpha-Beta search. This project is a real-time solver for **Bughouse Chess**, a four-player, two-board variant where captured pieces recycle onto your teammate's board, which causes traditional search trees to explode almost immediately.

---

## What is Bughouse Chess?

Instead of a 1v1 game, Bughouse is played by two teams of two players across **Board A** and **Board B**:
* **Team 1:** Board A White + Board B Black
* **Team 2:** Board A Black + Board B White

Whenever a player captures a piece, it moves into their partner's **reserve pocket** on the other board. On any turn, a player can either make a standard move or **drop** a reserve piece onto practically any open square (pawns cannot drop on rank 1 or rank 8, and drops during check must block the attack ray). The first checkmate on either board immediately wins the match.

---

## Why Minimax Fails Here

In regular chess, there are about 10<sup>44</sup> reachable states and roughly 10<sup>120</sup> possible games (the *Shannon Number*), which is far more than the ≈ 10<sup>80</sup> atoms in the observable universe. With piece drops, Bughouse expands to ≥ 10<sup>85</sup> states:

| Metric | Standard Chess | Bughouse Chess |
|:---|:---:|:---:|
| **Average Branching Factor (b)** | ≈ 35 | **80 to 160+** |
| **Nodes at Depth 4** | ≈ 1.5 × 10<sup>6</sup> | **≈ 6.5 × 10<sup>8</sup> (>400× larger)** |
| **Minimax O(b<sup>d</sup>)** | Runs cleanly | **Freezes / explodes in browser** |

---

## Formal Formulation

* **State Tuple:**  
  <code>S = ⟨ FEN<sub>A</sub>, FEN<sub>B</sub>, T<sub>A</sub>, T<sub>B</sub>, R<sub>A,W</sub>, R<sub>A,B</sub>, R<sub>B,W</sub>, R<sub>B,B</sub> ⟩</code>  
  where <code>R<sub>i,c</sub> = ⟨n<sub>p</sub>, n<sub>n</sub>, n<sub>b</sub>, n<sub>r</sub>, n<sub>q</sub>⟩</code> tracks held reserves. *(Note: standard FEN encodes the active turn in field 2, but I isolate `turnA` and `turnB` explicitly in `BughouseState` for concurrent turn tracking and O(1) MCTS checks without parsing strings.)*
* **Action Space:**  
  <code>A(s) = A<sub>standard</sub>(s) ∪ A<sub>drop</sub>(s)</code> (standard moves plus drops onto unoccupied squares obeying pawn-rank and check-interposition rules).

---

## How the AI Works

### 1. PUCT Search with Adversarial Turn Inversion (`src/ai/mcts.ts`)
Classical UCT explores blindly with uniform priors, wasting precious rollouts on flank pawn drops when `b > 160`. I implemented **PUCT** (Predictor + UCT):

```math
\text{Score}(s, a) = Q(s, a) + c_{\text{puct}} \cdot P(s, a) \cdot \frac{\sqrt{N(s)}}{1 + n(s, a)}
```

Opponent plies invert rewards (`1 - Q`) so the tree optimizes against strong counterplay rather than assuming cooperative opponents.

### 2. Tactical Priors & Fixing "Spite Checks" (`src/ai/priors.ts`)
* **Opening & Edge Control:** Central pushes (`e4`, `d4`, `Nf3`, `Nc3`) receive a **+4.5** bonus, while passive rim moves (`Na3`, `Nh3`, `a3`, `h3`) are penalized by 95% (**0.05×**), following the proverb *"a knight on the rim is dim."* Captures use MVV-LVA ordering.
* **Stopping Suicide Checks:** Early versions dropped free Queens just to say "check," losing the Queen right away and handing it to Board B. Using `chess.isAttacked()`, hanging drop checks are slashed to **P = 0.005**, safe unanswerable checks boost to **+8.0**, and drop mates (`#`) get **+120.0**.

### 3. PeSTO Evaluation & King Drop Safety (`src/engine/evaluation.ts`)
* **Solving the Blind Material Problem:** Counting material alone misses piece placement. I integrated Ronald Friederich's **PeSTO** 8×8 Piece-Square Tables (**+30 cp** central knights, **−50 cp** corner knights, **+30 cp** castled king).
* **Bughouse Adjustments:** While **Bobby Fischer** famously prized Bishops over Knights in standard chess, Knights dominate Bughouse because dropped Knights jump defenses and cannot be blocked (**350 cp** vs. **330 cp**). Reserve pieces carry a **1.25×** multiplier, and empty squares adjacent to a King carry a **−35 cp** drop-hole penalty.

---

## Benchmarks (`npm run benchmark`)

Running `npm run benchmark` (6 color-alternated games per experiment, 60 iterations, 200ms per-move limit):

| Experiment | Config A vs. Config B | Result (A / B / Draws) | Avg Depth |
|:---|:---|:---:|:---:|
| **1. Rollout Policy** | Heuristic vs. Pure Random | **67% (4/6)** / 33% (2/6) / 0 | 2.8 ply |
| **2. Exploration (`C`)** | Balanced (`1.414`) vs. Greedy (`0.5`) | 50% (3/6) / 50% (3/6) / 0 | 3.1 ply |
| **3. Partner Model** | Stochastic Markov vs. Static | **67% (4/6)** / 33% (2/6) / 0 | 2.7 ply |

---

## Self-Play Learning (`npm run learn`)

During class presentation Q&A, **Professor Yifan Sun** asked whether the AI could learn from the games it plays. I built an automated evolutionary self-play pipeline in [src/scripts/learn.ts](src/scripts/learn.ts) that pits mutated Challengers against the Champion (alternating colors) and saves winning weights to [src/ai/learnedWeights.json](src/ai/learnedWeights.json):

* **Gen 1 (c<sub>puct</sub> `1.414` → `1.264`):** Scored **1.5 / 2** (1W, 1D) and was **Adopted**.
* **Gen 2 (`knightValue` `350 cp` → `330 cp`):** Tied **1.0 / 2** (1W, 1L) and was **Rejected**, preserving the Knight premium over Bishops.

---

## Running Locally

```bash
npm install
npm run dev        # Start Next.js UI at http://localhost:3000 (About page at /about)
npm run learn      # Run self-play parameter learning
npm run benchmark  # Run head-to-head MCTS ablations
npm run build      # Verify production build
```
