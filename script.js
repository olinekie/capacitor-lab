
// ==========================================
// CAPACITOR LAB - PHYSICAL MODEL
// ==========================================

// Permittivity of vacuum [F/m]
const EPSILON_0 = 8.854e-12;

// Default experiment parameters
const DEFAULTS = {
    distance: 2,
    area: 100,
    material: "1"
};

// HTML elements
const distanceInput = document.getElementById("distance");
const areaInput = document.getElementById("area");
const materialInput = document.getElementById("material");

const distanceOutput = document.getElementById("distanceOutput");
const areaOutput = document.getElementById("areaOutput");
const epsilonValue = document.getElementById("epsilonValue");

const capacitanceDisplay = document.getElementById("capacitance");
const distanceLabel = document.getElementById("distanceLabel");

const simulation = document.getElementById("simulation");
const resetButton = document.getElementById("resetButton");

// Calculate capacitance
function calculateCapacitance() {

    // Read values from controls
    const distanceMM = Number(distanceInput.value);
    const areaCM2 = Number(areaInput.value);
    const epsilonR = Number(materialInput.value);

    // Convert units to SI
    const distanceM = distanceMM / 1000;
    const areaM2 = areaCM2 / 10000;

    // Parallel plate capacitor formula
    const capacitanceF =
        (EPSILON_0 * epsilonR * areaM2) / distanceM;

    // Convert Farads to picofarads
    const capacitancePF = capacitanceF * 1e12;

    // Update displayed values
    capacitanceDisplay.textContent =
        capacitancePF.toFixed(2);

    distanceOutput.textContent =
        distanceMM.toFixed(1) + " mm";

    areaOutput.textContent =
        areaCM2 + " cm²";

    epsilonValue.textContent =
        "εr = " + epsilonR;

    distanceLabel.textContent =
        distanceMM.toFixed(1) + " mm";

    // Update visual representation
    updateVisualization(distanceMM, areaCM2, epsilonR);
    drawDistanceChart(areaCM2, epsilonR, distanceMM);
    drawAreaChart(distanceMM, epsilonR, areaCM2);
    drawMaterialChart(areaCM2, distanceMM, epsilonR);
}

// Update capacitor visualization

// Update capacitor visualization
function updateVisualization(distance, area, epsilonR) {

    // Map physical distance to visual spacing
    const visualGap = 12 + distance * 5;

    // Map plate area to visual width
    const visualWidth = Math.min(
        320,
        Math.max(140, 120 + area * 0.9)
    );

    simulation.style.setProperty(
        "--plate-gap",
        visualGap + "px"
    );

    simulation.style.setProperty(
        "--plate-width",
        visualWidth + "px"
    );

    // Define dielectric appearance
    const materials = {
        "1": {
            color: "transparent",
            border: "transparent",
            glow: "transparent"
        },
        "1.0006": {
            color: "#b9e8ff22",
            border: "#b9e8ff66",
            glow: "#b9e8ff22"
        },
        "2.1": {
            color: "#55d6a522",
            border: "#55d6a577",
            glow: "#55d6a533"
        },
        "3.5": {
            color: "#e7b66b33",
            border: "#e7b66b88",
            glow: "#e7b66b33"
        },
        "5": {
            color: "#60a5fa44",
            border: "#60a5faaa",
            glow: "#60a5fa44"
        },
        "6": {
            color: "#bd9bfa44",
            border: "#bd9bfaaa",
            glow: "#bd9bfa44"
        }
    };

    // Get selected material appearance
    const appearance = materials[epsilonR] || materials["1"];

    const dielectric = document.getElementById("dielectric");

    dielectric.style.setProperty(
        "--dielectric-color",
        appearance.color
    );

    dielectric.style.setProperty(
        "--dielectric-border",
        appearance.border
    );

    dielectric.style.setProperty(
        "--dielectric-glow",
        appearance.glow
    );
}


// Reset experiment
function resetExperiment() {

    distanceInput.value = DEFAULTS.distance;
    areaInput.value = DEFAULTS.area;
    materialInput.value = DEFAULTS.material;

    calculateCapacitance();
}

// Listen for user interactions
distanceInput.addEventListener(
    "input",
    calculateCapacitance
);

areaInput.addEventListener(
    "input",
    calculateCapacitance
);

materialInput.addEventListener(
    "change",
    calculateCapacitance
);

resetButton.addEventListener(
    "click",
    resetExperiment
);

function drawDistanceChart(areaCM2, epsilonR, currentDistance) {
    const canvas = document.getElementById("distanceChart");
    const ctx = canvas.getContext("2d");

    const width = canvas.width;
    const height = canvas.height;

    ctx.clearRect(0, 0, width, height);

    const margin = 60;
    const chartWidth = width - 2 * margin;
    const chartHeight = height - 2 * margin;

    const epsilon0 = 8.854e-12;
    const area = areaCM2 / 10000;

    const distances = [];
    const capacitances = [];

    for (let d = 0.5; d <= 10; d += 0.1) {
        const capacitance = (epsilon0 * epsilonR * area) / (d / 1000);
        distances.push(d);
        capacitances.push(capacitance * 1e12);
    }

    const maxC = Math.max(...capacitances) * 1.1;

    // Osie wykresu
    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 2;

    ctx.beginPath();
    ctx.moveTo(margin, margin);
    ctx.lineTo(margin, height - margin);
    ctx.lineTo(width - margin, height - margin);
    ctx.stroke();

    // Opisy osi
    ctx.fillStyle = "#ffffff";
    ctx.font = "13px Arial";
    ctx.fillText("C [pF]", 10, 25);
    ctx.fillText("d [mm]", width - 50, height - 15);

    // Linia wykresu
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 3;
    ctx.beginPath();

    distances.forEach((d, i) => {
        const x = margin + (d / 10) * chartWidth;
        const y = height - margin - (capacitances[i] / maxC) * chartHeight;

        if (i === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    });

    ctx.stroke();

    // Aktualny punkt pracy
    const currentC = (epsilon0 * epsilonR * area) / (currentDistance / 1000) * 1e12;

    const pointX = margin + (currentDistance / 10) * chartWidth;
    const pointY = height - margin - (currentC / maxC) * chartHeight;

    ctx.fillStyle = "#facc15";
    ctx.beginPath();
    ctx.arc(pointX, pointY, 6, 0, Math.PI * 2);
    ctx.fill();

    // Podpis punktu
    ctx.fillStyle = "#facc15";
    ctx.fillText(`${currentC.toFixed(2)} pF`, pointX + 10, pointY - 10);
}

function drawAreaChart(distanceMM, epsilonR, currentArea) {
    const canvas = document.getElementById("areaChart");
    const ctx = canvas.getContext("2d");

    const width = canvas.width;
    const height = canvas.height;

    ctx.clearRect(0, 0, width, height);

    const margin = 60;
    const chartWidth = width - 2 * margin;
    const chartHeight = height - 2 * margin;

    const epsilon0 = 8.854e-12;
    const distance = distanceMM / 1000;

    const areas = [];
    const capacitances = [];

    for (let a = 10; a <= 200; a += 2) {
        const area = a / 10000;
        const capacitance = (epsilon0 * epsilonR * area) / distance;

        areas.push(a);
        capacitances.push(capacitance * 1e12);
    }

    const maxC = Math.max(...capacitances) * 1.1;

    // Osie
    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 2;

    ctx.beginPath();
    ctx.moveTo(margin, margin);
    ctx.lineTo(margin, height - margin);
    ctx.lineTo(width - margin, height - margin);
    ctx.stroke();

    // Opisy osi
    ctx.fillStyle = "#ffffff";
    ctx.font = "13px Arial";
    ctx.fillText("C [pF]", 10, 25);
    ctx.fillText("A [cm²]", width - 60, height - 15);

    // Linia wykresu
    ctx.strokeStyle = "#a78bfa";
    ctx.lineWidth = 3;
    ctx.beginPath();

    areas.forEach((a, i) => {
        const x = margin + ((a - 10) / 190) * chartWidth;
        const y = height - margin - (capacitances[i] / maxC) * chartHeight;

        if (i === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    });

    ctx.stroke();

    // Aktualny punkt
    const currentC = (epsilon0 * epsilonR * (currentArea / 10000)) / distance * 1e12;

    const pointX = margin + ((currentArea - 10) / 190) * chartWidth;
    const pointY = height - margin - (currentC / maxC) * chartHeight;

    ctx.fillStyle = "#facc15";
    ctx.beginPath();
    ctx.arc(pointX, pointY, 6, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#facc15";
    ctx.fillText(`${currentC.toFixed(2)} pF`, pointX + 10, pointY - 10);
}



function drawMaterialChart(areaCM2, distanceMM, selectedMaterial) {
    const canvas = document.getElementById("materialChart");
    const ctx = canvas.getContext("2d");

    const materials = [
        { name: "Próżnia", epsilon: 1 },
        { name: "Powietrze", epsilon: 1.0006 },
        { name: "Teflon", epsilon: 2.1 },
        { name: "Papier", epsilon: 3.5 },
        { name: "Szkło", epsilon: 5 },
        { name: "Mika", epsilon: 6 }
    ];

    const epsilon0 = 8.854e-12;
    const area = areaCM2 / 10000;
    const distance = distanceMM / 1000;

    // Obliczanie pojemności dla każdego materiału
    materials.forEach(material => {
        material.capacitance =
            (epsilon0 * material.epsilon * area / distance) * 1e12;
    });

    const width = canvas.width;
    const height = canvas.height;

    ctx.clearRect(0, 0, width, height);

    const marginLeft = 65;
    const marginRight = 25;
    const marginTop = 35;
    const marginBottom = 65;

    const chartWidth = width - marginLeft - marginRight;
    const chartHeight = height - marginTop - marginBottom;

    const maxC = Math.max(...materials.map(m => m.capacitance)) * 1.2;

    // Osie wykresu
    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 2;

    ctx.beginPath();
    ctx.moveTo(marginLeft, marginTop);
    ctx.lineTo(marginLeft, height - marginBottom);
    ctx.lineTo(width - marginRight, height - marginBottom);
    ctx.stroke();

    // Opis osi
    ctx.fillStyle = "#ffffff";
    ctx.font = "13px Arial";
    ctx.fillText("C [pF]", 10, 20);

    // Linie pomocnicze
    for (let i = 0; i <= 4; i++) {
        const value = maxC * i / 4;
        const y = height - marginBottom - (value / maxC) * chartHeight;

        ctx.strokeStyle = "rgba(148, 163, 184, 0.2)";
        ctx.lineWidth = 1;

        ctx.beginPath();
        ctx.moveTo(marginLeft, y);
        ctx.lineTo(width - marginRight, y);
        ctx.stroke();

        ctx.fillStyle = "#b8c5d9";
        ctx.fillText(value.toFixed(1), 15, y + 4);
    }

    const slotWidth = chartWidth / materials.length;
    const barWidth = slotWidth * 0.55;

    materials.forEach((material, index) => {
        const barHeight = (material.capacitance / maxC) * chartHeight;

        const x = marginLeft + index * slotWidth + (slotWidth - barWidth) / 2;
        const y = height - marginBottom - barHeight;

        const isSelected = material.epsilon === selectedMaterial;

        // Kolor aktualnie wybranego materiału
        ctx.fillStyle = isSelected ? "#facc15" : "#38bdf8";

        ctx.fillRect(x, y, barWidth, barHeight);

        // Wartość nad słupkiem
        ctx.fillStyle = "#ffffff";
        ctx.font = "12px Arial";
        ctx.textAlign = "center";
        ctx.fillText(
            material.capacitance.toFixed(2),
            x + barWidth / 2,
            y - 8
        );

        // Nazwa materiału
        ctx.fillStyle = isSelected ? "#facc15" : "#cbd5e1";
        ctx.font = "11px Arial";
        ctx.fillText(
            material.name,
            x + barWidth / 2,
            height - marginBottom + 20
        );
    });

    ctx.textAlign = "left";

    // Zestawienie wartości pod wykresem
    const comparison = document.getElementById("materialComparison");

    comparison.innerHTML = materials.map(material => {
        const isSelected = material.epsilon === selectedMaterial;

        return `
            <div class="material-result ${isSelected ? "selected-material" : ""}">
                <span>${material.name} (εr = ${material.epsilon})</span>
                <strong>${material.capacitance.toFixed(2)} pF</strong>
            </div>
        `;
    }).join("");
}



calculateCapacitance();
