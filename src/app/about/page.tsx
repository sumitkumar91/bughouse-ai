"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Sun, Moon, ExternalLink, Code2, Cpu, Sparkles } from "lucide-react";

export default function AboutPage() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("bughouse_theme") as "light" | "dark" | null;
      if (saved === "dark") {
        setTheme("dark");
        document.documentElement.classList.add("dark");
      } else {
        setTheme("light");
        document.documentElement.classList.remove("dark");
      }
    } catch {
      setTheme("light");
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    try {
      localStorage.setItem("bughouse_theme", nextTheme);
    } catch {
      // Ignore storage failures in restricted contexts
    }
    if (nextTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  return (
    <div
      className={`min-h-screen flex flex-col ${
        theme === "dark" ? "dark bg-slate-950 text-slate-100" : "bg-[#f8fafc] text-slate-800"
      } transition-colors`}
    >
      {/* Top Navbar */}
      <header className="sticky top-0 z-20 backdrop-blur-md bg-white/90 dark:bg-slate-900/90 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-4xl mx-auto px-4 py-2.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="relative w-7 h-7 rounded-lg overflow-hidden shadow-xs ring-1 ring-slate-900/10 dark:ring-white/15 shrink-0 bg-black">
                <Image
                  src="/logo.png"
                  alt="Bughouse AI Logo"
                  fill
                  sizes="28px"
                  className="object-cover"
                  priority
                />
              </div>
              <span className="text-xs sm:text-sm font-black tracking-tight text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                BUGHOUSE AI
              </span>
            </Link>
            <span className="hidden sm:inline-block text-[11px] font-medium text-slate-400 dark:text-slate-500">
              / About
            </span>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="https://github.com/sumitkumar91/bughouse-ai"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold border border-slate-200 dark:border-slate-700 transition-colors"
            >
              <Code2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">GitHub</span>
              <ExternalLink className="w-3 h-3 opacity-60" />
            </a>

            <button
              onClick={toggleTheme}
              className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 cursor-pointer transition-colors"
              title="Toggle Theme"
            >
              {theme === "light" ? (
                <Sun className="w-4 h-4 text-amber-500" />
              ) : (
                <Moon className="w-4 h-4 text-indigo-400" />
              )}
            </button>

            <Link
              href="/"
              className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-xs transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Play Game</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-10">
        {/* Title & Intro */}
        <section className="space-y-4">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800/60 text-blue-700 dark:text-blue-300 text-xs font-semibold">
            <Cpu className="w-3.5 h-3.5" />
            CSE 352: Artificial Intelligence · Stony Brook University (Fall 2026)
          </div>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-white">
            About Bughouse AI
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
            By <strong>Sumit Kumar</strong> · Live at{" "}
            <a
              href="https://bughouse.sumitk.me"
              className="text-blue-600 dark:text-blue-400 underline underline-offset-2"
            >
              bughouse.sumitk.me
            </a>
          </p>
          <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
            I built <strong>Bughouse AI</strong> for the CSE 352: Artificial Intelligence course
            at Stony Brook University. Standard chess engines rely on deep Alpha-Beta search, but
            in Bughouse Chess, captured pieces recycle across two simultaneous boards, causing
            traditional search trees to blow up immediately.
          </p>

          {/* Class Presentation Video */}
          <div className="pt-2">
            <div className="bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 rounded-xl p-2 sm:p-3 shadow-xs space-y-2">
              <div className="aspect-video w-full overflow-hidden rounded-lg bg-black">
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/ReAFX-UJ3Qw"
                  title="Bughouse AI | CSE 352 Final Project Presentation"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
              <div className="flex items-center justify-between px-1 text-xs text-slate-500 dark:text-slate-400">
                <span>CSE 352 Final Project Presentation (Stony Brook University)</span>
                <a
                  href="https://youtu.be/ReAFX-UJ3Qw"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-blue-600 dark:text-blue-400 hover:underline font-medium"
                >
                  <span>Watch on YouTube</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Section 1: What is Bughouse & Complexity */}
        <section className="space-y-4 pt-6 border-t border-slate-200 dark:border-slate-800">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            1. What is Bughouse, and Why Is It Hard?
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
            Let me first explain what Bughouse is. As we know, chess is a 1v1 game where White
            plays against Black. <strong>Bughouse</strong> is a variant of chess where we have two
            boards, <strong>Board A</strong> and <strong>Board B</strong>, and teams of two
            players competing together. The White player on Board A is teammates with the Black
            player on Board B, and vice versa.
          </p>
          <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
            Each player has a reserve or pocket. Whenever a player captures a piece on their board,
            that piece transfers directly into their teammate&apos;s reserve on the other board. On
            any turn, instead of moving an on-board piece, a player can <strong>drop</strong> a
            reserve piece on &ldquo;practically&rdquo; any square on their board (with a few
            constraints that I cover below). The first checkmate on either board wins the match
            for that team.
          </p>
          <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
            I hope the idea of Bughouse chess is clear. Now let us look at its complexity compared
            with regular chess:
          </p>

          <div className="bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-3 shadow-xs">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Complexity Comparison
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                    <th className="py-2 pr-4 font-semibold">Metric</th>
                    <th className="py-2 px-3 font-semibold">Standard Chess</th>
                    <th className="py-2 pl-3 font-semibold text-blue-600 dark:text-blue-400">
                      Bughouse Chess
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
                  <tr>
                    <td className="py-2 pr-4 font-medium">Reachable States</td>
                    <td className="py-2 px-3">≈ 10<sup>44</sup></td>
                    <td className="py-2 pl-3 font-semibold">≥ 10<sup>85</sup></td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-4 font-medium">Average Branching Factor (b)</td>
                    <td className="py-2 px-3">≈ 35</td>
                    <td className="py-2 pl-3 font-semibold">80 to 160+</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-4 font-medium">Nodes at Depth 4</td>
                    <td className="py-2 px-3">≈ 1.5 × 10<sup>6</sup></td>
                    <td className="py-2 pl-3 font-semibold">≈ 6.5 × 10<sup>8</sup> (&gt;400× larger)</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              The number of possible games in regular chess is around 10<sup>120</sup>, known as
              the <em>Shannon Number</em>. This number is, ladies and gentlemen, much higher than
              the number of atoms in the observable universe (approximately &ldquo;only&rdquo; 10
              <sup>80</sup>). In Bughouse, piece drops push that growth exponentially further and
              cause Minimax/Alpha-Beta at O(b<sup>d</sup>) to freeze in a browser.
            </p>
          </div>
        </section>

        {/* Section 2: Formal State & Action Space */}
        <section className="space-y-4 pt-6 border-t border-slate-200 dark:border-slate-800">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            2. Problem Formulation: States S and Actions A(s)
          </h2>

          <div className="bg-slate-100/80 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Formal State Tuple
            </div>
            <div className="font-mono text-xs sm:text-sm text-slate-900 dark:text-slate-100 overflow-x-auto">
              S = ⟨ FEN<sub>A</sub>, FEN<sub>B</sub>, T<sub>A</sub>, T<sub>B</sub>, R<sub>A,W</sub>, R<sub>A,B</sub>, R<sub>B,W</sub>, R<sub>B,B</sub> ⟩
            </div>
            <ul className="text-xs sm:text-sm space-y-1.5 text-slate-700 dark:text-slate-300 pt-1">
              <li>
                <strong>FEN<sub>A</sub>, FEN<sub>B</sub>:</strong> Board placements, castling
                rights, and en-passant targets (e.g., after <code>1. e4</code>:{" "}
                <code className="text-[11px] bg-white dark:bg-slate-800 px-1.5 py-0.5 rounded">
                  rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1
                </code>
                ).
              </li>
              <li>
                <strong>T<sub>A</sub>, T<sub>B</sub> ∈ &#123;White, Black&#125;:</strong> Active
                turns on Board A and Board B. <em>Note:</em> Standard FEN already stores the active
                turn in its second field, but I explicitly isolate <code>turnA</code> and{" "}
                <code>turnB</code> in <code>BughouseState</code> to track concurrent clocks and
                enable O(1) turn checks inside MCTS rollouts without splitting FEN strings.
              </li>
              <li>
                <strong>Reserve Banks (R<sub>i,c</sub> ∈ ℕ<sup>5</sup>):</strong> Integer vectors
                tracking held pieces <code>⟨n_pawn, n_knight, n_bishop, n_rook, n_queen⟩</code>{" "}
                (for example, <code>R<sub>A,W</sub> = ⟨2, 1, 0, 0, 1⟩</code>).
              </li>
            </ul>
          </div>

          <div className="space-y-2 text-sm sm:text-base text-slate-700 dark:text-slate-300">
            <p>
              Remember earlier when I mentioned that a player can drop a piece on
              &ldquo;practically&rdquo; any square? Formally, the legal action space at state{" "}
              <em>s</em> is the union of standard moves and reserve drops:
            </p>
            <div className="font-mono text-xs sm:text-sm bg-slate-100/80 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-slate-900 dark:text-slate-100">
              A(s) = A<sub>standard</sub>(s) ∪ A<sub>drop</sub>(s)
            </div>
            <ul className="list-disc pl-5 space-y-1.5 text-sm">
              <li>
                <strong>Standard Moves:</strong>{" "}
                <code>⟨from_sq, to_sq, promo⟩</code> leaving the friendly King safe.
              </li>
              <li>
                <strong>Piece Drops:</strong>{" "}
                <code>⟨p ∈ R<sub>i,c</sub>, target_sq ∈ EmptySquares⟩</code>, subject to three
                rules enforced by my solver: drops only land on <strong>empty squares</strong>{" "}
                (they never capture directly), <strong>pawns cannot drop on rank 1 or rank 8</strong>{" "}
                (pawns never sit on their back rank, and the 8th/1st rank is reserved for
                promotion), and when in check a drop must{" "}
                <strong>interpose along the attack ray</strong>.
              </li>
            </ul>
          </div>
        </section>

        {/* Section 3: Why PUCT Selection */}
        <section className="space-y-4 pt-6 border-t border-slate-200 dark:border-slate-800">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            3. Why PUCT Selection Over Minimax &amp; Classical UCT
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
            Under branching factors above 160, Minimax freezes and vanilla MCTS (classical UCT)
            wastes its limited simulation budget testing useless flank pawn drops with uniform
            exploration. My solver uses <strong>PUCT</strong> (Predictor + UCT), guided by a domain
            prior <em>P(s, a)</em>, combined with zero-sum turn inversion (opponent nodes maximize{" "}
            <code>1 − Q</code> instead of assuming a cooperative enemy):
          </p>

          <div className="bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-3 shadow-xs">
            <div className="font-mono text-xs sm:text-sm text-center py-2 text-slate-900 dark:text-slate-100 bg-slate-50 dark:bg-slate-950 rounded-lg border border-slate-200 dark:border-slate-800">
              Score(s, a) = Q(s, a) + c<sub>puct</sub> · P(s, a) · [ √N(s) / (1 + n(s, a)) ]
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
              <div>
                <strong>Q(s, a) (Exploitation):</strong> Empirical average win rate from
                rollouts passing through action <em>a</em>.
              </div>
              <div>
                <strong>P(s, a) (Tactical Prior):</strong> Heuristic score prioritizing sound
                moves from simulation #1.
              </div>
              <div>
                <strong>√N(s) / (1 + n(s, a)) (Decay):</strong> Shrinks exploration as visit
                count <em>n</em> grows so real rollout outcomes take over.
              </div>
              <div>
                <strong>c<sub>puct</sub> = √2 ≈ 1.414:</strong> Exploration constant derived
                from Hoeffding&apos;s Inequality (also benchmarked against greedy <code>0.5</code>).
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Tactical Priors & Spite Checks */}
        <section className="space-y-4 pt-6 border-t border-slate-200 dark:border-slate-800">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            4. Tactical Priors &amp; Fixing Suicide &ldquo;Spite Checks&rdquo;
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
            With 160+ moves, uniform priors (1/160 ≈ 0.006) waste over 90% of search time. In{" "}
            <code>src/ai/priors.ts</code>, my domain priors focus simulations cleanly:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base text-slate-700 dark:text-slate-300">
            <li>
              <strong>Central Development (+4.5):</strong> Pushes like <code>e4</code>,{" "}
              <code>d4</code>, <code>Nf3</code>, <code>Nc3</code> get an immediate boost.
            </li>
            <li>
              <strong>Edge Suppression (0.05×):</strong> Following the classic proverb{" "}
              <em>&ldquo;A knight on the rim is dim,&rdquo;</em> passive flank moves like{" "}
              <code>Na3</code>, <code>Nh3</code>, <code>a3</code>, and <code>h3</code> have their
              prior slashed by 95%.
            </li>
            <li>
              <strong>MVV-LVA Captures:</strong> Capturing high-value targets with lower-value
              attackers gets immediate priority.
            </li>
            <li>
              <strong>Eliminating Spite Checks (Major Bug Fix):</strong> Early versions of the bot
              loved dropping a free Queen right next to the enemy King just to deliver a vanity
              check, losing the Queen immediately and gifting it to Board B! Using{" "}
              <code>chess.isAttacked()</code>, hanging drop checks are slashed to{" "}
              <strong>P = 0.005</strong>, while safe unanswerable checks boost to{" "}
              <strong>+8.0</strong> and drop checkmates (<code>#</code>) max out at{" "}
              <strong>+120.0</strong>.
            </li>
          </ul>
        </section>

        {/* Section 5: PeSTO & Bughouse Evaluation */}
        <section className="space-y-4 pt-6 border-t border-slate-200 dark:border-slate-800">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            5. State Evaluation, PeSTO &amp; King Drop Safety
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
            At the leaf of each rollout, <code>src/engine/evaluation.ts</code> combines a
            6-dimensional feature signal:{" "}
            <code className="text-xs sm:text-sm">
              φ(s) = [Material, Positional_PST, ReserveBalance, KingSafety_W, KingSafety_B,
              DropMobility]
            </code>
            .
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-2 shadow-xs">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                Solving the Blind Material Problem (PeSTO)
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Pure material counting can&apos;t tell a trapped corner knight on <code>a1</code>{" "}
                apart from a dominant knight on <code>d4</code>. I integrated Ronald Friederich&apos;s{" "}
                <strong>PeSTO</strong> 8×8 Piece-Square Tables (+30 cp for central knights, −50 cp
                in corners, +30 cp for castling to <code>g1</code>) for O(1) positional awareness.
              </p>
            </div>

            <div className="bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-2 shadow-xs">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                The Knight Premium (350 cp vs. 330 cp)
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                World Champion <strong>Bobby Fischer</strong> famously prized Bishops over Knights
                for their open-board sweep. In Bughouse, that flips: Knights jump over defenses,
                so a dropped Knight check cannot be blocked by dropping another piece in front of
                it. Knights sit at <strong>350 cp</strong> vs. Bishops at <strong>330 cp</strong>.
              </p>
            </div>

            <div className="bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-2 shadow-xs">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                Reserve Bank Premium (1.25×)
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                A piece already on the board takes moves to relocate. A piece held in reserve can
                materialize on practically any empty square next turn, so reserve material gets a{" "}
                <strong>1.25× multiplier</strong>.
              </p>
            </div>

            <div className="bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-2 shadow-xs">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                King Drop Hole Penalty (−35 cp / square)
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                An empty square next to your King is an invitation for a checkmate drop. Scanning
                all 8 adjacent squares and charging <strong>−35 cp per empty square</strong> pushes
                the AI to castle early and keep pawns guarding its King.
              </p>
            </div>
          </div>
        </section>

        {/* Section 6: Benchmarks */}
        <section className="space-y-4 pt-6 border-t border-slate-200 dark:border-slate-800">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            6. Benchmarks: What Helped in Testing
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
            I tested the engine&apos;s design choices using my automated tournament runner (
            <code>npm run benchmark</code> in <code>src/scripts/benchmark.ts</code>), running 6
            color-alternated games per experiment with a 60-iteration, 200ms per-move budget:
          </p>
          <div className="bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 shadow-xs overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                  <th className="py-2 pr-3 font-semibold">Experiment</th>
                  <th className="py-2 px-3 font-semibold">Matchup (A vs. B)</th>
                  <th className="py-2 px-3 font-semibold">Result (A / B / D)</th>
                  <th className="py-2 px-3 font-semibold">Avg Depth</th>
                  <th className="py-2 pl-3 font-semibold">Takeaway</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
                <tr>
                  <td className="py-2.5 pr-3 font-medium">1. Rollout Policy</td>
                  <td className="py-2.5 px-3">Heuristic vs. Pure Random</td>
                  <td className="py-2.5 px-3 font-semibold">67% (4/6) / 33% (2/6) / 0</td>
                  <td className="py-2.5 px-3">2.8 ply</td>
                  <td className="py-2.5 pl-3 text-slate-600 dark:text-slate-300">
                    Tactical rollout guidance outperformed blind random playouts.
                  </td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-3 font-medium">2. Exploration (C)</td>
                  <td className="py-2.5 px-3">C = 1.414 vs. C = 0.5</td>
                  <td className="py-2.5 px-3 font-semibold">50% (3/6) / 50% (3/6) / 0</td>
                  <td className="py-2.5 px-3">3.1 ply</td>
                  <td className="py-2.5 pl-3 text-slate-600 dark:text-slate-300">
                    Balanced and greedy exploration split evenly over 6 rapid games.
                  </td>
                </tr>
                <tr>
                  <td className="py-2.5 pr-3 font-medium">3. Partner Model</td>
                  <td className="py-2.5 px-3">Stochastic Markov vs. Static</td>
                  <td className="py-2.5 px-3 font-semibold">67% (4/6) / 33% (2/6) / 0</td>
                  <td className="py-2.5 px-3">2.7 ply</td>
                  <td className="py-2.5 pl-3 text-slate-600 dark:text-slate-300">
                    Anticipating piece arrivals from Board B improved coordination.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Section 7: Learning */}
        <section className="space-y-4 pt-6 border-t border-slate-200 dark:border-slate-800">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/60 text-emerald-700 dark:text-emerald-300 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            Post-Presentation Extension
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            7. Can the AI Learn From Its Games?
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
            When I presented this project in class, <strong>Professor Yifan Sun</strong> asked if
            the AI could actually learn from the games it plays. I built an automated{" "}
            <strong>Self-Play Learning Pipeline</strong> (<code>npm run learn</code> in{" "}
            <code>src/scripts/learn.ts</code>) to test that idea:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base text-slate-700 dark:text-slate-300">
            <li>
              <strong>How it works:</strong> Core parameters (<em>c<sub>puct</sub></em>, piece
              values, king safety penalties, and priors) live in a tunable vector. In each
              generation, the reigning <strong>Champion</strong> plays a color-alternating match
              against a mutated <strong>Challenger</strong>. If the Challenger wins, its weights are
              saved to <code>src/ai/learnedWeights.json</code>.
            </li>
            <li>
              <strong>What self-play discovered:</strong> First, lowering <em>c<sub>puct</sub></em>{" "}
              from 1.414 to <strong>1.264</strong> beat the baseline (1.5 / 2) and was adopted.
              Second, when the learner tried lowering Knights from 350 cp to 330 cp (closer to
              regular chess), the mutant tied 1 - 1 (1.0 / 2) and was rejected, keeping the Knight
              premium intact.
            </li>
            <li>
              <strong>Next step (AlphaZero):</strong> Because the search already runs on PUCT, those
              heuristic priors and PeSTO tables can later be swapped directly for a dual-head neural
              network trained end-to-end via self-play.
            </li>
          </ul>
          <div className="bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 shadow-xs overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                  <th className="py-2 pr-3 font-semibold">Gen</th>
                  <th className="py-2 px-3 font-semibold">Parameter</th>
                  <th className="py-2 px-3 font-semibold">Baseline → Challenger</th>
                  <th className="py-2 px-3 font-semibold">Score (2 Games)</th>
                  <th className="py-2 pl-3 font-semibold">Decision</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
                <tr>
                  <td className="py-2 pr-3 font-medium">1</td>
                  <td className="py-2 px-3"><code>cParam</code></td>
                  <td className="py-2 px-3">1.414 → 1.264</td>
                  <td className="py-2 px-3">1.5 / 2 (1W, 1D)</td>
                  <td className="py-2 pl-3 font-semibold text-emerald-600 dark:text-emerald-400">
                    Adopted
                  </td>
                </tr>
                <tr>
                  <td className="py-2 pr-3 font-medium">2</td>
                  <td className="py-2 px-3"><code>knightValue</code></td>
                  <td className="py-2 px-3">350 cp → 330 cp</td>
                  <td className="py-2 px-3">1.0 / 2 (1W, 1L)</td>
                  <td className="py-2 pl-3 font-semibold text-slate-500 dark:text-slate-400">
                    Rejected
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Footer CTA */}
        <footer className="pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6">
          <div className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Built by Sumit Kumar for CSE 352: Artificial Intelligence at Stony Brook University.
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold shadow-xs transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Game</span>
          </Link>
        </footer>
      </main>
    </div>
  );
}
