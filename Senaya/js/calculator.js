// Calorie Calculator functionality

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('calc-form');
    const resultsDiv = document.getElementById('results');

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        if (!validateForm(form)) {
            alert('Please fill in all required fields.');
            return;
        }

        const age = parseInt(document.getElementById('age').value);
        const gender = document.getElementById('gender').value;
        const height = parseInt(document.getElementById('height').value);
        const weight = parseInt(document.getElementById('weight').value);
        const activity = parseFloat(document.getElementById('activity').value);

        // Calculate BMR
        let bmr;
        if (gender === 'male') {
            bmr = 10 * weight + 6.25 * height - 5 * age + 5;
        } else {
            bmr = 10 * weight + 6.25 * height - 5 * age - 161;
        }

        // Calculate TDEE
        const tdee = bmr * activity;

        // Calculate macronutrients
        const carbs = (tdee * 0.5) / 4;
        const protein = (tdee * 0.2) / 4;
        const fat = (tdee * 0.3) / 9;

        // Display results with animations
        resultsDiv.innerHTML = `
            <h2>Your Results</h2>
            <div class="result-item">
                <h3>BMR (Basal Metabolic Rate)</h3>
                <p class="result-value">${Math.round(bmr)} calories/day</p>
                <div class="progress-bar">
                    <div class="progress" style="width: ${Math.min(bmr / 2500 * 100, 100)}%"></div>
                </div>
            </div>
            <div class="result-item">
                <h3>TDEE (Total Daily Energy Expenditure)</h3>
                <p class="result-value">${Math.round(tdee)} calories/day</p>
                <div class="progress-bar">
                    <div class="progress" style="width: ${Math.min(tdee / 3500 * 100, 100)}%"></div>
                </div>
            </div>
            <div class="result-item">
                <h3>Macronutrient Breakdown</h3>
                <p>Carbohydrates: ${Math.round(carbs)}g (50%)</p>
                <div class="progress-bar">
                    <div class="progress carbs" style="width: 50%"></div>
                </div>
                <p>Protein: ${Math.round(protein)}g (20%)</p>
                <div class="progress-bar">
                    <div class="progress protein" style="width: 20%"></div>
                </div>
                <p>Fat: ${Math.round(fat)}g (30%)</p>
                <div class="progress-bar">
                    <div class="progress fat" style="width: 30%"></div>
                </div>
            </div>
        `;

        // Animate progress bars
        setTimeout(() => {
            const progressBars = resultsDiv.querySelectorAll('.progress');
            progressBars.forEach(bar => {
                bar.style.width = bar.style.width;
            });
        }, 100);

        // Save to localStorage
        const results = {
            bmr: Math.round(bmr),
            tdee: Math.round(tdee),
            carbs: Math.round(carbs),
            protein: Math.round(protein),
            fat: Math.round(fat),
            date: new Date().toISOString()
        };
        saveToLocalStorage('calculatorResults', results);
    });
});

// Add CSS for progress bars
const style = document.createElement('style');
style.textContent = `
    .result-item {
        margin-bottom: 2rem;
        text-align: center;
    }

    .result-value {
        font-size: 1.5rem;
        font-weight: bold;
        color: #4CAF50;
        margin: 0.5rem 0;
    }

    .progress-bar {
        width: 100%;
        height: 20px;
        background-color: #f0f0f0;
        border-radius: 10px;
        overflow: hidden;
        margin: 0.5rem 0;
    }

    .progress {
        height: 100%;
        background-color: #4CAF50;
        border-radius: 10px;
        width: 0;
        transition: width 1s ease-in-out;
    }

    .progress.carbs {
        background-color: #2196F3;
    }

    .progress.protein {
        background-color: #FF9800;
    }

    .progress.fat {
        background-color: #F44336;
    }
`;
document.head.appendChild(style);