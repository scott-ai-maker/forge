# Forge Athletic — NASM Edge Program Builder Template Library

**Brand:** Forge Athletic (Forge Athletic Performance, LLC)  
**Verified Against Live Portal:** `https://edge.nasm.org/libraries` (inspected live UI)  
**Methodology:** NASM OPT™ (Optimum Performance Training) Model  
**Coverage:** **5 Client Goals × 3 Experience Levels × 5 Equipment Setups = 75 Complete Program Configurations**

---

## 1. Live NASM Edge UI Architecture (Verified)

Inside **`edge.nasm.org` → `Libraries`**, there are **4 separate libraries**:
1. **Exercises** (`EDGE Exercises` & `My Exercises`) — Filterable by `Source`, `Body Region` (with Bodymap), and `Fitness Component` (`Balance`, `Bodyweight`, `Cardio`, `Core`, `Flexibility`, `Plyometric`, `Recovery`, `Resistance`, `Speed/Agility/Quickness`). *Note: Edge has NO Equipment filter—use the Search box.*
2. **Workouts** (`EDGE Workouts` & `My Workouts`) — Holds only `Workout Name` + the **6 fixed OPT sections**. *Note: `My Workouts` has NO Filter popover—only `Search` and `Most Recent`, so strict naming prefixes below are essential!*
3. **Supersets & Circuits** (`Super Sets` & `Circuits`) — Standalone reusable blocks (`Super Set Name`, `Reps` [rounds], `Add Exercise 1`, `Add Exercise 2`) that you can pair into workouts.
4. **Programs** (`EDGE Programs` & `My Programs`) — Bundles your saved Workouts with a `Program Name` and one of Edge's **8 exact `Category` dropdown options**.

### Exact 6 Fixed Sections in NASM Edge Workout Builder
Every workout in this library maps directly to Edge's 6 real sections:
1. **`Warm-Up`** *(SMR / Mobility / Dynamic Prep)*
2. **`Core / Balance / Plyometric`** *(Core bracing, single-leg balance, landing/plyo drills)*
3. **`Speed / Agility / Quickness`** *(Linear/lateral SAQ drills; leave empty on non-SAQ days)*
4. **`Resistance`** *(Primary lifts, accessories, circuits/supersets, and cardio conditioning blocks)*
5. **`Cool-Down`** *(Static stretching)*
6. **`Recovery`** *(Down-regulation nasal breathing, SMR flush, mobility decompression)*

### Exact Acute Variable Fields Supported per Exercise in NASM Edge
| NASM Edge Field | Exact Input Type in Edge | How Our Templates Map to It |
| :--- | :--- | :--- |
| **Sets** | Number (`1–99`) | Exact set count (e.g., `3`) |
| **Volume** | `Reps`, `Duration`, or `Distance` | Clearly tagged (e.g., `12 reps`, `30s duration`, `250m distance`) |
| **Tempo** | Dropdown ONLY: **`Slow`**, **`Medium`**, **`Fast`**, **`Explosive`**, **`N/A`** | Every row uses Edge's exact dropdown word! |
| **Rest** | `MM:SS` (`00:00` – `05:00`) | Every row uses Edge's exact `MM:SS` format (e.g., `01:00`, `00:00` for superset A) |
| **Unilateral** | Checkbox (`✓`) | Marked `(Unilateral ✓)` whenever reps/time are per side |
| **Resistance → Weight** | Number (optional) | Leave blank in templates; set per client on Week 1 |

> **Important Edge UI Gaps & Clean Workarounds:**
> - **No Workout/Program Notes box & No RPE/%1RM field in Edge:** Send the **4-Week Progression & RPE Guide** (Section 5 below) as your pinned **Day 1 Client Welcome Message** inside NASM Edge Chat (or in `Clients → Goals`), and use Edge's `1RM` calculator (`Clients → + Calculators`) when dialing in Phase 4/5 loads.
> - **Built-in Progressions & Regressions:** Clicking any exercise inside Edge opens its drawer with built-in **`Progressions`** and **`Regressions`**—great for instant 1-click joint swaps!
> - **No Equipment Filter in `Add Exercises`:** Search directly by equipment keyword (e.g., `"Dumbbell"`, `"Band"`, `"Cable"`, `"Barbell"`, `"Bodyweight"`, `"Stability Ball"`), or create custom lifts in `My Exercises` if a specific garage/bodyweight movement isn't listed.

---

## 2. Exact Mapping to Forge Athletic Client Intake Choices

### Primary Goals (5)
| Code | Intake Option Label | Template Guide | Primary OPT™ Pathway |
| :--- | :--- | :--- | :--- |
| **`STR`** | Strength & Lean Muscle | [`01-strength-and-muscle.md`](./01-strength-and-muscle.md) | Phase 1 → Phase 2/3 → Phase 3/4 |
| **`FAT`** | Fat Loss & Conditioning | [`02-fat-loss-and-conditioning.md`](./02-fat-loss-and-conditioning.md) | Phase 1 PHA → Phase 2 Supersets → Metabolic Density |
| **`JNT`** | Joint-Friendly Strength & Mobility | [`03-joint-friendly-longevity.md`](./03-joint-friendly-longevity.md) | Phase 1 + CES → Phase 1/2 Longevity → Phase 2/3 Controlled |
| **`ATH`** | Athletic Conditioning & Stamina | [`04-athletic-performance.md`](./04-athletic-performance.md) | Phase 1 Athletic Base → Phase 2 + SAQ → Phase 4/5 Contrast |
| **`CON`** | Rebuild a Consistent Routine | [`05-consistent-routine.md`](./05-consistent-routine.md) | Phase 1 Express (30m) → Phase 1/2 Momentum → Phase 2/3 Veteran |

### Experience Levels (3)
| Code | Experience Level | Intake Definition | Default OPT™ Phase |
| :--- | :--- | :--- | :--- |
| **`BEG`** | Beginner (`0–6 mo · Foundation`) | New to structured strength training, returning after 6+ months off, or locking in safe form & stability | **Phase 1: Stabilization Endurance** |
| **`INT`** | Intermediate (`6–24 mo · Progression`) | Training consistently 6+ months with confident squat/hinge/push/pull form | **Phase 2: Strength Endurance** / **Phase 3: Muscular Development** |
| **`ADV`** | Advanced (`2+ yrs · Peak Output`) | 2+ years structured lifting with strong mechanics and high work capacity | **Phase 3–5: Muscular Development / Maximal Strength / Power** |

### Equipment Access (5)
| Code | Intake Option Label | Assumed Gear Available | Key Programming Constraint Handled |
| :--- | :--- | :--- | :--- |
| **`COMM`** | Full Commercial Gym | Barbells, full DB rack, cables, machines, cardio ergs | Full exercise selection; efficient gym floor flow |
| **`HOME`** | Home Dumbbells / Bands / Bench | Adjustable DBs, flat/incline bench, looped resistance bands | Use bands for pulling & constant tension curves |
| **`GRG`** | Garage Gym (Barbell + Rack) | Barbell, power rack, bench, plates, pull-up bar, landmine/bands | No cables or leg machines; leverage barbell, rack & landmine |
| **`APT`** | Apartment or Hotel Gym | DBs (often capped at ~50 lb), bench, dual cable/functional trainer, cardio | Compensate for 50 lb DB cap with unilateral, `Slow` tempo & cables |
| **`BW`** | Bodyweight / Minimal Gear | Floor, sturdy chair/step, towel/doorframe/backpack (optional mini-band) | Progress via leverage, unilateral bias, pauses & `Slow` eccentrics |

### Exact NASM Edge Program Category Mapping (All 8 Real Edge Categories)
When creating a Program in **`Libraries → Programs → Add`**, select the exact `Category` dropdown value below:

| Goal \ Level | Beginner (`BEG`) | Intermediate (`INT`) | Advanced (`ADV`) |
| :--- | :--- | :--- | :--- |
| **`STR` (Strength & Muscle)** | `Beginners` | `Muscle Gain` | `Maximal Strength` |
| **`FAT` (Fat Loss & Conditioning)** | `General Fitness` | `Interval Training` | `Interval Training` |
| **`JNT` (Joint-Friendly Longevity)** | `Stabilization Endurance` | `Lifestyle` | `General Fitness` |
| **`ATH` (Athletic Performance)** | `Stabilization Endurance` | `Interval Training` | `Power` |
| **`CON` (Consistent Routine)** | `Beginners` | `Lifestyle` | `General Fitness` |

---

## 3. Search-Friendly NASM Edge Naming Convention

Because `My Workouts` has **no filter menu** (Search only), use this exact prefix format so typing `STR-INT` or `HOME` instantly surfaces the right workouts:

- **Program Name:** `FA | [GOAL] | [LEVEL] | [EQUIP] | [DAYS]d ([OPT])`
  - Example: `FA | STR | INT | COMM | 4d (OPT P2-3)`
- **Workout Name:** `[GOAL]-[LEVEL]-[EQUIP] — D[1-4]: [Focus]`
  - Example: `STR-INT-COMM — D1: Upper A`
- **Superset / Circuit Name (in `Libraries → Supersets & Circuits`):** `SS | [Pattern]` or `CIR | [Pattern]`
  - Example: `SS | Chest Str + Push Stab (COMM)`

---

## 4. Smart Build Strategy Inside NASM Edge (Under Your 8-Hr/Wk Cap)

### Stage 1 — Pre-Launch Core 8 (Build Before January 1)
1. `FA | STR | INT | COMM | 4d (OPT P2-3)` (`Category: Muscle Gain`)
2. `FA | STR | INT | HOME | 4d (OPT P2-3)` (`Category: Muscle Gain`)
3. `FA | FAT | BEG | HOME | 3d (OPT P1)` (`Category: General Fitness`)
4. `FA | FAT | INT | COMM | 4d (OPT P2)` (`Category: Interval Training`)
5. `FA | JNT | BEG | HOME | 3d (OPT P1+CES)` (`Category: Stabilization Endurance`)
6. `FA | JNT | INT | COMM | 3d (OPT P1-2)` (`Category: Lifestyle`)
7. `FA | CON | BEG | BW | 3d (OPT P1)` (`Category: Beginners`)
8. `FA | CON | BEG | HOME | 3d (OPT P1)` (`Category: Beginners`)

### Stage 2 — On-Demand Build & Equipment Swap (~3–5 Min per Variant)
1. Open the client's Goal file + Level section.
2. In NASM Edge **`Libraries → Workouts`**, open your closest existing workout (or `Copy` an `EDGE Workout` as a starting shell), save under the new `[GOAL]-[LEVEL]-[EQUIP]` name, and drag-swap exercises down the client's exact Equipment Column.
3. Bundle the workouts into a new Program in **`Libraries → Programs`**, assign the exact `Category`, and schedule it from **`Clients → [Client] → Schedule → (+) → Programs`**.

---

## 5. NASM Edge Tempo & Acute Variable Translation Key

| OPT Phase | Sets | Volume (`Reps`) | Edge `Tempo` Dropdown | Edge `Rest` (`MM:SS`) | Coach Chat Cue (RPE / Cadence) |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Phase 1: Stabilization** | `2–3` | `12–15` | **`Slow`** | `00:45` – `01:00` | RPE 6–7 · 4s down, 2s pause, 1s up |
| **Phase 2: Strength-Endurance** | `3` | A: `8–10` / B: `12–15` | A: **`Medium`** / B: **`Slow`** | A: `00:00` / B: `01:00` | RPE 7–8 · Pair Strength + Stability |
| **Phase 3: Muscular Dev** | `3–4` | `8–12` | **`Medium`** or **`Slow`** | `01:00` – `01:30` | RPE 7.5–8.5 · Controlled eccentric |
| **Phase 4: Maximal Strength** | `4–5` | `3–5` | **`Fast`** (controlled down, fast up) | `02:30` – `03:00` | RPE 8–9 · 85%+ 1RM, crisp reps |
| **Phase 5: Power Contrast** | `4` | A: `3–5` / B: `5–8` | A: **`Fast`** / B: **`Explosive`** | A: `00:15` / B: `02:00` | Max intent on B; zero grinding |

### Copy-Paste Day 1 Welcome Message (Since Edge Has No Program Notes Field)
> **Welcome to Week 1 inside NASM Edge!** Here is how we progress this 4-week block:
> - **Week 1 (Baseline):** Pick weights where you finish each set with **2–3 clean reps left in the tank** and log every weight in Edge.
> - **Week 2 (Reps):** Keep Week 1 weight and add **+1–2 reps** per set with the same tempo (`Slow` = 3–4s lowering with a pause; `Medium` = 2s down / 2s up).
> - **Week 3 (Load):** Once you hit the top of the rep range cleanly, add **+2.5–5 lb** (upper) or **+5–10 lb** (lower).
> - **Week 4 (Consolidate/Peak):** Push top sets cleanly (never sloppy) and message me any tight joints or short-time days so I can adjust your schedule.

---

## 6. Weekly Schedule Adaptation & Joint Quick-Swaps

### Schedule Rules (Client Calendar in `Clients → Schedule`)
- **2 Days/Week:** Schedule **D1 + D2** of a 3-day Full Body program + 2 Zone 2 walk/ride cardio exercises.
- **3 Days/Week:** Schedule **D1 / D2 / D3** (Mon / Wed / Fri).
- **4 Days/Week:** Schedule **D1 / D2 / D3 / D4** (Mon / Tue / Thu / Fri).
- **5 Days/Week:** Schedule a 4-day program + Day 5 Zone 2 Cardio (`30–40 min`) + `Recovery` mobility workout.
- **30-Min Crunch Day:** Tell client via Edge Chat to perform **2 sets** instead of 3–4 on `Resistance` exercises.

### Joint / Injury Quick-Swaps *(Also check Edge's built-in `Regressions` tab inside each Exercise!)*
| Client Limitation | Avoid | Immediate NASM-Safe Swap |
| :--- | :--- | :--- |
| **Anterior Knee Pain** | Deep forward lunges, leg extensions, jump squats | Box Squat (to parallel), Glute Bridge / Hip Thrust, RDL, Wall Sit (`Duration: 30s`) |
| **Lower Back Sensitivity** | Floor deadlift, heavy back squat, sit-ups | Trap Bar / Elevated RDL, Goblet/Split Squat, Bird-Dog, Dead Bug, Pallof Press, Chest-Supported Row |
| **Shoulder Impingement** | Behind-neck press, upright row, wide flat barbell bench | Neutral-Grip DB Floor/Incline Press, Landmine Press, Face Pull, Band Pull-Apart, Chest-Supported Row |
| **Wrist / Elbow Tendonitis** | Straight-bar curls, flat-hand push-ups, front rack grip | Neutral-Grip DBs, Push-Ups on Hex DBs, Cable/Band Hammer Curls, Goblet Hold |
| **Ankle Mobility Deficit** | Deep flat-foot squat, plyo rebounds | Heel-Elevated Squat (1–2" wedge/plates), Split Squat, Ankle Dorsiflexion Rocks |

---

## 7. Complete 75-Template Master Matrix

| Goal File | Levels | Equipment Variants per Level | Total Templates |
| :--- | :--- | :--- | :---: |
| [`01-strength-and-muscle.md`](./01-strength-and-muscle.md) | `BEG`, `INT`, `ADV` | `COMM`, `HOME`, `GRG`, `APT`, `BW` | **15** |
| [`02-fat-loss-and-conditioning.md`](./02-fat-loss-and-conditioning.md) | `BEG`, `INT`, `ADV` | `COMM`, `HOME`, `GRG`, `APT`, `BW` | **15** |
| [`03-joint-friendly-longevity.md`](./03-joint-friendly-longevity.md) | `BEG`, `INT`, `ADV` | `COMM`, `HOME`, `GRG`, `APT`, `BW` | **15** |
| [`04-athletic-performance.md`](./04-athletic-performance.md) | `BEG`, `INT`, `ADV` | `COMM`, `HOME`, `GRG`, `APT`, `BW` | **15** |
| [`05-consistent-routine.md`](./05-consistent-routine.md) | `BEG`, `INT`, `ADV` | `COMM`, `HOME`, `GRG`, `APT`, `BW` | **15** |
| **TOTAL LIBRARY** | **3 Levels** | **5 Equipment Setups** | **75** |
