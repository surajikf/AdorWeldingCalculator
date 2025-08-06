// ADOR Welding Cost Calculator - Professional Theme

// Data for welding processes
const weldingProcesses = {
    GMAW: {
        name: "Gas Metal Arc Welding",
        operatingEfficiency: 0.98,
        arcEfficiency: 0.85,
        description: "High efficiency process with good penetration"
    },
    SMAW: {
        name: "Shielded Metal Arc Welding",
        operatingEfficiency: 0.95,
        arcEfficiency: 0.75,
        description: "Versatile process for various materials"
    },
    SAW: {
        name: "Submerged Arc Welding",
        operatingEfficiency: 0.99,
        arcEfficiency: 0.90,
        description: "High deposition rate process"
    },
    TIG: {
        name: "Tungsten Inert Gas Welding",
        operatingEfficiency: 0.92,
        arcEfficiency: 0.70,
        description: "High quality welds with precise control"
    }
};

// Data for materials
const materials = {
    "carbon-steel": {
        name: "Carbon Steel",
        density: 7850, // kg/m³
        defaultCost: 2.50, // $/kg
        description: "Most common structural material"
    },
    "stainless-steel": {
        name: "Stainless Steel",
        density: 8000, // kg/m³
        defaultCost: 8.00, // $/kg
        description: "Corrosion resistant material"
    },
    "nickel-alloy": {
        name: "Nickel Alloy",
        density: 8900, // kg/m³
        defaultCost: 25.00, // $/kg
        description: "High temperature and corrosion resistance"
    },
    "aluminium-alloy": {
        name: "Aluminium Alloy",
        density: 2700, // kg/m³
        defaultCost: 4.50, // $/kg
        description: "Lightweight material with good conductivity"
    }
};

// Joint type data
const jointTypes = {
    "square-butt": {
        name: "Square Butt",
        geometryFactor: 1.0,
        description: "Simple butt joint with square edges"
    },
    "y-groove": {
        name: "Y Groove",
        geometryFactor: 1.2,
        description: "Single bevel groove preparation"
    },
    "double-bevel-butt": {
        name: "Double Bevel Butt",
        geometryFactor: 1.3,
        description: "Double bevel groove preparation"
    },
    "single-bevel-butt": {
        name: "Single Bevel Butt",
        geometryFactor: 1.15,
        description: "Single bevel groove preparation"
    },
    "v-groove": {
        name: "V Groove",
        geometryFactor: 1.25,
        description: "V-shaped groove preparation"
    }
};

// Default values for cost parameters
const defaultCosts = {
    energyRate: 0.12, // $/kWh
    laborRate: 45.00  // $/hour
};

// Global state
let currentStep = 1;
let selectedProcess = null;
let selectedMaterial = null;
let selectedJointType = null;

// DOM elements
const elements = {
    // Process selection
    processCards: document.querySelectorAll('.process-card'),
    materialCards: document.querySelectorAll('.material-card'),
    
    // Input fields
    plateThickness: document.getElementById('plateThickness'),
    gapWidth: document.getElementById('gapWidth'),
    reinforcementTop: document.getElementById('reinforcementTop'),
    reinforcementBottom: document.getElementById('reinforcementBottom'),
    jointType: document.getElementById('jointType'),
    voltage: document.getElementById('voltage'),
    current: document.getElementById('current'),
    weldingSpeed: document.getElementById('weldingSpeed'),
    weldLength: document.getElementById('weldLength'),
    materialCostPerKg: document.getElementById('materialCostPerKg'),
    energyRate: document.getElementById('energyRate'),
    laborRate: document.getElementById('laborRate'),
    
    // Results
    materialCost: document.getElementById('materialCost'),
    energyCost: document.getElementById('energyCost'),
    laborCost: document.getElementById('laborCost'),
    totalCost: document.getElementById('totalCost'),
    materialDetail: document.getElementById('materialDetail'),
    energyDetail: document.getElementById('energyDetail'),
    laborDetail: document.getElementById('laborDetail'),
    heatInputValue: document.getElementById('heatInputValue'),
    materialConsumptionValue: document.getElementById('materialConsumptionValue'),
    weldingTimeValue: document.getElementById('weldingTimeValue'),
    efficiencyFactorValue: document.getElementById('efficiencyFactorValue'),
    
    // Navigation
    progressFill: document.getElementById('progressFill'),
    stepSections: document.querySelectorAll('.content-section'),
    stepIndicators: document.querySelectorAll('.progress-step')
};

// Initialize the application
function init() {
    setupEventListeners();
    setDefaultValues();
    updateProgress();
    
    // Ensure first step is active
    currentStep = 1;
    updateStepDisplay();
    
    console.log('ADOR Welding Calculator initialized, current step:', currentStep);
}

// Setup event listeners
function setupEventListeners() {
    // Process card selections
    elements.processCards.forEach(card => {
        card.addEventListener('click', () => selectProcess(card));
    });
    
    // Material card selections
    elements.materialCards.forEach(card => {
        card.addEventListener('click', () => selectMaterial(card));
    });
    
    // Input validation
    const inputFields = document.querySelectorAll('.form-input, .parameter-input, .cost-input');
    inputFields.forEach(field => {
        field.addEventListener('input', validateInput);
        field.addEventListener('change', validateInput);
    });
    
    // Joint type change handler
    elements.jointType.addEventListener('change', handleJointTypeChange);
}

// Set default values
function setDefaultValues() {
    elements.energyRate.value = defaultCosts.energyRate;
    elements.laborRate.value = defaultCosts.laborRate;
}

// Process selection
function selectProcess(card) {
    // Remove previous selection
    elements.processCards.forEach(c => c.classList.remove('selected'));
    
    // Add selection to clicked card
    card.classList.add('selected');
    
    // Store selected process
    selectedProcess = card.dataset.process;
    
    // Auto-advance to next step after selection
    setTimeout(() => {
        nextStep();
    }, 500);
}

// Material selection
function selectMaterial(card) {
    // Remove previous selection
    elements.materialCards.forEach(c => c.classList.remove('selected'));
    
    // Add selection to clicked card
    card.classList.add('selected');
    
    // Store selected material
    selectedMaterial = card.dataset.material;
    
    // Auto-populate material cost
    if (materials[selectedMaterial]) {
        elements.materialCostPerKg.value = materials[selectedMaterial].defaultCost;
    }
    
    // Auto-advance to next step after selection
    setTimeout(() => {
        nextStep();
    }, 500);
}

// Joint type change handler
function handleJointTypeChange() {
    selectedJointType = elements.jointType.value;
}

// Validate input fields
function validateInput(event) {
    const field = event.target;
    const value = parseFloat(field.value);
    
    // Remove existing error/success classes
    field.classList.remove('error', 'success');
    
    // Remove existing error message
    const existingError = field.parentNode.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }
    
    // Validate based on field type
    if (field.value === '') {
        return; // Empty is okay for optional fields
    }
    
    if (isNaN(value) || value < 0) {
        field.classList.add('error');
        showErrorMessage(field, 'Please enter a valid positive number');
        return false;
    }
    
    // Field-specific validation
    switch (field.id) {
        case 'voltage':
            if (value > 1000) {
                field.classList.add('error');
                showErrorMessage(field, 'Voltage should be less than 1000V');
                return false;
            }
            break;
        case 'current':
            if (value > 2000) {
                field.classList.add('error');
                showErrorMessage(field, 'Current should be less than 2000A');
                return false;
            }
            break;
        case 'weldingSpeed':
            if (value > 100) {
                field.classList.add('error');
                showErrorMessage(field, 'Welding speed should be less than 100 m/min');
                return false;
            }
            break;
    }
    
    field.classList.add('success');
    return true;
}

// Show error message
function showErrorMessage(field, message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    errorDiv.style.cssText = `
        color: #ef4444;
        font-size: 0.9rem;
        margin-top: 5px;
        animation: fadeInUp 0.3s ease-out;
    `;
    field.parentNode.appendChild(errorDiv);
}

// Navigation functions
function nextStep() {
    if (currentStep < 6) {
        currentStep++;
        updateStepDisplay();
        updateProgress();
    }
}

function prevStep() {
    if (currentStep > 1) {
        currentStep--;
        updateStepDisplay();
        updateProgress();
    }
}

function updateStepDisplay() {
    console.log('Updating step display to step:', currentStep);
    
    // Hide all sections
    elements.stepSections.forEach(section => {
        section.classList.remove('active');
    });
    
    // Show current section
    const currentSection = document.getElementById(`step-${currentStep}`);
    if (currentSection) {
        currentSection.classList.add('active');
        console.log('Activated section:', currentSection.id);
    } else {
        console.error('Section not found for step:', currentStep);
    }
    
    // Update step indicators
    elements.stepIndicators.forEach((step, index) => {
        if (index + 1 <= currentStep) {
            step.classList.add('active');
        } else {
            step.classList.remove('active');
        }
    });
}

function updateProgress() {
    const progress = (currentStep / 6) * 100;
    elements.progressFill.style.width = `${progress}%`;
}

// Main calculation function
function calculateWeldingCost() {
    console.log('Calculate button clicked!');
    console.log('Current step before calculation:', currentStep);
    
    // Validate all inputs
    const inputFields = [
        elements.plateThickness,
        elements.gapWidth,
        elements.reinforcementTop,
        elements.reinforcementBottom,
        elements.jointType,
        elements.voltage,
        elements.current,
        elements.weldingSpeed,
        elements.weldLength,
        elements.materialCostPerKg,
        elements.energyRate,
        elements.laborRate
    ];
    
    let isValid = true;
    inputFields.forEach(input => {
        if (input.value === '') {
            input.classList.add('error');
            showErrorMessage(input, 'This field is required');
            isValid = false;
        } else if (!validateInput({ target: input })) {
            isValid = false;
        }
    });
    
    if (!isValid) {
        showNotification('Please fill in all required fields with valid values.', 'error');
        return;
    }
    
    // Check if process and material are selected
    if (!selectedProcess || !selectedMaterial) {
        showNotification('Please select a welding process and material first.', 'error');
        return;
    }
    
    // Get input values
    const inputs = getInputValues();
    
    // Perform calculations
    const calculations = performCalculations(inputs);
    
    // Display results
    displayResults(calculations);
    
    // Force advance to results step
    console.log('Calculation completed, advancing to step 6');
    currentStep = 6;
    console.log('Current step after setting to 6:', currentStep);
    updateStepDisplay();
    updateProgress();
    
    // Show success notification
    showNotification('Calculation completed successfully!', 'success');
}

// Get input values
function getInputValues() {
    return {
        weldingProcess: selectedProcess,
        materialType: selectedMaterial,
        plateThickness: parseFloat(elements.plateThickness.value),
        gapWidth: parseFloat(elements.gapWidth.value),
        reinforcementTop: parseFloat(elements.reinforcementTop.value),
        reinforcementBottom: parseFloat(elements.reinforcementBottom.value),
        jointType: elements.jointType.value,
        voltage: parseFloat(elements.voltage.value),
        current: parseFloat(elements.current.value),
        weldingSpeed: parseFloat(elements.weldingSpeed.value),
        weldLength: parseFloat(elements.weldLength.value),
        materialCostPerKg: parseFloat(elements.materialCostPerKg.value),
        energyRate: parseFloat(elements.energyRate.value),
        laborRate: parseFloat(elements.laborRate.value)
    };
}

// Perform all calculations
function performCalculations(inputs) {
    const process = weldingProcesses[inputs.weldingProcess];
    const material = materials[inputs.materialType];
    const joint = jointTypes[inputs.jointType];
    
    // Calculate efficiency factor
    const efficiencyFactor = process.operatingEfficiency * process.arcEfficiency;
    
    // Calculate heat input (kJ/m)
    const heatInput = (inputs.voltage * inputs.current * 60) / (efficiencyFactor * 1000);
    
    // Calculate weld cross-sectional area (mm²)
    const weldArea = calculateWeldArea(inputs, joint);
    
    // Calculate material consumption (kg)
    const materialConsumption = (weldArea * inputs.weldLength * material.density) / 1000000; // Convert mm² to m²
    
    // Calculate welding time (hours)
    const weldingTime = inputs.weldLength / (inputs.weldingSpeed / 60); // Convert m/min to m/hour
    
    // Calculate costs
    const materialCost = materialConsumption * inputs.materialCostPerKg;
    const energyCost = (heatInput * inputs.weldLength * inputs.energyRate) / 3600; // Convert kJ to kWh
    const laborCost = weldingTime * inputs.laborRate;
    const totalCost = materialCost + energyCost + laborCost;
    
    return {
        efficiencyFactor,
        heatInput,
        weldArea,
        materialConsumption,
        weldingTime,
        materialCost,
        energyCost,
        laborCost,
        totalCost,
        process: process.name,
        material: material.name,
        joint: joint.name
    };
}

// Calculate weld cross-sectional area
function calculateWeldArea(inputs, joint) {
    const t = inputs.plateThickness;
    const b = inputs.gapWidth;
    const h1 = inputs.reinforcementTop;
    const h2 = inputs.reinforcementBottom;
    
    // Basic weld area calculation (can be enhanced for different joint types)
    const baseArea = t * b;
    const reinforcementArea = (h1 + h2) * b * 0.5;
    const totalArea = (baseArea + reinforcementArea) * joint.geometryFactor;
    
    return totalArea;
}

// Display results
function displayResults(calculations) {
    // Format currency
    const formatCurrency = (value) => `$${value.toFixed(2)}`;
    const formatNumber = (value, decimals = 2) => value.toFixed(decimals);
    
    // Update result values
    elements.materialCost.textContent = formatCurrency(calculations.materialCost);
    elements.energyCost.textContent = formatCurrency(calculations.energyCost);
    elements.laborCost.textContent = formatCurrency(calculations.laborCost);
    elements.totalCost.textContent = formatCurrency(calculations.totalCost);
    
    // Update detail descriptions
    elements.materialDetail.textContent = `Material consumption: ${formatNumber(calculations.materialConsumption, 3)} kg`;
    elements.energyDetail.textContent = `Heat input: ${formatNumber(calculations.heatInput, 1)} kJ/m`;
    elements.laborDetail.textContent = `Welding time: ${formatNumber(calculations.weldingTime, 2)} hours`;
    
    // Update detailed calculations
    elements.heatInputValue.textContent = `${formatNumber(calculations.heatInput, 1)} kJ/m`;
    elements.materialConsumptionValue.textContent = `${formatNumber(calculations.materialConsumption, 3)} kg`;
    elements.weldingTimeValue.textContent = `${formatNumber(calculations.weldingTime, 2)} hours`;
    elements.efficiencyFactorValue.textContent = formatNumber(calculations.efficiencyFactor, 3);
}

// Export results
function exportResults() {
    const results = {
        timestamp: new Date().toISOString(),
        weldingProcess: selectedProcess,
        materialType: selectedMaterial,
        jointType: elements.jointType.value,
        plateThickness: elements.plateThickness.value,
        gapWidth: elements.gapWidth.value,
        reinforcementTop: elements.reinforcementTop.value,
        reinforcementBottom: elements.reinforcementBottom.value,
        voltage: elements.voltage.value,
        current: elements.current.value,
        weldingSpeed: elements.weldingSpeed.value,
        weldLength: elements.weldLength.value,
        materialCostPerKg: elements.materialCostPerKg.value,
        energyRate: elements.energyRate.value,
        laborRate: elements.laborRate.value,
        materialCost: elements.materialCost.textContent,
        energyCost: elements.energyCost.textContent,
        laborCost: elements.laborCost.textContent,
        totalCost: elements.totalCost.textContent
    };
    
    // Create CSV content
    const csvContent = createCSVContent(results);
    
    // Create and download file
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ador_welding_cost_calculation_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    
    showNotification('Results exported successfully!', 'success');
}

// Create CSV content
function createCSVContent(data) {
    const headers = Object.keys(data);
    const values = Object.values(data);
    
    const csvHeader = headers.join(',');
    const csvRow = values.map(value => `"${value}"`).join(',');
    
    return `${csvHeader}\n${csvRow}`;
}

// Reset calculator
function resetCalculator() {
    // Reset selections
    selectedProcess = null;
    selectedMaterial = null;
    selectedJointType = null;
    
    // Reset cards
    elements.processCards.forEach(card => card.classList.remove('selected'));
    elements.materialCards.forEach(card => card.classList.remove('selected'));
    
    // Reset inputs
    const inputFields = document.querySelectorAll('.form-input, .parameter-input, .cost-input');
    inputFields.forEach(field => {
        field.value = '';
        field.classList.remove('error', 'success');
    });
    
    // Reset results
    elements.materialCost.textContent = '$0.00';
    elements.energyCost.textContent = '$0.00';
    elements.laborCost.textContent = '$0.00';
    elements.totalCost.textContent = '$0.00';
    
    // Go back to first step
    currentStep = 1;
    updateStepDisplay();
    updateProgress();
    
    showNotification('Calculator reset successfully!', 'success');
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        border-radius: 10px;
        color: white;
        font-weight: 600;
        z-index: 10000;
        animation: slideInRight 0.3s ease-out;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
    `;
    
    if (type === 'success') {
        notification.style.background = 'linear-gradient(135deg, #10b981, #059669)';
    } else if (type === 'error') {
        notification.style.background = 'linear-gradient(135deg, #ef4444, #dc2626)';
    } else {
        notification.style.background = 'linear-gradient(135deg, #3b82f6, #2563eb)';
    }
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add notification animations to CSS
const notificationStyle = document.createElement('style');
notificationStyle.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(notificationStyle);

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', init); 