document.getElementById('calculate-btn').addEventListener('click', calculateBMI);

// Allow Enter key to calculate
document.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        calculateBMI();
    }
});

function calculateBMI() {
    const weightInput = document.getElementById('weight');
    const heightInput = document.getElementById('height');
    const resultContainer = document.getElementById('result-container');
    const bmiValueElement = document.getElementById('bmi-value');
    const bmiCategoryElement = document.getElementById('bmi-category');

    const weight = parseFloat(weightInput.value);
    const height = parseFloat(heightInput.value);

    // simple validation
    if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
        alert("Please enter valid positive numbers for weight and height.");
        return;
    }

    // BMI Formula: kg / (m^2)
    const heightInMeters = height / 100;
    const bmi = weight / (heightInMeters * heightInMeters);
    const roundedBMI = bmi.toFixed(1);

    // Determine Category
    let category = '';
    let colorClass = 'text-white';

    if (bmi < 18.5) {
        category = 'Underweight';
        colorClass = 'text-yellow-400';
    } else if (bmi >= 18.5 && bmi <= 24.9) {
        category = 'Normal Weight';
        colorClass = 'text-teal-400';
    } else if (bmi >= 25 && bmi <= 29.9) {
        category = 'Overweight';
        colorClass = 'text-orange-400';
    } else {
        category = 'Obese';
        colorClass = 'text-red-500';
    }

    // Update UI
    bmiValueElement.innerText = roundedBMI;
    bmiCategoryElement.innerText = category;
    
    // Reset and apply color
    bmiCategoryElement.className = `text-lg font-medium ${colorClass} drop-shadow-sm mb-4`;

    // Suggestions Logic
    const suggestionElement = document.getElementById('health-suggestion');
    suggestionElement.classList.remove('hidden');

    if (bmi > 24.9) {
        // Calculate target weight for BMI 24.9
        const targetWeight = 24.9 * (heightInMeters * heightInMeters);
        const lostWeight = (weight - targetWeight).toFixed(1);
        
        suggestionElement.innerHTML = `
            <p class="mb-2"><strong class="text-cyan-400">Suggestion:</strong> You should aim to lose approximately <strong class="text-white">${lostWeight} kg</strong> to reach a Normal weight.</p>
            <p class="italic text-slate-400">Tip: A deficit of 500 calories/day can help lose ~0.5kg/week.</p>
        `;
    } else if (bmi < 18.5) {
         // Calculate target weight for BMI 18.5
         const targetWeight = 18.5 * (heightInMeters * heightInMeters);
         const gainWeight = (targetWeight - weight).toFixed(1);

         suggestionElement.innerHTML = `
            <p class="mb-2"><strong class="text-teal-400">Suggestion:</strong> You should aim to gain approximately <strong class="text-white">${gainWeight} kg</strong> to reach a Normal weight.</p>
            <p class="italic text-slate-400">Tip: Increase protein spread throughout the day.</p>
        `;
    } else {
        suggestionElement.innerHTML = `
            <p class="text-teal-400 font-semibold">Great job! You are at a healthy weight.</p>
            <p class="text-slate-400">Maintain a balanced diet to stay fit.</p>
        `;
    }

    // Show result container
    resultContainer.classList.remove('hidden');
    resultContainer.classList.add('animate-pulse');
    setTimeout(() => resultContainer.classList.remove('animate-pulse'), 500);
}
