# Autonomous Shelving Project — Everything So Far

**Thomas Moody · November 28, 2026 · working document, self-published, not peer-reviewed**

This document pulls together the whole project in one place: the research proposal, the experiment design (and my check of whether it actually holds together), what has been built and collected so far, and what comes next. Everything in here traces back to one of the documents of record listed below. The documents were produced in a known order — proposal → experimental protocol → rig design → robot code — and the resolution rule is simple: **where documents disagree, the later one is true**, because each layer was written with the lessons of the one before it. So the disagreements in §4.2 are listed with their resolutions, not as open questions; what remains to do is back-propagate those decisions into the earlier documents at write-up time.

---

## 1. Documents of record

| Document | What it is | Status |
|---|---|---|
| 1. `Book_Shelving_Robot_Paper_Draft_V4 (1) (2).pdf` | The research proposal: problem, two architectures, two sequencing strategies, related work, contributions, measurement framework, two tiers of metrics | Governs framing and motivation; measurement details superseded where the later documents differ |
| 2. `Experimental_Protocol_Plain_Language (1).pdf` | The formal protocol: hypotheses H1–H6 with pass/fail criteria, six phases, ~1,860 instrumented trials, statistical analysis plan, pre-registration checklist | Governs the statistics and the later phases (H4–H6); bench-level details superseded by the rig design |
| 3. `Gap Creation Test Rig Variables (3).pdf` | The bench design: per-side force equation, ten one-claim-one-plot experiments, ~580 trials, calibration procedures, force limits per part | The design of record for everything the bench measures |
| 4. `robot code.pages` → github.com/aiagent520/RoboCode | The code — the as-built truth of what is actually implemented | Latest layer; where the code differs from the rig spec, the code describes reality and the rig spec describes the target |
| Website research log (`logs/research.md`) | Dated journal of what actually happened | Live |
| `research-shelving-v2.html` (website) | Public write-up: proposal sections from the paper draft + later updates (computer vision, test bench) | Pending swap to the live page |

---

## 2. The research proposal, in brief

Modern robotics increasingly aims to organize the world around us — but the environments robots are asked to work in are already full. A packed bookshelf has no slot waiting for the next book: the available space rarely matches the object being placed, so before the robot can insert anything, it first has to *create* space, and only then move the object in.

The proposal argues for one specific way of doing that. Among the two architectures in the literature (two-device systems vs. a single combined mechanism) and the two sequencing strategies (create-and-push vs. create → evaluate feasibility → insert), the project pursues a **single end effector** that opens the gap and inserts the object in **one continuous engagement with the shelf**, with an explicit **evaluate step** in the middle. The evaluate step is the whole bet: it costs a pause in the middle of the gap, and in exchange it buys the ability to abort before damage happens.

The key observation driving everything is that two gaps of the same size can require very different forces to open, depending on friction and packing. Geometry alone cannot tell the robot whether continuing is feasible — force measured during the initial spread might. So the central scientific object of the study is a measured force model of gap creation in compressed object arrays, which, as far as I can find, has not been characterized in the literature.

**The four contributions the proposal commits to:**

1. An empirical force model of gap creation in compressed arrays.
2. A single space-saving end-effector mechanism that both creates the gap and inserts the object.
3. A physics-grounded feasibility algorithm: decide from the early force response whether to continue or abort.
4. End-to-end validation of the integrated detect → create → insert system.

---

## 3. The experiment design — and how it evolved

The design exists in three layers, written at different times, and understanding the project means understanding what each layer added and what it replaced.

### 3.1 Layer one: the paper draft's candidate model

The draft proposes a multiplicative power law for the rigid regime:

> F_spread(g) = k · µ^a · F_comp^b · n^c · f(g)

with exponents a, b, c fitted from data, and a measurement framework: ten variables (preload, friction, object count, compliance, gap width, damage tolerance, force-vs-gap, transmission regime, damage, feasibility), each with a defined way of being set or measured, plus performance metrics (cycle times, success rate, damage rate, infeasibility-identification rate with its companion false-abort rate) and scientific metrics (force vs. each independent variable, the regime boundary, the feasibility threshold as a boundary on the response surface).

### 3.2 Layer two: the formal protocol (H1–H6)

The protocol turns the proposal into six falsifiable hypotheses, each with a pre-registered pass/fail rule:

- **H1 — force model.** On held-out configurations, R² ≥ 0.90 and RMSE ≤ 15% of the median paperback damage force. Fail either → no broad parametric model may be claimed.
- **H2 — regime boundary.** A changepoint in trial-to-trial CV (2× the rigid baseline, measured at 50% gap) must beat a smooth-degradation model at ≥3 of 5 compression levels.
- **H3 — early-probe predictivity.** AUC ≥ 0.90 from the first d mm of force, at probe force ≤ 50% of the damage limit. This is the go/no-go gate for building the reactive abort at all.
- **H4 — curve-based abort beats fixed thresholds.** At matched false-abort rate, lower damage rate than both a force threshold and a slope threshold, with bootstrap CIs excluding zero.
- **H5 — coupled mechanism is faster.** Paired comparison on identical hardware, p < 0.05, success rate within 5 points of the two-stage baseline.
- **H6 — end-to-end integration.** 100 real-book trials; every failure attributed to a stage by two raters with Cohen's κ ≥ 0.7.

Around these sit six phases (~1,860 instrumented trials plus ~200 calibration trials), a fractional Phase-1 design (a 240-condition full factorial is infeasible, so blocks A–D with a hash-committed held-out set), power analyses for the binary-outcome phases, baselines B1–B6 (including Gaussian process and MLP comparisons against the parametric model), ablations A1–A3, exclusion rules, and drift controls.

### 3.3 Layer three: the rig design (v3) — the plan the bench was built to

The rig document replaces the multiplicative model with an **additive per-side equation** in which every term is independently measurable:

> F(x) = F₀ + k_s·x + µ·N

F₀ is the preload already on the compartment, k_s·x is the extra spring force as the plate pushes outward, and µ·N is sliding friction from the compartment's weight. The equation itself has no free parameters; what gets fitted is a coefficient per term — F_peak = a·F₀ + b·(k_s·x) + c·(µ·N) + d — and the physics says a = b = c = 1 and d = 0. A coefficient that is not 1, or an offset that is not 0, is a finding, not a failure.

The design is ten one-claim-one-plot experiments (force linear in travel; slope = k_s and nothing else; height tracks F₀ one-for-one; friction scales with µ, with weight, and with only their product; prediction on 40 unseen mixed settings with R² > 0.95; feasibility as a line on the F₀ × µ·N map; the abort rule's correct-abort vs. false-abort trade-off; over-force prevention). About **580 trials**, preceded by four calibration procedures (sensors, springs, friction, compartments), with data-hygiene rules: set F₀ from the spring calibration rather than the at-rest reading, log the static-friction spike separately, measure µ instead of looking it up, randomize order, run a sentinel baseline every session, and never plan a setting above the 80 N per-side servo cap.

Hardware specified: TAL220 bar load cells (100 N rating), Dynamixel XM430 servos (80 N cap), coil springs giving k_s = 0.5/1/2/4 N/mm, friction surfaces PTFE/HDPE/plywood/rubber (µ ≈ 0.05–0.8), compartment weights 1/2/4 kg, software force limits F_lim = 20/28/36 N.

Crucially, the rig document also states what the bench **cannot** test: a coil spring is perfectly repeatable, so the question of whether *soft* objects make force transmission unpredictable — the regime boundary, the thing H2 is about — cannot be asked on this bench. It is asked instead on a real shelf (Section 7b of the rig doc): 15–20 insertion points with real books, measured weights and friction, parity plot of predicted vs. measured. Hardcovers should land on the line; paperbacks and magazines are the real test, and the points that do not fit are the most useful ones.

---

## 4. Does the design make sense? (my verification)

I checked the documents two ways: the internal arithmetic, and the consistency between layers.

### 4.1 The arithmetic holds

I recomputed every numeric claim programmatically rather than eyeballing it:

| Claim | Document says | Recomputed |
|---|---|---|
| Baseline friction term µ·N (HDPE 0.2, 2 kg) | ~4 N | 3.92 N ✓ |
| Baseline F_peak offset (k_s·10 + µ·N) | ~9 N | 8.92 N ✓ |
| Feasibility boundaries for F_lim 20/28/36 | F₀ ≈ 11/19/27 | 11/19/27 ✓ |
| Borderline settings | F₀=10→~19 N; F₀=20→~29 N | 19 / 29 ✓ |
| Highest planned force (k_s=4, F₀=30) | ~74 N | 74 N ✓ (under the 80 N cap) |
| Forbidden combination (F₀=40, rubber, 4 kg) | ~77 N | 76.4 N ✓ (correctly excluded) |
| Spring compression for F₀=40 at k_s=0.5 / 0.2 | 80 / 200 mm | 80 / 200 ✓ (justifies the 0.5 N/mm floor) |
| Series/parallel spring stiffness | 0.5 and 4 N/mm | ✓ |
| Rig trial total | ~580 | 280+60+200+40 = 580 ✓ |
| Protocol Phase 1 / total | ~760 / ~1,860 | 760 / 1,856 ✓ |
| Phase 4 power analysis (~40/arm, Fisher exact) | ~40 | two-proportion calc gives ~35, Fisher needs slightly more → ~40 ✓ |
| Phase 5 power analysis (~34 pairs, d=0.5) | ~34 | 31.4 + small-sample correction → ~34 ✓ |

The power analyses are standard and correct, the held-out set is locked before fitting, the drift controls (sentinel condition, object retirement, friction re-measurement) address the real failure mode of a weeks-long program, and the one-claim-one-plot structure means a reader can check each physical term separately. As an experiment design, the rig document is the strongest of the three — each term of the equation is a separate, testable prediction, and deviations are defined as findings rather than failures.

### 4.2 Where the layers disagree — resolved by document order

The documents were produced in sequence (proposal → protocol → rig → code), and the later document is true. Applying that rule, each disagreement has a resolution; what each one leaves behind is only a to-do, usually "update the earlier document to match."

1. **Force model: the additive equation wins.** The draft and protocol use the multiplicative power law F = k·µ^a·F_comp^b·n^c·f(g); the rig uses F(x) = F₀ + k_s·x + µ·N. The rig is later, so the additive equation is the current hypothesis — and it is also the better formulation, because every term is independently measurable and the multiplicative exponents were never tied to a mechanism. One bonus falls out of the conflict itself: at F₀ = 0 the old model predicts zero force while the additive model predicts µ·N, and the bench includes F₀ = 0 settings — so the superseded model still gets a burial with data, not just by decree. **To-do:** update the paper draft and protocol §7.1 to the additive model, and call out the F₀ = 0 runs as the discriminating test.
2. **Object count n became weight N — accepted.** The protocol varied n = 2/4/8/16 discrete objects to test force-chain scaling; the rig replaces this with compartment weights of 1/2/4 kg, on the reasoning that "more books to shove aside" is more weight being dragged. That is the design of record. What the resolution gives up should be stated plainly: the bench no longer tests inter-object force chains (books pressing on each other), and that question now lives entirely in the real-shelf study (7b). **To-do:** defend the reinterpretation in the paper; if the 7b parity plot shows n-dependent misfit, that is the signal to revisit it.
3. **Compliance testing moved off the bench — protocol Phase 2 is dead.** Phase 2 sampled compliance classes on the bench; the rig doc correctly argues a coil spring is perfectly repeatable, so the bench cannot ask the soft-object question at all. Resolution: Phase 2 as written is replaced by the 7b real-shelf study (15–20 insertion points, hardcovers on the line, paperbacks and magazines as the real test). H2's statistical machinery (changepoint vs. smooth degradation) survives — it just runs on the 7b data instead. **To-do:** rewrite Phase 2 in the protocol as the 7b study.
4. **Instrumentation: rig spec is the target, code is the reality.** Protocol said 6-axis F/T at ≥500 Hz with a linear-actuator encoder; the rig spec is TAL220 bar cells at 200 Hz with Dynamixel XM430 servos — that is the spec of record. The as-built bench (the code layer, which is even later) currently runs an FSR and commanded servo position, which describes reality: pipeline-quality, not model-quality. One genuine open point survives the supersession rule because it sits *inside* the latest documents: the website's upgrade path names an HX711 amplifier, which tops out at ~80 Hz, while the rig spec says 200 Hz. At 2 mm/s quasi-static spreading, 80 Hz is ~40 samples per mm, which I think is sufficient — so the resolution I propose is to amend the rig spec to "≥80 Hz, quasi-static" rather than buy a faster ADC. **To-do:** fix the number in the rig doc, or pick a 200 Hz-capable ADC; either is fine, but the documents and the hardware have to say the same thing.
5. **Position truth.** Same pattern: the rig spec (XM430, which has real position feedback) is the target; the code layer says position is currently the commanded value, which under load lags and deflects and corrupts F(x). Resolution: the as-built state is acknowledged as temporary, and no force-mapping data counts toward the model until position comes from feedback or an external sensor with a measured mm↔pulse calibration. **To-do:** confirm which servo is physically installed, then close the gap to the rig spec.
6. **Friction surfaces: rig's PTFE/HDPE/plywood/rubber stands.** The protocol's book-like surfaces (glossy laminate, matte paper, cloth) are superseded. The logic worth writing down: fit on wide, well-separated µ levels (0.05–0.8); check realism on the real shelf in 7b — otherwise a reviewer will ask why a robot's books are made of PTFE.
7. **Smaller mismatches, all resolved to the rig:** preload levels are 0/5/10/20/30/40 N (not the protocol's 0/5/10/20/40+80); gap target is x = 10 mm per side, g = 20 mm (not 25 mm); damage ground truth on the bench is the software F_lim stand-in (20/28/36 N). The protocol's measured F_damage calibration (10th percentile of per-class press tests) is *not* superseded — it is simply deferred, because it belongs to the real-shelf phase, and it remains a prerequisite before any feasibility claim about real books.

So the standing picture after applying the rule: **the rig doc is the design of record for the bench; the protocol keeps the statistics and the later phases (H4–H6); the proposal keeps the framing; the code tells the truth about what exists today.** The only work the conflicts leave behind is editorial back-propagation plus the two hardware items in 4 and 5.

---

## 5. What is implemented so far

### 5.1 Hardware

- **End effector:** a thin (~1 mm) compliant lead-in tip that bends to find the seam between two books, with spreading plates behind it that open the gap. The plates went from plywood to plastic to metal, because each softer material bent under compression load. Driven by four large servos — the actuators sit at the back of the inserter and spread the row at the end of a lever arm, so torque-to-weight became a real design problem of its own.
- **Mobility:** the mechanism rides on a repurposed FTC mecanum drivetrain instead of a six-degree-of-freedom arm, for cost reasons.
- **Benchtop rig:** built. A row of compartments compressed by a spring-loaded end stop; preload set with calibrated weights and read before each run; friction set by swapping cover surfaces; spreader driven by a servo through an Arduino bridge streaming synchronized force and position samples over serial.

### 5.2 Software and logging

- Every trial runs a fixed state machine — APPROACH → ENGAGE → OPEN → HOLD → CLOSE → RETRACT — and writes one HDF5 file: full force/position time series, state transitions, condition metadata, outcome summary, and raw ADC counts so trials can be re-calibrated retroactively.
- The abort policy is a plug-in slot; a hard force ceiling always runs underneath.
- A software simulation of the rig writes identical HDF5 files, so the analysis pipeline is developed and frozen against simulated data before real data is touched.
- Sentinel drift rule implemented: baseline re-run each session, halt on >2 SD drift.

### 5.3 Sensing (the current weak point)

Several force sensors have been tried. The current FSR is adequate for contact detection and pipeline bring-up but not for fitting the force law — its repeatability exceeds the error budget by itself. The upgrade path is a beam load cell (TAL220) + HX711, and the firmware hook already exists. Measuring force from a plate that itself bends turned out to be a research problem of its own: the instrument deforms as part of the system being measured, and I now suspect the tool's own deflection — not book damage — may be the practical feasibility signal for rigid books. That is a hypothesis to test, not a result.

### 5.4 Computer vision (done to v2, running live)

The detect half of detect → create → insert runs on a Raspberry Pi 5 at ~10 fps detection inside a 30 fps stream: spine-band location, a structure-tensor lean field so borders are searched at the lean of their neighbours, per-column scoring on edge/contrast/shadow-valley cues, learned wall rejection, and frame-to-frame tracking. ArUco markers on the shelf lip give a homography to millimetres plus camera pose, and a small planner converts the chosen gap into drive commands. Version 2 exists because version 1 failed on live video — low-contrast cracks — and all three major changes came from watching it fail. Code: github.com/aiagent520/RoboCode, folder "10. Camera vision".

### 5.5 Data

First round of force-versus-gap sweeps collected (November 2026), varying preload (weights) and friction (cover surfaces). **None of it analyzed yet.** By the project's own rules, no curves or fits are reported until the analysis actually runs.

---

## 6. What's next (in order)

1. **Analyze the collected sweeps.** Peak force, slope, onset of nonlinearity; check the journal's three-part curve hypothesis (breakaway spike → linear rise → steep rise) against the additive equation, which predicts exactly that shape (F_static spike, k_s slope, book-squash stiffening).
2. **Close the sensing gap.** Install the load cell + amplifier; fix the sampling-rate spec (80 vs. 200 Hz) in the documents; get position truth from servo feedback or an external sensor with a measured calibration. Until then, collected data is pipeline-quality, not model-quality.
3. **Run the calibrations first** — Cal_Sensors, Cal_Springs, Cal_Friction, Cal_Compartments — exactly as the rig doc orders them, because F₀ is set from the spring calibration, not the at-rest reading.
4. **Execute the ten experiments** (rows 1–7: one-factor sweeps, interchangeability, 40-setting held-out check; rows 8–10 reuse those trials for feasibility labels and the abort rule).
5. **Damage-tolerance calibration on real books** (protocol §4.3) — the prerequisite for any feasibility claim stronger than the software F_lim stand-in.
6. **Real-shelf transfer (7b):** 15–20 insertion points, parity plot, hardcovers vs. paperbacks — this is where the regime-boundary question actually gets asked.
7. **Back-propagate the §4.2 resolutions into the earlier documents** at write-up time: the additive model into the paper draft and protocol §7.1 (with the F₀ = 0 runs called out as the test that discriminates it from the multiplicative form), Phase 2 rewritten as the 7b real-shelf study, and one instrumentation spec that matches the hardware actually on the bench.
8. **Later phases from the protocol:** coupled vs. two-stage timing (H5) and the 100-trial end-to-end integration with the vision system (H6).

---

## 7. Open items to confirm

- Which servo is physically on the bench right now (XM430 with feedback, or a hobby servo without)?
- Whether the collected November sweeps used the FSR (likely pipeline-quality only) — decide whether they enter the dataset or get re-run after the load-cell upgrade.
- The n → N reinterpretation is accepted per the document-order rule, so the 7b real-shelf parity plot is the planned test of force-chain effects. Revisit a multi-compartment bench variant only if that parity plot shows misfit that grows with row length.
- The website currently presents the paper draft's measurement framework as the method. Under the document-order rule the additive rig model is the current hypothesis, so the site's method section should adopt it — this is a change waiting on a go-ahead, since the site is live.
