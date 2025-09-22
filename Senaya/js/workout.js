// Workout Generator functionality

const workouts = {
    arms: {
        none: [
            { name: "Push-ups", duration: 30 },
            { name: "Diamond Push-ups", duration: 30 },
            { name: "Wall Push-ups", duration: 30 },
            { name: "Arm Circles", duration: 60 },
            { name: "Tricep Dips (using chair)", duration: 45 }
        ],
        dumbbells: [
            { name: "Bicep Curls", duration: 45 },
            { name: "Tricep Extensions", duration: 45 },
            { name: "Shoulder Press", duration: 45 },
            { name: "Hammer Curls", duration: 45 },
            { name: "Lateral Raises", duration: 45 }
        ],
        "resistance-bands": [
            { name: "Band Pull-aparts", duration: 45 },
            { name: "Band Curls", duration: 45 },
            { name: "Band Tricep Extensions", duration: 45 },
            { name: "Band Shoulder Press", duration: 45 },
            { name: "Band Rows", duration: 45 }
        ]
    },
    legs: {
        none: [
            { name: "Squats", duration: 45 },
            { name: "Lunges", duration: 45 },
            { name: "Calf Raises", duration: 45 },
            { name: "Glute Bridges", duration: 45 },
            { name: "Wall Sit", duration: 60 }
        ],
        dumbbells: [
            { name: "Goblet Squats", duration: 45 },
            { name: "Romanian Deadlifts", duration: 45 },
            { name: "Step-ups", duration: 45 },
            { name: "Bulgarian Split Squats", duration: 45 },
            { name: "Dumbbell Lunges", duration: 45 }
        ],
        "resistance-bands": [
            { name: "Band Squats", duration: 45 },
            { name: "Band Lunges", duration: 45 },
            { name: "Band Glute Bridges", duration: 45 },
            { name: "Band Leg Curls", duration: 45 },
            { name: "Band Calf Raises", duration: 45 }
        ]
    },
    "full-body": {
        none: [
            { name: "Burpees", duration: 30 },
            { name: "Mountain Climbers", duration: 45 },
            { name: "Plank", duration: 60 },
            { name: "Jumping Jacks", duration: 60 },
            { name: "High Knees", duration: 45 }
        ],
        dumbbells: [
            { name: "Dumbbell Thrusters", duration: 45 },
            { name: "Renegade Rows", duration: 45 },
            { name: "Dumbbell Deadlifts", duration: 45 },
            { name: "Dumbbell Snatches", duration: 45 },
            { name: "Dumbbell Clean and Press", duration: 45 }
        ],
        "resistance-bands": [
            { name: "Band Thrusters", duration: 45 },
            { name: "Band Rows", duration: 45 },
            { name: "Band Deadlifts", duration: 45 },
            { name: "Band Snatches", duration: 45 },
            { name: "Band Clean and Press", duration: 45 }
        ]
    },
    core: {
        none: [
            { name: "Crunches", duration: 45 },
            { name: "Russian Twists", duration: 45 },
            { name: "Leg Raises", duration: 45 },
            { name: "Bicycle Crunches", duration: 45 },
            { name: "Plank Jacks", duration: 45 }
        ],
        dumbbells: [
            { name: "Dumbbell Russian Twists", duration: 45 },
            { name: "Dumbbell Side Bends", duration: 45 },
            { name: "Dumbbell Woodchoppers", duration: 45 },
            { name: "Dumbbell Crunches", duration: 45 },
            { name: "Dumbbell Plank Rows", duration: 45 }
        ],
        "resistance-bands": [
            { name: "Band Russian Twists", duration: 45 },
            { name: "Band Pallof Press", duration: 45 },
            { name: "Band Woodchoppers", duration: 45 },
            { name: "Band Crunches", duration: 45 },
            { name: "Band Anti-Rotation Press", duration: 45 }
        ]
    }
};

let currentWorkout = [];
let currentExerciseIndex = 0;
let timerInterval;

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('workout-form');
    const workoutPlanDiv = document.getElementById('workout-plan');

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const bodyPart = document.getElementById('body-part').value;
        const equipment = document.getElementById('equipment').value;

        const availableWorkouts = workouts[bodyPart][equipment];
        currentWorkout = shuffleArray(availableWorkouts).slice(0, 5);
        currentExerciseIndex = 0;

        displayWorkoutPlan();
    });
});

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function displayWorkoutPlan() {
    const workoutPlanDiv = document.getElementById('workout-plan');
    workoutPlanDiv.innerHTML = '<h2>Your Workout Plan</h2>';

    currentWorkout.forEach((exercise, index) => {
        const exerciseDiv = document.createElement('div');
        exerciseDiv.className = 'exercise-item';
        exerciseDiv.innerHTML = `
            <h3>${exercise.name}</h3>
            <p>Duration: ${exercise.duration} seconds</p>
            <button onclick="startTimer(${index})" id="timer-btn-${index}">Start Timer</button>
            <div id="timer-${index}" class="timer-display">00:00</div>
        `;
        workoutPlanDiv.appendChild(exerciseDiv);
    });
}

function startTimer(index) {
    if (timerInterval) {
        clearInterval(timerInterval);
    }

    let timeLeft = currentWorkout[index].duration;
    const timerDisplay = document.getElementById(`timer-${index}`);
    const timerBtn = document.getElementById(`timer-btn-${index}`);

    timerBtn.disabled = true;
    timerBtn.textContent = 'Running...';

    timerInterval = setInterval(() => {
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        timerDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            timerDisplay.textContent = 'Done!';
            timerBtn.disabled = false;
            timerBtn.textContent = 'Start Timer';

            // Play sound
            playBeep();
        } else {
            timeLeft--;
        }
    }, 1000);
}

function playBeep() {
    // Create a simple beep sound
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
    oscillator.type = 'sine';

    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
}

//CSS for exercise items
const style = document.createElement('style');
style.textContent = `
    .exercise-item {
        background-color: #f9f9f9;
        border: 1px solid #ddd;
        border-radius: 8px;
        padding: 1rem;
        margin: 1rem 0;
        text-align: center;
    }

    .exercise-item h3 {
        color: #4CAF50;
        margin-bottom: 0.5rem;
    }

    .exercise-item button {
        background-color: #4CAF50;
        color: white;
        border: none;
        padding: 0.5rem 1rem;
        border-radius: 4px;
        cursor: pointer;
        margin: 0.5rem;
        transition: background-color 0.3s;
    }

    .exercise-item button:hover:not(:disabled) {
        background-color: #45a049;
    }

    .exercise-item button:disabled {
        background-color: #cccccc;
        cursor: not-allowed;
    }

    .timer-display {
        font-size: 1.5rem;
        font-weight: bold;
        color: #333;
        margin: 0.5rem 0;
    }
`;
document.head.appendChild(style);