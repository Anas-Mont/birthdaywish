// Birthday Website JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize password protection first
    initPasswordProtection();
});

// Password Protection
function initPasswordProtection() {
    const passwordScreen = document.getElementById('passwordScreen');
    const mainContainer = document.getElementById('mainContainer');
    const passwordInput = document.getElementById('passwordInput');
    const unlockBtn = document.getElementById('unlockBtn');
    const passwordError = document.getElementById('passwordError');
    
    const correctPassword = 'Black';
    
    function checkPassword() {
        const enteredPassword = passwordInput.value.trim();
        
        if (enteredPassword.toLowerCase() === correctPassword.toLowerCase()) {
            // Correct password - show main content
            passwordScreen.style.opacity = '0';
            passwordScreen.style.transform = 'scale(0.8)';
            
            setTimeout(() => {
                passwordScreen.style.display = 'none';
                mainContainer.style.display = 'block';
                mainContainer.style.opacity = '0';
                mainContainer.style.transform = 'scale(0.9)';
                
                // Animate main container entrance
                setTimeout(() => {
                    mainContainer.style.transition = 'all 1s ease-out';
                    mainContainer.style.opacity = '1';
                    mainContainer.style.transform = 'scale(1)';
                    
                    // Initialize all features after password is correct
                    initAllFeatures();
                }, 100);
            }, 500);
        } else {
            // Wrong password - show error
            passwordError.textContent = 'Wrong password! Try again.';
            passwordInput.value = '';
            passwordInput.style.borderColor = '#ff6b6b';
            passwordInput.style.boxShadow = '0 0 20px rgba(255, 107, 107, 0.3)';
            
            // Shake animation
            passwordInput.style.animation = 'shake 0.5s ease-in-out';
            setTimeout(() => {
                passwordInput.style.animation = '';
                passwordInput.style.borderColor = 'rgba(255, 255, 255, 0.3)';
                passwordInput.style.boxShadow = 'none';
            }, 500);
        }
    }
    
    unlockBtn.addEventListener('click', checkPassword);
    
    passwordInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            checkPassword();
        }
    });
    
    // Clear error on input
    passwordInput.addEventListener('input', function() {
        passwordError.textContent = '';
        this.style.borderColor = 'rgba(255, 255, 255, 0.3)';
        this.style.boxShadow = 'none';
    });
}

// Initialize all features after password is correct
function initAllFeatures() {
    initConfetti();
    initHearts();
    initCakeAnimation();
    initQuestions();
    initMemories();
    initStats();
    initScrollAnimations();
    initMusic();
}

// Confetti Animation
function initConfetti() {
    const confettiContainer = document.getElementById('confettiContainer');
    
    function createConfetti() {
        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.animationDelay = Math.random() * 3 + 's';
            confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
            confettiContainer.appendChild(confetti);
            
            // Remove confetti after animation
            setTimeout(() => {
                if (confetti.parentNode) {
                    confetti.parentNode.removeChild(confetti);
                }
            }, 5000);
        }
    }
    
    // Create confetti on page load and periodically
    createConfetti();
    setInterval(createConfetti, 10000);
}

// Floating Hearts Animation
function initHearts() {
    const heartsContainer = document.getElementById('heartsContainer');
    
    function createHeart() {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.innerHTML = '💖';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDelay = Math.random() * 4 + 's';
        heart.style.animationDuration = (Math.random() * 3 + 3) + 's';
        heartsContainer.appendChild(heart);
        
        // Remove heart after animation
        setTimeout(() => {
            if (heart.parentNode) {
                heart.parentNode.removeChild(heart);
            }
        }, 7000);
    }
    
    // Create hearts periodically
    setInterval(createHeart, 2000);
}

// Cake Animation
function initCakeAnimation() {
    const blowCandlesBtn = document.getElementById('blowCandlesBtn');
    const candlesContainer = document.getElementById('candlesContainer');
    const wishMessage = document.getElementById('wishMessage');
    const cake = document.getElementById('birthdayCake');
    
    let candlesBlown = false;
    
    blowCandlesBtn.addEventListener('click', function() {
        if (candlesBlown) return;
        
        // Animate cake shake
        cake.style.animation = 'cake-shake 0.5s ease-in-out';
        
        // Blow out candles one by one
        const flames = document.querySelectorAll('.flame');
        flames.forEach((flame, index) => {
            setTimeout(() => {
                flame.classList.add('blown');
                // Add sparkle effect
                createSparkle(flame);
                // Play blow sound
                playSound(300, 0.3, 'sawtooth');
            }, index * 200);
        });
        
        // Show wish message after candle is blown
        setTimeout(() => {
            wishMessage.style.display = 'block';
            blowCandlesBtn.textContent = '🎉 Candle Blown! 🎉';
            blowCandlesBtn.disabled = true;
            candlesBlown = true;
            
            // Create celebration confetti
            createCelebrationConfetti();
            
            // Play celebration sound
            playSound(800, 0.5, 'sine');
            setTimeout(() => playSound(1000, 0.5, 'sine'), 200);
            setTimeout(() => playSound(1200, 0.5, 'sine'), 400);
        }, 500);
    });
    
    // Add cake shake animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes cake-shake {
            0%, 100% { transform: translateY(0) rotate(0deg); }
            25% { transform: translateY(-5px) rotate(-2deg); }
            75% { transform: translateY(-5px) rotate(2deg); }
        }
    `;
    document.head.appendChild(style);
}

// Create sparkle effect
function createSparkle(element) {
    const sparkle = document.createElement('div');
    sparkle.style.position = 'absolute';
    sparkle.style.width = '4px';
    sparkle.style.height = '4px';
    sparkle.style.background = '#f9ca24';
    sparkle.style.borderRadius = '50%';
    sparkle.style.left = '50%';
    sparkle.style.top = '50%';
    sparkle.style.transform = 'translate(-50%, -50%)';
    sparkle.style.animation = 'sparkle-fade 1s ease-out forwards';
    
    element.appendChild(sparkle);
    
    // Add sparkle animation
    const sparkleStyle = document.createElement('style');
    sparkleStyle.textContent = `
        @keyframes sparkle-fade {
            0% { 
                opacity: 1; 
                transform: translate(-50%, -50%) scale(0);
            }
            50% { 
                opacity: 1; 
                transform: translate(-50%, -50%) scale(1);
            }
            100% { 
                opacity: 0; 
                transform: translate(-50%, -50%) scale(0);
            }
        }
    `;
    document.head.appendChild(sparkleStyle);
    
    setTimeout(() => {
        if (sparkle.parentNode) {
            sparkle.parentNode.removeChild(sparkle);
        }
    }, 1000);
}

// Create celebration confetti
function createCelebrationConfetti() {
    const confettiContainer = document.getElementById('confettiContainer');
    
    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.animationDelay = '0s';
        confetti.style.animationDuration = '2s';
        confettiContainer.appendChild(confetti);
        
        setTimeout(() => {
            if (confetti.parentNode) {
                confetti.parentNode.removeChild(confetti);
            }
        }, 2000);
    }
}

// Interactive Questions
function initQuestions() {
    const questions = [
        {
            question: "What's your favorite birthday memory?",
            options: ["A surprise party!", "Getting my first pet!", "Family dinner together!", "All of the above!"],
            correct: 3
        },
        {
            question: "What's your dream birthday gift?",
            options: ["A new phone", "A trip somewhere special", "A surprise party", "Time with family"],
            correct: 1
        },
        {
            question: "What's your favorite birthday cake flavor?",
            options: ["Chocolate", "Vanilla", "Strawberry", "Red velvet"],
            correct: 0
        },
        {
            question: "How do you like to celebrate your birthday?",
            options: ["Big party with friends", "Quiet dinner with family", "Adventure day", "Movie marathon"],
            correct: 1
        },
        {
            question: "What's your birthday wish for this year?",
            options: ["Good health", "New adventures", "Success in studies", "All of the above!"],
            correct: 3
        }
    ];
    
    let currentQuestion = 0;
    let score = 0;
    
    const questionText = document.getElementById('questionText');
    const answerOptions = document.getElementById('answerOptions');
    const questionNumber = document.getElementById('questionNumber');
    const totalQuestions = document.getElementById('totalQuestions');
    const nextQuestionBtn = document.getElementById('nextQuestionBtn');
    
    totalQuestions.textContent = questions.length;
    
    function displayQuestion() {
        const q = questions[currentQuestion];
        questionText.textContent = q.question;
        questionNumber.textContent = currentQuestion + 1;
        
        answerOptions.innerHTML = '';
        q.options.forEach((option, index) => {
            const button = document.createElement('button');
            button.className = 'option-btn';
            button.textContent = option;
            button.dataset.answer = index;
            button.addEventListener('click', selectAnswer);
            answerOptions.appendChild(button);
        });
        
        nextQuestionBtn.style.display = 'none';
    }
    
    function selectAnswer(event) {
        const selectedBtn = event.target;
        const selectedAnswer = parseInt(selectedBtn.dataset.answer);
        const correctAnswer = questions[currentQuestion].correct;
        
        // Remove previous selections
        document.querySelectorAll('.option-btn').forEach(btn => {
            btn.classList.remove('selected');
            btn.disabled = true;
        });
        
        // Mark selected answer
        selectedBtn.classList.add('selected');
        
        // Check if correct
        if (selectedAnswer === correctAnswer) {
            selectedBtn.style.background = 'linear-gradient(45deg, #4CAF50, #45a049)';
            score++;
            showCorrectAnimation();
        } else {
            selectedBtn.style.background = 'linear-gradient(45deg, #f44336, #da190b)';
            // Show correct answer
            const correctBtn = answerOptions.children[correctAnswer];
            correctBtn.style.background = 'linear-gradient(45deg, #4CAF50, #45a049)';
            correctBtn.classList.add('selected');
        }
        
        // Show next button
        setTimeout(() => {
            nextQuestionBtn.style.display = 'block';
        }, 1000);
    }
    
    function showCorrectAnimation() {
        // Create celebration effect
        const celebration = document.createElement('div');
        celebration.style.position = 'fixed';
        celebration.style.top = '50%';
        celebration.style.left = '50%';
        celebration.style.transform = 'translate(-50%, -50%)';
        celebration.style.fontSize = '3rem';
        celebration.style.color = '#f9ca24';
        celebration.style.zIndex = '1000';
        celebration.style.pointerEvents = 'none';
        celebration.textContent = '🎉';
        celebration.style.animation = 'bounce 0.5s ease-out';
        
        document.body.appendChild(celebration);
        
        setTimeout(() => {
            if (celebration.parentNode) {
                celebration.parentNode.removeChild(celebration);
            }
        }, 1000);
    }
    
    function nextQuestion() {
        currentQuestion++;
        if (currentQuestion < questions.length) {
            displayQuestion();
        } else {
            showResults();
        }
    }
    
    function showResults() {
        const percentage = Math.round((score / questions.length) * 100);
        const message = percentage >= 80 ? 
            "Amazing! You know Eshal really well! 🎉" :
            percentage >= 60 ? 
            "Great job! You know Eshal pretty well! 😊" :
            "Nice try! You're learning about Eshal! 💕";
        
        questionText.innerHTML = `
            <h3>Quiz Complete! 🎊</h3>
            <p>You scored ${score} out of ${questions.length} (${percentage}%)</p>
            <p>${message}</p>
        `;
        
        answerOptions.innerHTML = '';
        nextQuestionBtn.style.display = 'none';
        
        // Create confetti for completion
        createCelebrationConfetti();
    }
    
    nextQuestionBtn.addEventListener('click', nextQuestion);
    
    // Start with first question
    displayQuestion();
}

// Interactive Memories Section
function initMemories() {
    const memoryCards = document.querySelectorAll('.memory-card');
    const memoryMessage = document.getElementById('memoryMessage');
    const memoryTitle = document.getElementById('memoryTitle');
    const memoryDescription = document.getElementById('memoryDescription');
    
    const memoryDetails = {
        1: {
            title: "🎂 Sweet 17 Details!",
            description: "You've been alive for 6,205 amazing days! That's 149,320 hours of being awesome! You were born in 2009, the same year the first iPhone was released!"
        },
        2: {
            title: "🌟 Libra Traits!",
            description: "As a Libra, you're known for being diplomatic, social, and having great taste! You love harmony and balance. Your ruling planet is Venus, making you naturally charming!"
        },
        3: {
            title: "🎈 Birthday Fun Facts!",
            description: "You share your birthday with famous people like Hugh Jackman and Luciano Pavarotti! October 12th is also World Arthritis Day, but today it's all about celebrating YOU!"
        },
        4: {
            title: "🎁 Birthday Wishes!",
            description: "May this year bring you endless joy, amazing adventures, and all the happiness your heart can hold. You deserve the world, Eshal!"
        },
        5: {
            title: "💖 Family Love!",
            description: "Your family treasures every moment with you. From your first smile to today, you've brought so much joy into our lives. We love you more than words can express!"
        },
        6: {
            title: "🎉 Celebration Time!",
            description: "Today we celebrate the incredible person you've become! You're smart, kind, funny, and absolutely amazing. Here's to making 17 the best year yet!"
        }
    };
    
    memoryCards.forEach(card => {
        card.addEventListener('click', function() {
            const memoryId = this.dataset.memory;
            const memory = memoryDetails[memoryId];
            
            if (memory) {
                // Hide other memory messages
                memoryMessage.style.display = 'none';
                
                // Show new memory message
                setTimeout(() => {
                    memoryTitle.textContent = memory.title;
                    memoryDescription.textContent = memory.description;
                    memoryMessage.style.display = 'block';
                    
                    // Add sparkle effect
                    createMemorySparkles();
                    
                    // Play sound effect
                    if (window.playSound) {
                        window.playSound(600, 0.3, 'sine');
                    }
                }, 100);
                
                // Add click animation
                this.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    this.style.transform = 'translateY(-10px) scale(1.02)';
                }, 150);
            }
        });
        
        // Add hover effects
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            if (!memoryMessage.style.display || memoryMessage.style.display === 'none') {
                this.style.transform = 'translateY(0) scale(1)';
            }
        });
    });
}

// Create sparkles for memory cards
function createMemorySparkles() {
    const memoryMessage = document.getElementById('memoryMessage');
    
    for (let i = 0; i < 20; i++) {
        const sparkle = document.createElement('div');
        sparkle.style.position = 'absolute';
        sparkle.style.width = '6px';
        sparkle.style.height = '6px';
        sparkle.style.background = '#f9ca24';
        sparkle.style.borderRadius = '50%';
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = Math.random() * 100 + '%';
        sparkle.style.animation = 'sparkle-fade 2s ease-out forwards';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.zIndex = '10';
        
        memoryMessage.appendChild(sparkle);
        
        setTimeout(() => {
            if (sparkle.parentNode) {
                sparkle.parentNode.removeChild(sparkle);
            }
        }, 2000);
    }
}

// Stats and Countdown Section
function initStats() {
    // Calculate stats
    const birthDate = new Date('2009-10-12');
    const currentDate = new Date();
    const nextBirthday = new Date('2025-10-12');
    
    // Calculate age
    const age = currentDate.getFullYear() - birthDate.getFullYear();
    
    // Calculate days alive
    const daysAlive = Math.floor((currentDate - birthDate) / (1000 * 60 * 60 * 24));
    
    // Calculate hours lived
    const hoursLived = Math.floor((currentDate - birthDate) / (1000 * 60 * 60));
    
    // Calculate days until next birthday
    let daysUntilNextBirthday = Math.floor((nextBirthday - currentDate) / (1000 * 60 * 60 * 24));
    if (daysUntilNextBirthday < 0) {
        // If next birthday has passed, calculate for next year
        const nextYearBirthday = new Date('2026-10-12');
        daysUntilNextBirthday = Math.floor((nextYearBirthday - currentDate) / (1000 * 60 * 60 * 24));
    }
    
    // Update stat numbers
    document.getElementById('ageNumber').textContent = age;
    document.getElementById('daysNumber').textContent = daysAlive.toLocaleString();
    document.getElementById('hoursNumber').textContent = hoursLived.toLocaleString();
    document.getElementById('nextBirthdayNumber').textContent = daysUntilNextBirthday;
    
    // Countdown timer
    function updateCountdown() {
        const now = new Date();
        let targetDate = new Date('2025-10-12');
        
        // If birthday has passed this year, target next year
        if (now > targetDate) {
            targetDate = new Date('2026-10-12');
        }
        
        const timeLeft = targetDate - now;
        
        if (timeLeft > 0) {
            const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
            const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);
            
            document.getElementById('daysLeft').textContent = days.toString().padStart(2, '0');
            document.getElementById('hoursLeft').textContent = hours.toString().padStart(2, '0');
            document.getElementById('minutesLeft').textContent = minutes.toString().padStart(2, '0');
            document.getElementById('secondsLeft').textContent = seconds.toString().padStart(2, '0');
        }
    }
    
    // Update countdown every second
    updateCountdown();
    setInterval(updateCountdown, 1000);
    
    // Add click animations to stat cards
    document.querySelectorAll('.stat-card').forEach(card => {
        card.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'translateY(-10px) scale(1.02)';
            }, 150);
            
            // Create sparkle effect
            createStatSparkles(this);
        });
    });
}

// Create sparkles for stat cards
function createStatSparkles(element) {
    for (let i = 0; i < 15; i++) {
        const sparkle = document.createElement('div');
        sparkle.style.position = 'absolute';
        sparkle.style.width = '4px';
        sparkle.style.height = '4px';
        sparkle.style.background = '#4ecdc4';
        sparkle.style.borderRadius = '50%';
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = Math.random() * 100 + '%';
        sparkle.style.animation = 'sparkle-fade 1.5s ease-out forwards';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.zIndex = '10';
        
        element.appendChild(sparkle);
        
        setTimeout(() => {
            if (sparkle.parentNode) {
                sparkle.parentNode.removeChild(sparkle);
            }
        }, 1500);
    }
}

// Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'slideInUp 1s ease-out forwards';
            }
        });
    }, observerOptions);
    
    // Observe all sections
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
}

// Music and Sound Effects
function initMusic() {
    // Create audio context for sound effects
    let audioContext;
    let backgroundMusicInterval;
    let musicEnabled = true;
    
    function initAudio() {
        if (!audioContext) {
            audioContext = new (window.AudioContext || window.webkitAudioContext)();
        }
    }
    
    // Play sound effect
    function playSound(frequency, duration, type = 'sine') {
        if (!musicEnabled) return;
        
        initAudio();
        
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
        oscillator.type = type;
        
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + duration);
    }
    
    // Play Happy Birthday song (melody)
    function playBirthdaySong() {
        if (!musicEnabled) return;
        
        const happyBirthdayMelody = [
            // Happy Birthday to You
            { freq: 523.25, duration: 0.4 }, // C5
            { freq: 523.25, duration: 0.2 }, // C5
            { freq: 659.25, duration: 0.4 }, // E5
            { freq: 523.25, duration: 0.4 }, // C5
            { freq: 698.46, duration: 0.4 }, // F5
            { freq: 659.25, duration: 0.8 }, // E5
            
            // Happy Birthday to You
            { freq: 523.25, duration: 0.4 }, // C5
            { freq: 523.25, duration: 0.2 }, // C5
            { freq: 659.25, duration: 0.4 }, // E5
            { freq: 523.25, duration: 0.4 }, // C5
            { freq: 783.99, duration: 0.4 }, // G5
            { freq: 698.46, duration: 0.8 }, // F5
            
            // Happy Birthday Dear Eshal
            { freq: 523.25, duration: 0.4 }, // C5
            { freq: 523.25, duration: 0.2 }, // C5
            { freq: 1046.50, duration: 0.4 }, // C6
            { freq: 880.00, duration: 0.4 }, // A5
            { freq: 698.46, duration: 0.4 }, // F5
            { freq: 659.25, duration: 0.4 }, // E5
            { freq: 587.33, duration: 0.8 }, // D5
            
            // Happy Birthday to You
            { freq: 987.77, duration: 0.4 }, // B5
            { freq: 987.77, duration: 0.2 }, // B5
            { freq: 880.00, duration: 0.4 }, // A5
            { freq: 698.46, duration: 0.4 }, // F5
            { freq: 783.99, duration: 0.4 }, // G5
            { freq: 698.46, duration: 1.2 }  // F5
        ];
        
        happyBirthdayMelody.forEach((note, index) => {
            setTimeout(() => {
                if (musicEnabled) {
                    playSound(note.freq, note.duration, 'sine');
                }
            }, index * 300);
        });
    }
    
    // Play background music continuously
    function playBackgroundMusic() {
        // Play birthday song immediately
        playBirthdaySong();
        
        backgroundMusicInterval = setInterval(() => {
            if (musicEnabled) {
                playBirthdaySong();
            }
        }, 15000); // Repeat every 15 seconds (full song duration)
    }
    
    // Start background music when website opens
    playBackgroundMusic();
    
    // Music toggle functionality
    const musicToggleBtn = document.getElementById('musicToggleBtn');
    const musicIcon = document.getElementById('musicIcon');
    const musicText = document.getElementById('musicText');
    
    musicToggleBtn.addEventListener('click', function() {
        musicEnabled = !musicEnabled;
        
        if (musicEnabled) {
            // Music ON
            this.classList.remove('music-off');
            musicIcon.className = 'fas fa-volume-up';
            musicText.textContent = 'Music ON';
            
            // Resume music
            playBackgroundMusic();
        } else {
            // Music OFF
            this.classList.add('music-off');
            musicIcon.className = 'fas fa-volume-mute';
            musicText.textContent = 'Music OFF';
            
            // Stop music
            if (backgroundMusicInterval) {
                clearInterval(backgroundMusicInterval);
            }
        }
    });
    
    // Add sound to correct answers
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('option-btn') && e.target.classList.contains('selected')) {
            if (e.target.style.background.includes('4CAF50')) {
                playSound(800, 0.3, 'sine');
            }
        }
    });
    
    // Global music function
    window.playMusic = playBirthdaySong;
    window.playSound = playSound;
}

// Share functionality
window.shareBirthday = function() {
    if (navigator.share) {
        navigator.share({
            title: 'Happy 17th Birthday Eshal!',
            text: 'Check out this amazing birthday website made by Anas!',
            url: window.location.href
        });
    } else {
        // Fallback: copy to clipboard
        navigator.clipboard.writeText(window.location.href).then(() => {
            alert('Birthday website link copied to clipboard! 🎉');
        });
    }
};

// Add some extra interactive elements
document.addEventListener('DOMContentLoaded', function() {
    // Add click effects to wish cards
    document.querySelectorAll('.wish-card').forEach(card => {
        card.addEventListener('click', function() {
            this.style.transform = 'translateY(-10px) scale(1.05)';
            setTimeout(() => {
                this.style.transform = 'translateY(-10px) scale(1)';
            }, 200);
            
            // Create heart effect
            const heart = document.createElement('div');
            heart.innerHTML = '💖';
            heart.style.position = 'absolute';
            heart.style.fontSize = '2rem';
            heart.style.pointerEvents = 'none';
            heart.style.animation = 'heart-float 2s ease-out forwards';
            heart.style.left = '50%';
            heart.style.top = '50%';
            heart.style.transform = 'translate(-50%, -50%)';
            
            this.appendChild(heart);
            
            setTimeout(() => {
                if (heart.parentNode) {
                    heart.parentNode.removeChild(heart);
                }
            }, 2000);
        });
    });
    
    // Add hover effects to social buttons
    document.querySelectorAll('.social-btn').forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.05)';
        });
        
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Add keyboard shortcuts and mobile touch improvements
document.addEventListener('keydown', function(e) {
    // Space bar to blow candles
    if (e.code === 'Space' && !e.target.matches('input, textarea')) {
        e.preventDefault();
        const blowBtn = document.getElementById('blowCandlesBtn');
        if (blowBtn && !blowBtn.disabled) {
            blowBtn.click();
        }
    }
    
    // Enter key for next question
    if (e.code === 'Enter' && e.target.classList.contains('option-btn')) {
        e.target.click();
    }
    
    // M key for music
    if (e.code === 'KeyM' && !e.target.matches('input, textarea')) {
        e.preventDefault();
        window.playMusic();
    }
});

// Add touch-friendly improvements for mobile
document.addEventListener('touchstart', function(e) {
    // Add haptic feedback for mobile devices
    if (navigator.vibrate && e.target.classList.contains('option-btn')) {
        navigator.vibrate(50); // Light vibration
    }
}, { passive: true });

// Improve touch interactions
document.addEventListener('DOMContentLoaded', function() {
    // Add touch feedback to interactive elements
    const interactiveElements = document.querySelectorAll('.option-btn, .memory-card, .stat-card, .social-btn, #blowCandlesBtn');
    
    interactiveElements.forEach(element => {
        element.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.95)';
        }, { passive: true });
        
        element.addEventListener('touchend', function() {
            setTimeout(() => {
                this.style.transform = '';
            }, 100);
        }, { passive: true });
    });
});

// Add loading animation
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 1s ease-in-out';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Add smooth scrolling for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
