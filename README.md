# Dual V100 LLM Workstation

<p align="center"><img src="d3630/img/render-3630.jpg" alt="Concept render of the converted Mac Pro 3,1 with two copper-cooled Tesla V100 SXM2 modules in the upper bay and the Dell Precision 3630 board below" width="720"></p>

This is the first version of a local AI box: two Tesla V100 16GB SXM2 modules running **Qwen3.8-Flash-Next** with **Strata**, built into a converted Mac Pro 3,1 (A1186) case. The machine is the test bed for V100 tuning and for benchmarking against a company HP workstation, before any money goes into the GA-X99-UD4 upgrade.


> [!TIP]
> **See the full build plans, with diagrams, benchmarks and printable duct files:**
> **[james328.github.io/v100-build-plans →](https://james328.github.io/v100-build-plans/)**


<p align="center">
  <a href="https://james328.github.io/v100-build-plans/"><img src="https://img.shields.io/badge/View_the_build_plans-1240e0?style=for-the-badge&logo=github&logoColor=white" alt="View the build plans" height="40"></a>
  <a href="https://james328.github.io/v100-build-plans/d3630/"><img src="https://img.shields.io/badge/Dell_3630_plan-0b0d12?style=for-the-badge" alt="Dell 3630 plan" height="40"></a>
</p>

<p align="center"><img src="d3630/img/cutaway-3630.jpg" alt="Side cutaway of the Mac Pro 3,1 with both V100s on server heatsinks in the upper bay and risers down to the Dell Precision 3630 board" width="720"></p>

## Hardware
 
| Part | Choice |
|---|---|
| Board | Dell Precision 3630, rotated 180° with I/O at the rear |
| CPU | Intel Xeon E-2124, 4 cores, with a tower air cooler |
| RAM | 64 GB DDR4-2666 ECC UDIMM, dual-channel |
| GPUs | 2× Tesla V100 16GB SXM2 on SXM2-to-PCIe adapters: #1 on x16, #2 on x4 |
| Cooling | 2× 9 cm copper server heatsinks with 80 mm fans, front-to-back airflow |
| Power | Dell R720 1100 W server PSU, PCIe breakout board, 300 W PicoPSU |
| Software | Linux, NVIDIA driver 580, CUDA 12.x, Strata built for `sm_70` |
 
## How it runs
 
Strata splits the model's layers across both cards. Data passes between them only once per verify window, through system RAM, so V100 #2 runs fine on its x4 link. Each card caches the experts for its own layers, so two 16GB cards hold about twice as many experts as one.
 
```
--gpus 0,1 --layer-split auto --spec 2 --prefill 1024   # plus int8 KV cache
```
 
## Expected performance (estimates)
 
| Setup | Generation | Long-prompt processing |
|---|---|---|
| HP: RTX 4500 Ada, UD-Q4_K_XL (measured) | 41.8 tok/s | 2,316 tok/s at 131K |
| 3630, Strata-V100 fork, Q2/IQ3 | 45–60 tok/s | 500–850 tok/s |
| 3630, upstream Strata, UD-IQ4_XS (if it fits) | 28–40 tok/s | 700–1,000 tok/s |
 
Generation should land near the HP's. Long prompts will run at roughly a third to half of the HP's speed. The plan includes a benchmark protocol and a results sheet to replace these estimates with measured numbers.
 
## Watch points
 
- **Heat:** V100 #2 breathes #1's exhaust, and V100 memory throttles at 85 °C. Cap the cards at 200–250 W and log memory temperatures.
- **Memory:** 64 GB fits the Q2–IQ3 models comfortably. UD-IQ4_XS will be tight.
- **Dell quirks:** the 3630 uses Dell's own main power connector, so the PicoPSU needs an adapter. The BIOS may also refuse to boot without its front panel and fans connected.

<p align="center"><img src="heatsinks/img/layoutC-staggered.svg" alt="Top view of the upper bay with the V100s staggered and split into two parallel air lanes, so each card gets fresh air" width="720"></p>
 
## Next step
 
The [GA-X99-UD4 plan](https://james328.github.io/v100-build-plans/ud4/) keeps the same case, GPU bay, cooling and power. It adds x16 slots for both cards, quad-channel memory and 128 GB of RAM.

<p align="center"><img src="ud4/img/cutaway-ud4.jpg" alt="Side cutaway of the Mac Pro 3,1 with both V100s on server heatsinks in the upper bay and risers down to the GA-X99-UD4 board" width="720"></p>
 
