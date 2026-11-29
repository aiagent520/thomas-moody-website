# 1.21 — Description of Research Project #2 (shelving robot) — draft 2026-11-28

Base: the author-approved 1.5 text from V5, updated to the current state of the project
(test bench built, computer vision v2 running, additive force model per the rig design
of record, first data collected 11/2026). Limit 3,600 characters.

Note on ordering: in V5 the shelving robot was Project #1 (1.5) and forecasting was
Project #2 (1.21). If shelving becomes #2, the forecasting description moves to 1.5,
and the header fields (1.17–1.20), dates (1.22), location (1.23–1.24), involvement
(1.25–1.27), collaboration (1.28), and most-important-learning (1.31) swap with it.

---

Organizing objects in homes is hard for robots because the available space rarely matches the object being placed. A packed bookshelf has no slot waiting for the next book, so before the robot can insert anything, it first has to create space. My research question is whether a robot can decide, from the forces it measures while first opening a gap, whether completing the insertion is feasible. The reason geometry alone cannot answer this is that two gaps of the same size can require very different forces to open, depending on friction and how tightly the objects are packed. As far as I can find, a measured force model of gap creation in compressed object arrays has not been characterized in the literature.

In my literature review, I found approaches that use the object being inserted to wedge space open, which can cause damage or jamming, and approaches that use two manipulators, which need room for both arms. Several rely on geometric planning or assumed contact mechanics rather than measured forces. My design is a single end effector: a thin (about 1 mm) compliant lead-in tip that bends to find the seam between two objects, with spreading plates behind it that open the gap, so one mechanism creates space, evaluates feasibility and inserts. Due to cost, the mechanism rides on a repurposed FTC drivetrain instead of a six-degree-of-freedom arm. I conceived the project and do the design, electronics, programming and experiments myself, with monthly feedback from two mentors.

To measure force-displacement curves, I built a benchtop apparatus: a row of compartments compressed by a spring-loaded end stop, preload set with calibrated weights, friction set with interchangeable cover surfaces, and the spreader driven by a servo, logging synchronized force and position. Each trial writes one HDF5 file with the full time series and raw sensor counts, and a simulation of the rig writes identical files so the analysis pipeline is frozen before real data arrives. The working model is additive, F(x) = F0 + ks·x + µN (preload plus spring force plus sliding friction). I plan about 580 trials across ten experiments, each testing one term of the equation by regression, with 40 held-out settings to test prediction, then a transfer study on a real shelf, where paperbacks and magazines are the real test. Building the bench produced research problems of its own: the actuators spread a tightly packed row from the end of a lever arm, so I needed four large servos, and the spreading plates bend when supported from one end, so I have experimented with several force sensors.

The detection stage is running: a Raspberry Pi 5 finds book borders and candidate gaps at about 10 fps on live video, estimating each book's lean to search borders at the right angle, with shelf markers converting the chosen gap into millimetres and drive commands. Version 1 failed on low-contrast gaps; the major changes in version 2 came from watching it fail.

As of November 2026, the bench is finished and I have collected the first round of force-versus-gap data while varying preload and friction, but have not analyzed it yet. My hypothesis is an initial breakaway force to overcome static friction, a roughly linear increase as the gap opens, and a steep rise when the row cannot compress much further, which is the shape the additive model predicts. For rigid objects like books, I suspect the practical stopping point is where the force pattern changes and further spreading risks bending the tool, rather than where the books are damaged. These are hypotheses to test, not findings.
