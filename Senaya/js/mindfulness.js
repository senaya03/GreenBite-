let breathingInterval;
        let meditationTimer;
        let meditationTimeLeft = 0;
        let sessionsCompleted = getFromLocalStorage('sessionsCompleted') || 0;
        let currentSound = null;

        document.addEventListener('DOMContentLoaded', function() {
            updateSessionCount();

            // Breathing animation
            const breathingCircle = document.getElementById('breathing-circle');
            const breathingInstruction = document.getElementById('breathing-instruction');

            function startBreathingCycle() {
                let phase = 0;
                const phases = [
                    { duration: 4000, instruction: 'Breathe in...', scale: 1.2 },
                    { duration: 4000, instruction: 'Hold...', scale: 1.2 },
                    { duration: 4000, instruction: 'Breathe out...', scale: 1 },
                    { duration: 4000, instruction: 'Hold...', scale: 1 }
                ];

                function nextPhase() {
                    breathingInstruction.textContent = phases[phase].instruction;
                    breathingCircle.style.transform = `scale(${phases[phase].scale})`;
                    breathingCircle.style.transition = `transform ${phases[phase].duration}ms ease-in-out`;

                    setTimeout(() => {
                        phase = (phase + 1) % phases.length;
                        nextPhase();
                    }, phases[phase].duration);
                }

                nextPhase();
            }

            startBreathingCycle();

            // Meditation timer
            const startTimerBtn = document.getElementById('start-timer');
            const timerDisplay = document.getElementById('timer-display');

            startTimerBtn.addEventListener('click', function() {
                const duration = parseInt(document.getElementById('timer-duration').value);
                if (isNaN(duration) || duration <= 0) {
                    alert('Please enter a valid duration in minutes.');
                    return;
                }

                meditationTimeLeft = duration * 60;
                startTimerBtn.disabled = true;
                startTimerBtn.textContent = 'Running...';

                meditationTimer = setInterval(() => {
                    const minutes = Math.floor(meditationTimeLeft / 60);
                    const seconds = meditationTimeLeft % 60;
                    timerDisplay.textContent = `${minutes.toString().padStart(2,'0')}:${seconds.toString().padStart(2,'0')}`;

                    if (meditationTimeLeft <= 0) {
                        clearInterval(meditationTimer);
                        timerDisplay.textContent = 'Session Complete!';
                        startTimerBtn.disabled = false;
                        startTimerBtn.textContent = 'Start Session';

                        sessionsCompleted++;
                        saveToLocalStorage('sessionsCompleted', sessionsCompleted);
                        updateSessionCount();

                        playCompletionSound();
                    } else {
                        meditationTimeLeft--;
                    }
                }, 1000);
            });

            // Ambient sounds
            document.querySelectorAll('.sound-btn').forEach(button => {
                button.addEventListener('click', () => {
                    const soundFile = button.dataset.sound;
                    if (currentSound) {
                        currentSound.pause();
                        currentSound.currentTime = 0;
                    }
                    currentSound = new Audio(soundFile);
                    currentSound.loop = true;
                    currentSound.play();
                    document.getElementById('stop-sound').disabled = false;
                });
            });

            document.getElementById('stop-sound').addEventListener('click', () => {
                if (currentSound) {
                    currentSound.pause();
                    currentSound.currentTime = 0;
                    currentSound = null;
                }
                document.getElementById('stop-sound').disabled = true;
            });
        });

        function updateSessionCount() {
            const sessionCountElement = document.getElementById('session-count');
            if (sessionCountElement) sessionCountElement.textContent = sessionsCompleted;
        }

        function playCompletionSound() {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);

            oscillator.frequency.setValueAtTime(523, audioContext.currentTime);
            oscillator.type = 'sine';

            gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 1);

            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 1);
        }

        function saveToLocalStorage(key, value) {
            localStorage.setItem(key, JSON.stringify(value));
        }

        function getFromLocalStorage(key) {
            const value = localStorage.getItem(key);
            return value ? JSON.parse(value) : null;
        }
