# Dual V100 on a Dell Precision 3630

<p align="center"><img src="d3630/img/render-3630-revc-water.jpg" alt="Concept render of the opened Mac Pro 3,1 case: a 360 mm radiator with three fans at the front, a pump and reservoir beside it, two water-cooled Tesla V100s in the upper slots of the Dell Precision 3630 board, and an ATX power supply in the upper rear bay" width="720"></p>

This is the first version of a local AI box: two Tesla V100 16GB SXM2 modules running **Qwen4-35B-A3B** on mainline **llama.cpp**, planned for a converted Mac Pro 3,1 (A1186) case. The machine is the test bed for V100 tuning, and its benchmark decides whether an NVLink board or the GA-X99-UD4 upgrade is worth buying.

The current layout is **Rev C, water-cooled**. It's still a concept: the case isn't cut and the cooling parts aren't bought. The render isn't to scale and leaves out the CPU cooler.

> [!TIP]
> **See the full build plans, with diagrams, benchmarks and printable duct files:**
> **[james328.github.io/v100-build-plans →](https://james328.github.io/v100-build-plans/)**

<p align="center">
  <a href="https://james328.github.io/v100-build-plans/"><img src="https://img.shields.io/badge/View_the_build_plans-1240e0?style=for-the-badge&logo=github&logoColor=white" alt="View the build plans" height="40"></a>
  <a href="https://james328.github.io/v100-build-plans/d3630/"><img src="https://img.shields.io/badge/Dell_3630_plan-0b0d12?style=for-the-badge" alt="Dell 3630 plan" height="40"></a>
</p>

## Hardware

| Part | Choice |
|---|---|
| Board | Dell Precision 3630, rotated 180° with I/O at the rear |
| CPU | Intel Xeon E-2124, 4 cores, with an air cooler |
| RAM | 64 GB DDR4-2666 ECC UDIMM, dual-channel |
| GPUs | 2× Tesla V100 16GB SXM2 on SXM2-to-PCIe adapters, straight in the board: #1 in slot 1 (x16), #2 in slot 4 (x4) |
| Cooling | Water: both cards on one 360 mm front radiator. A sealed kit is first choice, a custom loop is the backup |
| Power | One modular 1000 W ATX supply in the upper rear bay |
| Software | Ubuntu Server (headless), NVIDIA driver 580, CUDA 12.x, llama.cpp built for `sm_70` |

## How it runs

llama.cpp splits the model's layers across both cards, and all of the experts fit in the 32 GB of VRAM. The model's n-gram table (about 11.5 GB) stays in system RAM or on NVMe. Little data passes between the cards, so V100 #2 should run fine on its x4 link.

```
-ngl 999 -sm layer -fa on -c 131072 -ctk q8_0 -ctv q8_0 \
-ot per_layer_token_embd=CPU --load-mode mmap --lazy-mode on \
--spec-type draft-mtp --spec-draft-n-max 2
```

The [Dell 3630 plan](https://james328.github.io/v100-build-plans/d3630/#tune) has the full build and launch commands.

## Expected performance (estimates)

| Setup | Generation | Long-prompt processing |
|---|---|---|
| **3630, Qwen4-35B-A3B with MTP** | 90–100 tok/s | to measure |
| 3630, dense 27B Q4 (fallback) | 31–34 tok/s, 55–60 with MTP | 800–1,200 tok/s |
| HP workstation, RTX 4500 Ada, Qwen3.8-Flash-Next (measured) | 41.8 tok/s | 2,316 tok/s at 131K |

The rows use different models, so they don't compare the hardware directly. The plan includes a benchmark protocol and a results sheet to replace these estimates with measured numbers.

## Watch points

- **Height:** there's only about 55 mm per card between the slots. Water blocks with tall 90° fittings need an estimated 58–62 mm, so measure an adapter with its V100 fitted before ordering.
- **Heat:** start both cards at a 185 W cap. V100 memory throttles at 85 °C.
- **Leaks:** run the pump for 24 hours with the board and GPUs unpowered before first use.
- **No slot for the P40:** the second V100 takes the slot planned for the P40 helper card.
- **Dell quirks:** the BIOS may stop at boot without its front panel and fans connected. Forum users report a standard 24-pin power socket, so check the real board.

The earlier air-cooled layout (Rev B) is kept as the fallback on the [Dell 3630 page](https://james328.github.io/v100-build-plans/d3630/#revb).

## Next step

The [GA-X99-UD4 plan](https://james328.github.io/v100-build-plans/ud4/) adds more GPU slots, quad-channel memory and 128 GB of RAM. It's bought only if the benchmark calls for it, and it still shows the older air-cooled layout.
