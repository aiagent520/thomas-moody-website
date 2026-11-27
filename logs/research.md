# Research Log — Autonomous Shelving

> **The project in one sentence:** a single mechanism that opens a gap between tightly packed books and inserts a new one — and an empirical force model that lets the robot decide *before it pushes* whether the insertion is possible.

## November 2026

### First data off the bench

The benchtop apparatus is built, and I've collected the **first round of force-versus-gap data**, varying preload (with weights) and friction (with interchangeable cover surfaces). Not analyzed yet — that's next.

My hypothesis for the force curve has three parts:

1. an initial **breakaway force** to overcome static friction,
2. a roughly **linear increase** as the gap opens,
3. a **steep rise** when the row can't be compressed much further.

For rigid objects like books, I suspect the practical stopping point is where the force pattern changes and further spreading risks bending the tool excessively — not where the books themselves get damaged. If that's right, the tool's own deflection becomes the feasibility signal.

Test plan: books first (relatively rigid), then cardboard boxes, then folded towels. Regression on the force curves — peak force, slope, onset of nonlinearity — then test the model on configurations it wasn't built from.

### What building the bench taught me

I had to build the machine *and* the test bench before a single data point existed. Two problems that turned out to be research problems of their own:

- **Torque-to-weight.** The actuators sit at the back of the inserter, so they spread a tightly packed row at the end of a lever arm. I needed four large servos. Bigger actuators add weight, which demands more torque — the same loop that makes humanoid arms so hard. It's why so many humanoid demos are light-duty.
- **Measuring force from a bending plate.** The spreading plates flex when supported from one end, so I'm measuring force deep between two books while my own instrument deforms. I've been through several types of force sensors.

## Summer 2026

### The idea, and what the literature says

Organizing objects in homes is hard for robots because the available space rarely matches the object being placed. Reliable placement may require *creating* space first, then inserting.

From the literature review: some approaches use the object itself to wedge space open — which risks damage and jamming. Others use two manipulators — which needs room for both arms. And several rely on geometric planning or assumed contact mechanics rather than measured forces. A heavy warehouse arm can brute-force accuracy; a home robot can't.

My design: a thin (~1 mm) **compliant lead-in tip** that bends to find the seam between two objects, with **spreading plates** behind it that open the gap. Three stages: create space → evaluate feasibility → insert. Due to cost, the mechanism rides on a repurposed FTC drivetrain instead of a six-degree-of-freedom arm. Computer vision for finding insertion locations comes later.

The key observation driving the whole project: two gaps of the same size can require very different forces depending on friction and packing. Geometry alone can't tell the robot whether continuing is feasible — force measured during the initial spread might.
