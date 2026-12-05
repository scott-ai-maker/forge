# Forge Athletic — NASM Edge Program Builder Template Library

**Brand:** Forge Athletic (Forge Athletic Performance, LLC)  
**Delivery Platform:** NASM Edge Coach Portal (`Libraries → Workouts / Programs → Build`)  
**Methodology:** NASM OPT™ (Optimum Performance Training) Model  
**Coverage:** **5 Client Goals × 3 Experience Levels × 5 Equipment Setups = 75 Complete Program Configurations**

---

## 1. Exact Mapping to Forge Athletic Client Intake Choices

Every template in this library maps 1:1 to the exact options selected on the Forge Athletic intake form (`components/ForgeLaunchPage.tsx` & `index.html`):

### Primary Goals (5)
| Code | Intake Option Label | Template Guide | Primary OPT™ Pathway |
| :--- | :--- | :--- | :--- |
| **`STR`** | Strength & Lean Muscle | [`01-strength-and-muscle.md`](./01-strength-and-muscle.md) | Phase 1 → Phase 2/3 → Phase 3/4 |
| **`FAT`** | Fat Loss & Conditioning | [`02-fat-loss-and-conditioning.md`](./02-fat-loss-and-conditioning.md) | Phase 1 PHA → Phase 2 Supersets → Metabolic Density |
| **`JNT`** | Joint-Friendly Strength & Mobility | [`03-joint-friendly-longevity.md`](./03-joint-friendly-longevity.md) | Phase 1 + CES → Phase 1/2 Longevity → Phase 2/3 Controlled |
| **`ATH`** | Athletic Conditioning & Stamina | [`04-athletic-performance.md`](./04-athletic-performance.md) | Phase 1 Athletic Base → Phase 2 + SAQ → Phase 4/5 Contrast |
| **`CON`** | Rebuild a Consistent Routine | [`05-consistent-routine.md`](./05-consistent-routine.md) | Phase 1 Express (30m) → Phase 1/2 Momentum → Phase 2/3 Veteran |

### Experience Levels (3)
| Code | Experience Level | Client Profile | Default OPT™ Starting Phase |
| :--- | :--- | :--- | :--- |
| **`BEG`** | Beginner | 0–6 months consistent lifting, new to structured resistance training, or returning after >6 months off | **Phase 1: Stabilization Endurance** |
| **`INT`** | Intermediate | 6–24 months consistent lifting, solid hinge/squat/push/pull mechanics, ready for progressive loading | **Phase 2: Strength Endurance** / **Phase 3: Muscular Development** |
| **`ADV`** | Advanced | 2+ years structured lifting, strong movement literacy, high recovery/work capacity | **Phase 3–5: Muscular Development / Maximal Strength / Power** |

### Equipment Access (5)
| Code | Intake Option Label | Assumed Gear Available | Key Programming Constraint Handled |
| :--- | :--- | :--- | :--- |
| **`COMM`** | Full Commercial Gym | Barbells, full DB rack, cables, machines, cardio ergs | Full exercise selection; prioritize efficient floor flow |
| **`HOME`** | Home Dumbbells / Bands / Bench | Adjustable DBs, flat/incline bench, looped resistance bands | Use bands for horizontal/vertical pulling & tension curves |
| **`GRG`** | Garage Gym (Barbell + Rack) | Barbell, power rack, bench, plates, pull-up bar, landmine/bands | No cable stacks or leg machines; leverage barbell, landmine & rack |
| **`APT`** | Apartment or Hotel Gym | DBs (often capped at ~50 lb), bench, dual cable/functional trainer, cardio | Compensate for 50 lb DB cap with unilateral, tempo & cable work |
| **`BW`** | Bodyweight / Minimal Gear | Floor, sturdy chair/step, towel/doorframe/backpack (optional mini-band) | Progress via leverage, unilateral bias, pauses & eccentric tempo |

---

## 2. Smart NASM Edge Build Strategy (Save 15+ Hours!)

Building 75 programs from scratch in NASM Edge would violate the `< 8 hours/week` coaching guardrail in `launch_ops.md`. Use this **two-stage rollout**:

### Stage 1 — Pre-Launch Core 15 (Build Before January 1)
Build **1 Base Equipment Template (`COMM` or `HOME`)** for each of the **15 Goal × Level** tracks, OR build the **8 highest-frequency launch templates first**:
1. `FA | STR | INT | COMM | 4d`
2. `FA | STR | INT | HOME | 4d`
3. `FA | FAT | BEG | HOME | 3d`
4. `FA | FAT | INT | COMM | 4d`
5. `FA | JNT | BEG | HOME | 3d`
6. `FA | JNT | INT | COMM | 3d`
7. `FA | CON | BEG | BW | 3d`
8. `FA | CON | BEG | HOME | 3d`

### Stage 2 — 3-Minute Duplicate-and-Swap Inside NASM Edge
When a new client signs up with any of the other 75 combinations:
1. Open NASM Edge Web Portal → **Libraries → Programs** (or **Workouts**).
2. Find the matching **Goal + Experience Level** base template.
3. Click **Duplicate** and rename using the exact convention below.
4. Open the corresponding Goal file in this folder and swap each exercise straight down the client's **Equipment Column** (`COMM`, `HOME`, `GRG`, `APT`, or `BW`). All sections, sets, reps, tempos, rests, and notes stay intact!
5. Save it back into your **Libraries** — after Month 1, your full active library builds itself organically with zero wasted prep time.

---

## 3. Standard NASM Edge Naming Convention

Use strict prefixes so NASM Edge's alphabetical library list stays spotless:

- **Program Name:** `FA | [GOAL] | [LEVEL] | [EQUIP] | [DAYS]d ([OPT])`
  - Example: `FA | STR | BEG | HOME | 3d (OPT P1)`
  - Example: `FA | ATH | ADV | GRG | 4d (OPT P5)`
- **Individual Workout Name:** `[GOAL]-[LEVEL]-[EQUIP] — D[1-4]: [Focus]`
  - Example: `STR-BEG-HOME — D1: Full Body A`
  - Example: `FAT-INT-APT — D2: Upper Strength-Endurance`

---

## 4. NASM Edge Workout Builder Section Blueprint

Every workout in this library uses the exact **5-block NASM Edge Workout Builder order**:

1. **Warm-Up** *(5–10 min)* — SMR (Foam Roll / Lacross Ball) + Static/Active/Dynamic Mobility + Cardio Ramp
2. **Activation (Core / Balance / Plyo / SAQ)** *(5–10 min)* — Phase-matched stabilization, core bracing, landing mechanics, or speed/agility primer
3. **Resistance Training** *(20–35 min)* — Primary movement patterns (Squat, Hinge, Push, Pull, Unilateral, Carry/Accessory)
4. **Conditioning / Finisher** *(0–15 min, goal-dependent)* — Zone 2 aerobic, intervals, PHA finisher, or daily step anchor
5. **Cool-Down** *(3–5 min)* — Down-regulation nasal breathing + targeted static stretching

---

## 5. NASM OPT™ Acute Variables Quick Reference

| OPT Phase | Target Level | Sets | Reps | Tempo (Ecc/Iso/Con/Top) | Rest | Intensity / RPE |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| **Phase 1: Stabilization Endurance** | Beginner / Longevity Base | 2–3 | 12–15 (up to 20) | `4/2/1/1` or `3/1/1/0` | 30–60s | 50–70% 1RM · RPE 6–7 |
| **Phase 2: Strength Endurance** | Intermediate (Superset) | 2–4 | **A:** 8–12 (Str) <br>**B:** 12–15 (Stab) | **A:** `2/0/2/0` <br>**B:** `4/2/1/1` | 0s intra / 60s pair | 70–80% 1RM · RPE 7–8 |
| **Phase 3: Muscular Development** | Int / Adv Hypertrophy | 3–4 | 6–12 | `2/0/2/0` or `3/0/1/0` | 60–90s | 75–85% 1RM · RPE 7.5–8.5 |
| **Phase 4: Maximal Strength** | Advanced Primary Lifts | 4–5 | 3–5 | `2/0/X/0` (Controlled/Fast) | 2–3 min | 85–95% 1RM · RPE 8–9 |
| **Phase 5: Power** | Advanced Contrast (Superset) | 3–4 | **A:** 3–5 (Str) <br>**B:** 6–8 (Power) | **A:** `2/0/X/0` <br>**B:** `X/0/X/0` (Explosive) | 0–15s intra / 2 min pair | **A:** 85%+ · **B:** Light/BW Explosive |

---

## 6. Standard 4-Week Progression Block (Built into Every Template)

Paste this into the **Program Notes** inside NASM Edge so clients understand weekly progression:
- **Week 1 (Baseline & Groove):** Hit the bottom of the rep range at RPE 6.5–7. Log every weight cleanly in NASM Edge.
- **Week 2 (Rep Progression):** Keep Week 1 weight; add +1–2 reps per set with identical tempo and form.
- **Week 3 (Load / Density Progression):** Once top of rep range is reached cleanly, add +2.5–5 lb (upper) or +5–10 lb (lower), OR trim 10s rest (Fat Loss / Conditioning tracks).
- **Week 4 (Peak or Deload):**
  - *Beginner / Consistent Routine / Longevity:* Consolidate Week 3 loads (or drop 1 set if fatigue is high).
  - *Intermediate / Advanced:* Push top sets to RPE 8.5, then schedule a 30% volume deload in Week 5 before rotating to the next OPT phase.

---

## 7. Weekly Availability Adaptation Rule (Handling Custom Client Schedules)

Because Forge Athletic clients enter free-text availability (e.g., *"2 days/wk, 30 min"* or *"5 days/wk, 60 min"*):
- **2 Days/Week:** Use **Day 1 + Day 2** of any 3-day Full Body template; add a 20-min Zone 2 walk/ride on 2 non-lifting days.
- **3 Days/Week:** Run any 3-day Full Body template Mon / Wed / Fri (or Tue / Thu / Sat).
- **4 Days/Week:** Run any 4-day Upper/Lower or Athletic template Mon / Tue / Thu / Fri.
- **5 Days/Week:** Run a 4-day template + add **Day 5: 30–40 min Zone 2 Cardio + Mobility + Core**.
- **30-Min Time Crunch Override:** Keep Warm-Up (4 min) + Main Resistance Block (cut from 3–4 sets down to **2 quality working sets** paired as antagonist supersets) + 2-min Cool-Down.

---

## 8. Fast Joint & Injury Substitution Cheat Sheet (For Async Weekly Edits)

| Client Limitation | Avoid / Flag | Immediate NASM-Safe Swap (All Equipment) |
| :--- | :--- | :--- |
| **Anterior Knee Pain** | Deep forward-knee lunges, leg extensions, jump squats | Box Squat (to parallel), Glute Bridge / Hip Thrust, RDL, Reverse Sled Drag / Wall Sit Isometrics |
| **Lower Back Sensitivity** | Conventional floor deadlift, heavy back squat, sit-ups | Trap Bar / Elevated RDL, Goblet/Belt/Split Squat, Bird-Dog, Dead Bug, Pallof Press, Chest-Supported Row |
| **Shoulder Impingement** | Behind-neck press, upright rows, wide flat barbell bench | Neutral-Grip DB Floor/Incline Press, Landmine Press, Face Pulls, Band Pull-Aparts, Chest-Supported Row |
| **Wrist / Elbow Tendonitis** | Straight-bar curls, flat-hand push-ups, front rack clean grip | Neutral-Grip DBs/Handles, Push-Ups on Hex DBs/Parallettes, Cable/Band Hammer Curls, Safety/Goblet Hold |
| **Ankle Mobility Deficit** | Deep flat-foot squat, plyometric rebounds | Heel-Elevated Goblet/Barbell Squat (1–2" wedge/plates), Split Squat, Ankle Dorsiflexion Mobilization |

---

## 9. Complete 75-Template Master Matrix

| Goal File | Levels | Equipment Variants per Level | Total Templates |
| :--- | :--- | :--- | :---: |
| [`01-strength-and-muscle.md`](./01-strength-and-muscle.md) | `BEG`, `INT`, `ADV` | `COMM`, `HOME`, `GRG`, `APT`, `BW` | **15** |
| [`02-fat-loss-and-conditioning.md`](./02-fat-loss-and-conditioning.md) | `BEG`, `INT`, `ADV` | `COMM`, `HOME`, `GRG`, `APT`, `BW` | **15** |
| [`03-joint-friendly-longevity.md`](./03-joint-friendly-longevity.md) | `BEG`, `INT`, `ADV` | `COMM`, `HOME`, `GRG`, `APT`, `BW` | **15** |
| [`04-athletic-performance.md`](./04-athletic-performance.md) | `BEG`, `INT`, `ADV` | `COMM`, `HOME`, `GRG`, `APT`, `BW` | **15** |
| [`05-consistent-routine.md`](./05-consistent-routine.md) | `BEG`, `INT`, `ADV` | `COMM`, `HOME`, `GRG`, `APT`, `BW` | **15** |
| **TOTAL LIBRARY** | **3 Levels** | **5 Equipment Setups** | **75** |
