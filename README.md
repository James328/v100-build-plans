# Dual V100 build plans

Two plans for one local AI box: a pair of Tesla V100 16GB SXM2 GPUs, water-cooled, in a Mac Pro 3,1 (A1186) case with its shelf removed. The main model is **Qwen4-35B-A3B**, with mainline **llama.cpp** as the dependable floor and **Basalt**, through its V100 ports, as the fast option.

> [!TIP]
> **See the full build plans, with diagrams, benchmarks and printable duct files:**
> **[james328.github.io/v100-build-plans →](https://james328.github.io/v100-build-plans/)**

| | [Plan 1: Dell Precision 3630](https://james328.github.io/v100-build-plans/d3630/) | [Plan 2: GA-X99-UD4](https://james328.github.io/v100-build-plans/ud4/) |
|---|---|---|
| Render | <img src="d3630/img/render-3630-water.jpg" alt="Concept render of plan 1: two water-cooled V100s on the Dell 3630 board" width="400"> | <img src="ud4/img/render-ud4-water.jpg" alt="Concept render of plan 2: two water-cooled V100s and a P40 on the GA-X99-UD4 board" width="400"> |
| CPU | Xeon E-2124 | Xeon E5-2690 v4 |
| RAM | 64 GB DDR4 ECC, dual-channel | 128 GB DDR4, quad-channel |
| GPUs | 2× V100 at x16 + x4 | 2× V100 at x16 + x8, P40 24GB at x8 |
| Power caps | V100s 185–190 W | V100s 165–175 W, P40 145–155 W |
| Qwen4 speed on Basalt, one V100 (est.) | 115–125 tok/s | 115–125 tok/s |

Both share the case, the V100s, one Bykski 360 mm water loop, an EVGA 1000 G2 power supply and the drives. Plan 1 comes first, and its benchmark decides whether plan 2 is worth building.

These are concepts. Nothing is cut yet, and the renders aren't to scale. The UD4 render still shows the shelf, which comes out in both plans.

## Open problem: card height

- **Plan 1:** there's about 55 mm per card. A V100 with its water block and a 90° fitting needs an estimated 58–62 mm, so shorter fittings may be needed.
- **Plan 2:** the P40's slot sits between the two V100s, with about 35 mm per card. It doesn't fit there with these blocks, so it needs a riser, thinner blocks or another machine.

## Pages

- [One-card test](https://james328.github.io/v100-build-plans/one-card/): install Linux, build basalt-volta and measure one V100 in the 3630
- [Water loop](https://james328.github.io/v100-build-plans/cooling/): loop order, height figures, parts and prices, risks
- [Mounting](https://james328.github.io/v100-build-plans/heatsinks/): paste, torque, imprint test and burn-in for bare V100s
- [Roadmap](https://james328.github.io/v100-build-plans/roadmap/): models, software stack and next steps

Speeds are estimates from published results on other machines.
