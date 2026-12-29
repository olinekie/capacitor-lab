# Capacitor Lab (Interaktywny kondensator)

This project is an interactive simulation of a **parallel-plate capacitor**. It allows users to explore how plate separation, plate area, and dielectric material affect capacitance ($C$) and visualize the electric field between the plates in real time.

## Project Context
Developed for physics classes (`Fizyka Ogólna — FOGT`, `Telekomunikacja`) at the [**Warsaw University of Technology**](https://eng.pw.edu.pl/) (`Politechnika Warszawska`).

### Authors
- **Oliwia Wiącek** (343167) - [GitHub](https://github.com/olinekie)
- **Wiktor Górecki** (337330) - [GitHub](https://github.com/WiktorGorecki)

## The Mathematical Principle

The simulation models an ideal parallel-plate capacitor with plate area $A$, plate separation $d$, and a dielectric medium of relative permittivity $\varepsilon_r$.

### Capacitance Formula
The capacitance of a parallel-plate capacitor is given by:

$$C = \frac{\varepsilon_0 \varepsilon_r A}{d}$$

where:
- $\varepsilon_0 \approx 8.854 \times 10^{-12}\text{ F/m}$ is the vacuum permittivity,
- $\varepsilon_r$ is the relative permittivity of the dielectric material,
- $A$ is the area of each plate,
- $d$ is the distance between the plates.

### Parameter Dependencies
- Increasing plate area ($A$) increases capacitance ($C \propto A$).
- Increasing dielectric relative permittivity ($\varepsilon_r$) increases capacitance ($C \propto \varepsilon_r$).
- Increasing plate separation ($d$) decreases capacitance ($C \propto \frac{1}{d}$).

## Implementation Details
The web application includes:
- A **2D visualization** of the parallel-plate capacitor showing positive/negative plates, plate spacing, electric field, and live calculated capacitance (e.g., $44.27\text{ pF}$ for $d = 2.0\text{ mm}$, $A = 100\text{ cm}^2$, and $\varepsilon_r = 1.0$).
- Interactive controls for **distance ($d$)** from $0.5\text{ mm}$ to $10\text{ mm}$, **plate area ($A$)** from $10\text{ cm}^2$ to $200\text{ cm}^2$, and **dielectric materials**:
  - Vacuum: $\varepsilon_r = 1.0$
  - Air: $\varepsilon_r = 1.0006$
  - Teflon: $\varepsilon_r = 2.1$
  - Paper: $\varepsilon_r = 3.5$
  - Glass: $\varepsilon_r = 5.0$
  - Mica: $\varepsilon_r = 6.0$
- Plots and comparisons for capacitance versus distance, capacitance versus plate area, and dielectric comparisons, plus a reset to default settings.

## How to Run
The simulation is hosted online at [https://olinekie.github.io/capacitor-lab/](https://olinekie.github.io/capacitor-lab/). To run it locally, serve the project files through a local static web server (for example, `python3 -m http.server` or VS Code Live Server) rather than opening `index.html` directly via `file://` if your browser or assets require HTTP serving.