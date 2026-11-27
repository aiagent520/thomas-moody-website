# FTC Season Journal

## November 2026

### Horizon hits No. 1 in Oregon

Team 36596 Horizon — the fully student-run team three of us founded this fall — is currently **No. 1 OPR in Oregon, No. 3 worldwide, and No. 1 worldwide in TeleOp rankings**. In a full-rules practice match with Team RevAmped we scored **401 points**; the official world record stands at 256 (ours is unofficial due to alliance selection).

I think this shows students can build a competitive robot without an experienced adult coach. What we won't know for a while is whether our real experiment works: passing knowledge from one generation of students to the next. We're recruiting younger students now so the team continues after the founders graduate.

What I built this season so far:

- **Dual-intake architecture** (co-designed) — an unconventional two-intake system that raised game-piece collection efficiency for the record-setting runs.
- **"Flower" intake with a mechanical lock** — a rigid intake that protects the servos from impacts. Intake success went from about 50% to **100% under repeated collisions**.
- **Shooter fix** — diagnosed a critical source of inconsistency; hit rate went from 30% to **80%**.

## September 2026

### Founding Team 36596 Horizon

Three of us started a new team where the engineering and organization are entirely student-led. The only adult is a student's parent who files paperwork.

We noticed that access to experienced mentors depends a lot on where students live. There are students who are really good at designing or programming but have no established team near them. We want to explore whether they can contribute remotely, with teammates implementing their designs. The team has grown to about seven students, each responsible for a different area.

I also started mentoring **FTC Team 7100** at Lincoln — about ten students, mostly freshmen and sophomores, 5–10 hours a week. My rule for them: every CAD constraint has to connect to the real world. If two rollers compress a ball, the gap is the ball diameter minus the compression you chose — not a random number that happens to turn the sketch black.

## April 2026

### Worlds — Division Semifinalist

Team 12599 Overcharged finished the FIRST World Championship as a **Division Semifinalist** with the **3rd Place Think Award**, after recovering from a five-match losing streak.

I was pit crew lead. With a couple of hours between matches:

- A collision broke the chain — I repaired it and added a bumper to prevent further damage.
- Repeated electrical disconnections — we checked connections until we found a loose DC connector, then secured it to reduce movement.
- The intake front broke — instead of reprinting the same part, I identified the weak connection between the two panels and changed the geometry to remove sharp corners.

A mechanism that can withstand collisions and be repaired quickly can be more valuable than one that is slightly faster under ideal conditions.

## March 2026

### State Championship — Winning Alliance

Oregon FTC State Championship: **Winning Alliance** and **3rd Place Inspire Award**. On to Worlds.

## Winter 2025–26

### The spindexer I argued against

The game rewarded scoring balls in a color pattern, so I designed a turntable transfer — a "spindexer" — that could sort them. I built several versions (one with a lifter, one with a kicker) and built the whole transfer around it. It sorted perfectly.

I still recommended we not use it. Sorting required the driver to count colors while intaking and make extra trips, which slowed our cycles *and our alliance partner*. The pattern points were worth less than faster cycles. It also jammed in 4 of 20 test runs versus 0 of 20 for the straight transfer — but that wasn't the deciding reason.

How well a mechanism performs its own task is not a good measure of how much it improves the robot. I spent a lot of time learning that, and that is kind of the point.

### Tuning the shooter with a regression

Roller compression drove shooting consistency: too little and the roller can't grip the ball; too much and the ball loses velocity and the motor can't recover between rapid shots. I swept compression while holding shooter speed and rotational inertia constant, measured the variation in landing position over three shots, and used **quadratic regression** to find the minimum-inconsistency point. We used that compression value in every shooter for the rest of the season.

The counter-roller itself took far-zone accuracy from **60% to 85%**.
