// Math Magician - Main JavaScript File
// Advanced mathematical solver with visualizations

// Mathematical solver engine
class MathSolver {
    constructor() {
        this.setupEventListeners();
        this.initializeAnimations();
    }

    setupEventListeners() {
        const equationInput = document.getElementById('equationInput');
        if (equationInput) {
            equationInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.solveEquation();
                }
            });
        }
    }

    initializeAnimations() {
        if (typeof anime !== 'undefined') {
            anime({
                targets: '.floating-math',
                translateY: [
                    {value: -20, duration: 2000},
                    {value: 0, duration: 2000}
                ],
                rotate: [
                    {value: 5, duration: 2000},
                    {value: -5, duration: 2000}
                ],
                loop: true,
                easing: 'easeInOutSine',
                delay: anime.stagger(500)
            });
        }
    }

    // Main equation solving function
    solveEquation() {
        const input = document.getElementById('equationInput').value.trim();
        const method = document.getElementById('methodSelect').value;
        
        if (!input) {
            this.showError('Please enter an equation to solve.');
            return;
        }

        try {
            this.showLoading();
            const solution = this.parseAndSolve(input, method);
            if (solution && solution.steps && solution.steps.length > 0) {
                this.displaySolution(solution);
                this.generateGraph(solution);
            } else {
                this.showError('Unable to solve this equation. Please check your input format.');
            }
        } catch (error) {
            this.showError('Unable to solve this equation. Please check your input.');
            console.error('Solving error:', error);
        }
    }

    // Parse and solve different types of equations
    parseAndSolve(input, method) {
        const equation = this.normalizeEquation(input);
        
        // Detect equation type and solve
        if (this.isLinearEquation(equation)) {
            return this.solveLinear(equation);
        } else if (this.isQuadraticEquation(equation)) {
            return this.solveQuadratic(equation, method);
        } else if (this.isTrigonometricEquation(equation)) {
            return this.solveTrigonometric(equation);
        } else if (this.isExponentialEquation(equation)) {
            return this.solveExponential(equation);
        } else if (this.isLogarithmicEquation(equation)) {
            return this.solveLogarithmic(equation);
        } else {
            // Return error for unrecognized equations
            return {
                type: 'error',
                original: input,
                steps: [{
                    title: "Error",
                    content: "Unable to recognize equation type. Please use standard mathematical notation.",
                    equation: "Error: Unrecognized equation format"
                }],
                solution: null
            };
        }
    }

    // Normalize equation input
    normalizeEquation(input) {
        return input
            .replace(/\s+/g, '')
            .replace(/×/g, '*')
            .replace(/÷/g, '/')
            .replace(/²/g, '^2')
            .replace(/³/g, '^3')
            .replace(/√/g, 'sqrt');
    }

    // Equation type detection
    isLinearEquation(equation) {
        // Check for linear equation pattern: ax + b = c or ax = c
        if (!equation.includes('=')) return false;
        
        const parts = equation.split('=');
        if (parts.length !== 2) return false;
        
        const left = parts[0];
        const right = parts[1];
        
        // Check if left side contains a variable (but not squared)
        const hasVariable = /[a-zA-Z]/.test(left);
        const hasSquared = /[a-zA-Z]\^2/.test(left);
        
        return hasVariable && !hasSquared;
    }

    isQuadraticEquation(equation) {
        // Check for quadratic pattern: ax^2 + bx + c = 0
        if (!equation.includes('=')) return false;
        return /[a-zA-Z]\^2/.test(equation) || /[a-zA-Z]\^\(2\)/.test(equation);
    }

    isTrigonometricEquation(equation) {
        return /sin\(|cos\(|tan\(/.test(equation);
    }

    isExponentialEquation(equation) {
        return /\^\(?[a-zA-Z]\)?/.test(equation) && !/[a-zA-Z]\^2/.test(equation) && !/[a-zA-Z]\^3/.test(equation);
    }

    isLogarithmicEquation(equation) {
        return /log\(|ln\(/.test(equation);
    }

    // Linear equation solver
    solveLinear(equation) {
        const steps = [];
        
        steps.push({
            title: "Identify the equation type",
            content: "This is a linear equation in one variable.",
            equation: equation
        });

        const parts = equation.split('=');
        if (parts.length !== 2) {
            return { type: 'error', steps: [{ title: "Error", content: "Invalid equation format", equation: "Error" }], solution: null };
        }

        const left = parts[0].trim();
        const right = parts[1].trim();

        steps.push({
            title: "Separate terms",
            content: `Left side: ${left}, Right side: ${right}`,
            equation: `${left} = ${right}`
        });

        // Extract variable
        const variableMatch = equation.match(/[a-zA-Z]/);
        if (!variableMatch) {
            return { type: 'error', steps: [{ title: "Error", content: "No variable found", equation: "Error" }], solution: null };
        }
        const variable = variableMatch[0];

        // Parse left side to find coefficient and constant
        let coefficient = 0;
        let constantTerm = 0;
        
        // Remove the variable and analyze
        const leftWithoutVar = left.replace(new RegExp(variable, 'g'), '');
        
        // Find coefficient (number before variable)
        const coeffMatch = left.match(/([+-]?\d*\.?\d*)[a-zA-Z]/);
        if (coeffMatch) {
            const coeffStr = coeffMatch[1];
            coefficient = coeffStr === '' || coeffStr === '+' ? 1 : coeffStr === '-' ? -1 : parseFloat(coeffStr);
        } else {
            coefficient = 1; // Default coefficient is 1
        }

        // Find constant term (number without variable)
        const constMatch = left.match(/([+-]?\d+\.?\d*)(?![a-zA-Z^])/);
        if (constMatch) {
            constantTerm = parseFloat(constMatch[1]);
        }

        // Parse right side
        const rightValue = parseFloat(right) || 0;

        steps.push({
            title: "Identify coefficients",
            content: `Coefficient of ${variable}: ${coefficient}, Constant term: ${constantTerm}, Right side: ${rightValue}`,
            equation: `${coefficient}${variable} + ${constantTerm} = ${rightValue}`
        });

        if (coefficient === 0) {
            return { type: 'error', steps: [{ title: "Error", content: "Coefficient cannot be zero", equation: "Error" }], solution: null };
        }

        // Solve: ax + b = c  =>  x = (c - b) / a
        const solution = (rightValue - constantTerm) / coefficient;

        steps.push({
            title: "Isolate the variable",
            content: `Subtract ${constantTerm} from both sides`,
            equation: `${coefficient}${variable} = ${rightValue - constantTerm}`
        });

        steps.push({
            title: "Solve for the variable",
            content: `Divide both sides by ${coefficient}`,
            equation: `${variable} = ${solution}`
        });

        return {
            type: 'linear',
            original: equation,
            solution: solution,
            steps: steps,
            variable: variable
        };
    }

    // Quadratic equation solver
    solveQuadratic(equation, method) {
        const steps = [];
        
        steps.push({
            title: "Identify the equation type",
            content: "This is a quadratic equation.",
            equation: equation
        });

        // Extract coefficients from ax^2 + bx + c = 0
        const coeffs = this.extractQuadraticCoefficients(equation);
        const { a, b, c } = coeffs;
        
        if (a === 0) {
            // Not a quadratic, treat as linear
            return this.solveLinear(equation);
        }
        
        steps.push({
            title: "Extract coefficients",
            content: `a = ${a}, b = ${b}, c = ${c}`,
            equation: `${a}x² + ${b}x + ${c} = 0`
        });

        const discriminant = b * b - 4 * a * c;
        
        steps.push({
            title: "Calculate discriminant",
            content: `Δ = b² - 4ac = (${b})² - 4(${a})(${c}) = ${discriminant}`,
            equation: `Δ = ${discriminant}`
        });

        let solutions;
        
        if (discriminant > 0) {
            const sqrtDisc = Math.sqrt(discriminant);
            const x1 = (-b + sqrtDisc) / (2 * a);
            const x2 = (-b - sqrtDisc) / (2 * a);
            
            steps.push({
                title: "Two real solutions",
                content: "Since Δ > 0, there are two distinct real roots",
                equation: `x = (-b ± √Δ) / 2a = (${-b} ± √${discriminant}) / ${2 * a}`
            });
            
            steps.push({
                title: "Calculate solutions",
                content: "Using the quadratic formula",
                equation: `x₁ = ${x1.toFixed(4)}, x₂ = ${x2.toFixed(4)}`
            });
            
            solutions = [x1, x2];
        } else if (discriminant === 0) {
            const x = -b / (2 * a);
            
            steps.push({
                title: "One real solution",
                content: "Since Δ = 0, there is one repeated root",
                equation: `x = ${x.toFixed(4)}`
            });
            
            solutions = [x];
        } else {
            const realPart = -b / (2 * a);
            const imagPart = Math.sqrt(-discriminant) / (2 * a);
            
            steps.push({
                title: "Complex solutions",
                content: "Since Δ < 0, there are two complex conjugate roots",
                equation: `x = ${realPart.toFixed(4)} ± ${imagPart.toFixed(4)}i`
            });
            
            solutions = [`${realPart.toFixed(4)} + ${imagPart.toFixed(4)}i`, `${realPart.toFixed(4)} - ${imagPart.toFixed(4)}i`];
        }

        return {
            type: 'quadratic',
            original: equation,
            solution: solutions,
            steps: steps,
            method: method,
            coefficients: coeffs
        };
    }

    // Extract quadratic coefficients
    extractQuadraticCoefficients(equation) {
        // Remove spaces and split by equals
        const cleanEq = equation.replace(/\s+/g, '');
        const parts = cleanEq.split('=');
        const leftSide = parts[0];
        
        let a = 0, b = 0, c = 0;
        
        // Extract coefficient of x^2
        const aMatch = leftSide.match(/([+-]?\d*\.?\d*)x\^2/);
        if (aMatch) {
            const coeff = aMatch[1];
            a = coeff === '' || coeff === '+' ? 1 : coeff === '-' ? -1 : parseFloat(coeff);
        }
        
        // Extract coefficient of x (but not x^2)
        const bMatch = leftSide.match(/([+-]?\d*\.?\d*)x(?!\^)/);
        if (bMatch) {
            const coeff = bMatch[1];
            b = coeff === '' || coeff === '+' ? 1 : coeff === '-' ? -1 : parseFloat(coeff);
        }
        
        // Extract constant term
        // Remove x^2 and x terms to find constant
        let remaining = leftSide.replace(/[+-]?\d*\.?\d*x\^2/g, '').replace(/[+-]?\d*\.?\d*x(?!\^)/g, '');
        if (remaining) {
            c = parseFloat(remaining) || 0;
        }
        
        return { a, b, c };
    }

    // Trigonometric equation solver
    solveTrigonometric(equation) {
        const steps = [];
        
        steps.push({
            title: "Identify trigonometric equation",
            content: "Solving trigonometric equation",
            equation: equation
        });

        // Parse sin(x) = value
        const sinMatch = equation.match(/sin\(([a-zA-Z])\)=([+-]?\d+\.?\d*)/);
        const cosMatch = equation.match(/cos\(([a-zA-Z])\)=([+-]?\d+\.?\d*)/);
        const tanMatch = equation.match(/tan\(([a-zA-Z])\)=([+-]?\d+\.?\d*)/);

        if (sinMatch) {
            const variable = sinMatch[1];
            const value = parseFloat(sinMatch[2]);
            
            if (value < -1 || value > 1) {
                return {
                    type: 'trigonometric',
                    original: equation,
                    solution: [],
                    steps: [...steps, { title: "Error", content: "sin(x) must be between -1 and 1", equation: "No solution" }]
                };
            }
            
            const principal = Math.asin(value);
            const solutions = [principal, Math.PI - principal];
            
            steps.push({
                title: "Find principal solutions",
                content: `sin(${variable}) = ${value}`,
                equation: `${variable} = ${solutions.map(s => s.toFixed(4)).join(', ')} radians`
            });
            
            return {
                type: 'trigonometric',
                original: equation,
                solution: solutions,
                steps: steps
            };
        }
        
        if (cosMatch) {
            const variable = cosMatch[1];
            const value = parseFloat(cosMatch[2]);
            
            if (value < -1 || value > 1) {
                return {
                    type: 'trigonometric',
                    original: equation,
                    solution: [],
                    steps: [...steps, { title: "Error", content: "cos(x) must be between -1 and 1", equation: "No solution" }]
                };
            }
            
            const principal = Math.acos(value);
            const solutions = [principal, -principal];
            
            steps.push({
                title: "Find principal solutions",
                content: `cos(${variable}) = ${value}`,
                equation: `${variable} = ${solutions.map(s => s.toFixed(4)).join(', ')} radians`
            });
            
            return {
                type: 'trigonometric',
                original: equation,
                solution: solutions,
                steps: steps
            };
        }
        
        if (tanMatch) {
            const variable = tanMatch[1];
            const value = parseFloat(tanMatch[2]);
            
            const principal = Math.atan(value);
            
            steps.push({
                title: "Find principal solution",
                content: `tan(${variable}) = ${value}`,
                equation: `${variable} = ${principal.toFixed(4)} radians`
            });
            
            return {
                type: 'trigonometric',
                original: equation,
                solution: [principal],
                steps: steps
            };
        }

        return {
            type: 'error',
            original: equation,
            solution: null,
            steps: [...steps, { title: "Error", content: "Unable to parse trigonometric equation", equation: "Error" }]
        };
    }

    // Exponential equation solver
    solveExponential(equation) {
        const steps = [];
        
        steps.push({
            title: "Identify exponential equation",
            content: "Solving exponential equation",
            equation: equation
        });

        // Try to parse a^x = b
        const expMatch = equation.match(/(\d+)\^\(?([a-zA-Z])\)?=([+-]?\d+\.?\d*)/);
        
        if (expMatch) {
            const base = parseFloat(expMatch[1]);
            const variable = expMatch[2];
            const value = parseFloat(expMatch[3]);
            
            if (base <= 0 || base === 1) {
                return {
                    type: 'error',
                    original: equation,
                    solution: null,
                    steps: [...steps, { title: "Error", content: "Base must be positive and not equal to 1", equation: "Error" }]
                };
            }
            
            if (value <= 0) {
                return {
                    type: 'error',
                    original: equation,
                    solution: null,
                    steps: [...steps, { title: "Error", content: "Value must be positive", equation: "Error" }]
                };
            }
            
            const solution = Math.log(value) / Math.log(base);
            
            steps.push({
                title: "Take logarithm of both sides",
                content: `Using the property: if a^x = b, then x = log(b) / log(a)`,
                equation: `${variable} = log(${value}) / log(${base}) = ${solution.toFixed(4)}`
            });
            
            return {
                type: 'exponential',
                original: equation,
                solution: [solution],
                steps: steps
            };
        }

        return {
            type: 'error',
            original: equation,
            solution: null,
            steps: [...steps, { title: "Error", content: "Unable to parse exponential equation", equation: "Error" }]
        };
    }

    // Logarithmic equation solver
    solveLogarithmic(equation) {
        const steps = [];
        
        steps.push({
            title: "Identify logarithmic equation",
            content: "Solving logarithmic equation",
            equation: equation
        });

        // Try to parse log(x) = value or ln(x) = value
        const logMatch = equation.match(/log\(([a-zA-Z])\)=([+-]?\d+\.?\d*)/);
        const lnMatch = equation.match(/ln\(([a-zA-Z])\)=([+-]?\d+\.?\d*)/);
        
        if (logMatch) {
            const variable = logMatch[1];
            const value = parseFloat(logMatch[2]);
            const solution = Math.pow(10, value);
            
            steps.push({
                title: "Convert to exponential form",
                content: `If log(${variable}) = ${value}, then ${variable} = 10^${value}`,
                equation: `${variable} = ${solution.toFixed(4)}`
            });
            
            return {
                type: 'logarithmic',
                original: equation,
                solution: [solution],
                steps: steps
            };
        }
        
        if (lnMatch) {
            const variable = lnMatch[1];
            const value = parseFloat(lnMatch[2]);
            const solution = Math.exp(value);
            
            steps.push({
                title: "Convert to exponential form",
                content: `If ln(${variable}) = ${value}, then ${variable} = e^${value}`,
                equation: `${variable} = ${solution.toFixed(4)}`
            });
            
            return {
                type: 'logarithmic',
                original: equation,
                solution: [solution],
                steps: steps
            };
        }

        return {
            type: 'error',
            original: equation,
            solution: null,
            steps: [...steps, { title: "Error", content: "Unable to parse logarithmic equation", equation: "Error" }]
        };
    }

    // Display solution with animations
    displaySolution(solution) {
        const container = document.getElementById('solutionContainer');
        const stepsContainer = document.getElementById('solutionSteps');
        
        if (!container || !stepsContainer) return;
        
        stepsContainer.innerHTML = '';
        
        // Add each step
        solution.steps.forEach((step, index) => {
            const stepElement = document.createElement('div');
            stepElement.className = 'step-card bg-white rounded-lg p-6 shadow-sm';
            stepElement.innerHTML = `
                <div class="flex items-start space-x-4">
                    <div class="w-8 h-8 bg-teal-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                        ${index + 1}
                    </div>
                    <div class="flex-1">
                        <h4 class="font-semibold text-gray-900 mb-2">${step.title}</h4>
                        <p class="text-gray-600 mb-3">${step.content}</p>
                        <div class="bg-gray-50 rounded-lg p-3 font-mono text-sm">
                            ${step.equation}
                        </div>
                    </div>
                </div>
            `;
            stepsContainer.appendChild(stepElement);
        });

        // Add final solution
        const finalStep = document.createElement('div');
        finalStep.className = 'step-card bg-teal-50 rounded-lg p-6 shadow-sm border-l-4 border-teal-500';
        
        let solutionText = '';
        if (solution.solution === null) {
            solutionText = 'Error: Unable to solve';
        } else if (Array.isArray(solution.solution)) {
            if (solution.solution.length === 0) {
                solutionText = 'No real solutions exist';
            } else {
                solutionText = solution.solution.map(s => 
                    typeof s === 'number' ? s.toFixed(4) : s
                ).join(', ');
            }
        } else {
            solutionText = solution.solution.toFixed(4);
        }
        
        finalStep.innerHTML = `
            <div class="flex items-start space-x-4">
                <div class="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    ✓
                </div>
                <div class="flex-1">
                    <h4 class="font-semibold text-gray-900 mb-2">Final Solution</h4>
                    <div class="bg-white rounded-lg p-4 font-mono text-lg border-2 border-teal-200">
                        ${solutionText}
                    </div>
                </div>
            </div>
        `;
        stepsContainer.appendChild(finalStep);

        // Show container
        container.classList.remove('hidden');
    }

    // Generate interactive graph
    generateGraph(solution) {
        const container = document.getElementById('graphContainer');
        if (!container) return;
        
        if (solution.type === 'quadratic') {
            this.generateQuadraticGraph(solution, container);
        } else if (solution.type === 'linear') {
            this.generateLinearGraph(solution, container);
        }
    }

    generateQuadraticGraph(solution, container) {
        const { a, b, c } = solution.coefficients;
        const x = [];
        const y = [];
        
        // Generate points for the parabola
        for (let i = -10; i <= 10; i += 0.1) {
            x.push(i);
            y.push(a * i * i + b * i + c);
        }

        const trace = {
            x: x,
            y: y,
            type: 'scatter',
            mode: 'lines',
            name: `${a}x² + ${b}x + ${c}`,
            line: { color: '#00bcd4', width: 3 }
        };

        // Add solution points
        const solutionTrace = {
            x: solution.solution.filter(s => typeof s === 'number'),
            y: solution.solution.filter(s => typeof s === 'number').map(x => a * x * x + b * x + c),
            type: 'scatter',
            mode: 'markers',
            name: 'Solutions',
            marker: { color: '#4caf50', size: 12 }
        };

        const layout = {
            title: 'Quadratic Function Graph',
            xaxis: { title: 'x', gridcolor: '#f0f0f0' },
            yaxis: { title: 'y', gridcolor: '#f0f0f0' },
            plot_bgcolor: 'rgba(0,0,0,0)',
            paper_bgcolor: 'rgba(0,0,0,0)',
            font: { family: 'Inter, sans-serif' }
        };

        if (typeof Plotly !== 'undefined') {
            Plotly.newPlot(container, [trace, solutionTrace], layout, {responsive: true});
        }
    }

    generateLinearGraph(solution, container) {
        const x = [];
        const y = [];
        
        // Generate points for the line
        for (let i = -10; i <= 10; i += 0.5) {
            x.push(i);
            y.push(solution.solution);
        }

        const trace = {
            x: x,
            y: y,
            type: 'scatter',
            mode: 'lines',
            name: 'Solution',
            line: { color: '#00bcd4', width: 3 }
        };

        const layout = {
            title: 'Linear Equation Solution',
            xaxis: { title: 'x', gridcolor: '#f0f0f0' },
            yaxis: { title: 'y', gridcolor: '#f0f0f0' },
            plot_bgcolor: 'rgba(0,0,0,0)',
            paper_bgcolor: 'rgba(0,0,0,0)',
            font: { family: 'Inter, sans-serif' }
        };

        if (typeof Plotly !== 'undefined') {
            Plotly.newPlot(container, [trace], layout, {responsive: true});
        }
    }

    // Show loading state
    showLoading() {
        const button = document.getElementById('solveBtn');
        if (button) {
            button.innerHTML = 'Solving... ⏳';
            button.disabled = true;
        }
    }

    // Show error message
    showError(message) {
        const button = document.getElementById('solveBtn');
        if (button) {
            button.innerHTML = 'Solve Equation ✨';
            button.disabled = false;
        }
        
        const container = document.getElementById('solutionContainer');
        const stepsContainer = document.getElementById('solutionSteps');
        
        if (container && stepsContainer) {
            container.classList.remove('hidden');
            stepsContainer.innerHTML = `
                <div class="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
                    <strong>Error:</strong> ${message}
                </div>
            `;
        }
    }
}

// Global solve function
function solveEquation() {
    if (window.mathSolver) {
        window.mathSolver.solveEquation();
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.mathSolver = new MathSolver();
});

// Image Math Solver Functions
function showImageSolver() {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.id = 'imageSolverModal';
    
    modal.innerHTML = `
        <div class="bg-white rounded-2xl p-8 max-w-2xl w-full mx-4 max-h-screen overflow-y-auto">
            <div class="flex justify-between items-center mb-6">
                <h2 class="text-2xl font-bold text-gray-900">Image Math Solver</h2>
                <button onclick="closeImageSolver()" class="text-gray-500 hover:text-gray-700 text-2xl">&times;</button>
            </div>
            
            <div class="mb-6">
                <div class="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center" id="uploadArea">
                    <div class="mb-4">
                        <svg class="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                            <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                        </svg>
                    </div>
                    <p class="text-lg text-gray-600 mb-2">Upload a math problem image</p>
                    <p class="text-sm text-gray-500 mb-4">Supports JPG, PNG files</p>
                    <input type="file" id="imageInput" accept="image/*" class="hidden" onchange="handleImageUpload(event)">
                    <button onclick="document.getElementById('imageInput').click()" class="bg-teal-500 text-white px-6 py-2 rounded-lg hover:bg-teal-600 transition-colors">
                        Choose File
                    </button>
                </div>
            </div>
            
            <div id="imagePreview" class="mb-6 hidden">
                <h3 class="text-lg font-semibold mb-3">Preview:</h3>
                <img id="previewImage" class="max-w-full h-auto rounded-lg border mx-auto" style="max-height: 300px;">
            </div>
            
            <div id="solutionResults" class="hidden">
                <h3 class="text-lg font-semibold mb-3">Solution:</h3>
                <div id="solutionContent" class="bg-gray-50 rounded-lg p-4"></div>
            </div>
            
            <div class="text-center text-sm text-gray-500 mt-4">
                Note: This feature requires OCR technology. For now, please type your equation directly.
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

function closeImageSolver() {
    const modal = document.getElementById('imageSolverModal');
    if (modal) modal.remove();
}

function handleImageUpload(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            document.getElementById('previewImage').src = e.target.result;
            document.getElementById('imagePreview').classList.remove('hidden');
            
            document.getElementById('solutionContent').innerHTML = `
                <div class="text-center text-gray-600">
                    <p>OCR feature coming soon!</p>
                    <p class="text-sm mt-2">Please type your equation directly in the main solver for now.</p>
                </div>
            `;
            document.getElementById('solutionResults').classList.remove('hidden');
        };
        reader.readAsDataURL(file);
    }
}