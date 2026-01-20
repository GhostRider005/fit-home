// ===== CONFIGURATION GLOBALE =====
const APP_CONFIG = {
    startDate: '2026-01-28',
    endDate: '2026-04-24',
    trainingDays: ['monday', 'wednesday', 'friday'],
    phases: {
        adaptation: { weeks: [1, 4], color: '#3b82f6' },
        intensification: { weeks: [5, 8], color: '#7c3aed' },
        challenge: { weeks: [9, 12], color: '#f59e0b' }
    }
};

// ===== ÉTAT DE L'APPLICATION =====
let appState = {
    currentUser: 'user_' + Date.now(),
    sessions: JSON.parse(localStorage.getItem('fithome_sessions')) || [],
    preferences: JSON.parse(localStorage.getItem('fithome_preferences')) || {
        notifications: true,
        reminderTime: '18:00',
        theme: 'light'
    },
    achievements: JSON.parse(localStorage.getItem('fithome_achievements')) || [],
    currentWeek: 1
};

// ===== DONNÉES DES EXERCICES =====
const EXERCISES = [
    {
        id: 'pushups',
        name: 'Pompes Classiques',
        muscles: ['Pectoraux', 'Épaules', 'Triceps'],
        difficulty: 'Intermédiaire',
        description: 'Exercice fondamental pour le haut du corps',
        instructions: [
            'Positionnez vos mains à plat sur le sol, légèrement plus larges que les épaules',
            'Gardez votre corps droit de la tête aux pieds',
            'Descendez jusqu\'à ce que votre poitrine effleure le sol',
            'Poussez pour revenir à la position initiale',
            'Contractez vos abdos et fessiers pendant tout le mouvement'
        ],
        sets: 4,
        reps: 'max',
        rest: '60s',
        variations: ['Pieds surélevés', 'Mains rapprochées', 'Pompes inclinées'],
        tips: [
            'Ne laissez pas vos hanches s\'affaisser',
            'Contrôlez la descente sur 2 secondes',
            'Expirez en poussant vers le haut'
        ]
    },
    {
        id: 'diamond',
        name: 'Pompes Diamant',
        muscles: ['Triceps', 'Centre des pectoraux'],
        difficulty: 'Avancé',
        description: 'Variante ciblant particulièrement les triceps',
        instructions: [
            'Formez un losange avec vos mains sous votre poitrine',
            'Rapprochez vos pouces et index pour former un triangle',
            'Gardez vos coudes près du corps pendant la descente',
            'Descendez jusqu\'à ce que votre poitrine touche presque vos mains',
            'Poussez en concentrant l\'effort sur les triceps'
        ],
        sets: 3,
        reps: '8-12',
        rest: '60s',
        variations: ['Sur les genoux', 'Avec tempo', 'Avec élévation des pieds'],
        tips: [
            'Commencez par des pompes genoux si trop difficile',
            'Faites une pause de 1 seconde en bas du mouvement',
            'Gardez vos coudes pointant vers l\'arrière'
        ]
    },
    {
        id: 'dips',
        name: 'Dips sur Chaise',
        muscles: ['Arrière des bras', 'Épaules'],
        difficulty: 'Intermédiaire',
        description: 'Excellent pour développer l\'arrière des bras',
        instructions: [
            'Placez deux chaises face à face ou utilisez le bord de votre lit',
            'Mains sur le bord, doigts vers l\'avant',
            'Avancez vos pieds et descendez les fesses vers le sol',
            'Descendez jusqu\'à ce que vos bras soient parallèles au sol',
            'Poussez pour remonter en contractant les triceps'
        ],
        sets: 4,
        reps: '12',
        rest: '60s',
        variations: ['Pieds surélevés', 'Avec poids', 'Dips entre deux chaises'],
        tips: [
            'Ne descendez pas trop bas pour protéger les épaules',
            'Gardez le dos près du siège',
            'Contrôlez la descente sur 3 secondes'
        ]
    },
    {
        id: 'lunges',
        name: 'Fentes Sautées',
        muscles: ['Quadriceps', 'Fessiers', 'Mollets'],
        difficulty: 'Avancé',
        description: 'Développe l\'explosivité et la puissance des jambes',
        instructions: [
            'Debout, pieds largeur hanches',
            'Avancez un pied et descendez en fente',
            'Propulsez-vous pour sauter et changer de jambe en l\'air',
            'Atterrissez doucement en fente avec l\'autre jambe devant',
            'Répétez en alternant à chaque saut'
        ],
        sets: 3,
        reps: '15 par jambe',
        rest: '90s',
        variations: ['Fentes marchées', 'Fentes arrière', 'Fentes latérales'],
        tips: [
            'Gardez le torse droit pendant tout le mouvement',
            'Amortissez l\'atterrissage avec les muscles des jambes',
            'Commencez lentement pour maîtriser la technique'
        ]
    },
    {
        id: 'superman',
        name: 'Le Superman',
        muscles: ['Dos', 'Fessiers', 'Lombaires'],
        difficulty: 'Débutant',
        description: 'Renforce le dos pour une meilleure posture',
        instructions: [
            'Allongé sur le ventre, bras tendus devant vous',
            'Levez simultanément les bras et les jambes du sol',
            'Contractez les muscles du dos et des fessiers',
            'Maintenez la position pendant le temps indiqué',
            'Relâchez doucement et répétez'
        ],
        sets: 4,
        reps: '15 secondes maintien',
        rest: '45s',
        variations: ['Alterné bras-jambes', 'Avec haltères légers', 'Superman latéral'],
        tips: [
            'Regardez le sol pour garder la nuque alignée',
            'Ne forcez pas si vous ressentez des douleurs lombaires',
            'Respirez normalement pendant le maintien'
        ]
    }
];

// ===== BADGES DISPONIBLES =====
const BADGES = [
    {
        id: 'first_session',
        name: 'Première Séance',
        description: 'Compléter votre première séance',
        icon: 'fas fa-star',
        unlocked: false
    },
    {
        id: 'consistency_week',
        name: 'Semaine Consistante',
        description: '3 séances dans la même semaine',
        icon: 'fas fa-calendar-check',
        unlocked: false
    },
    {
        id: 'progression_pushups',
        name: 'Maître des Pompes',
        description: '+20% de répétitions aux pompes',
        icon: 'fas fa-fire',
        unlocked: false
    },
    {
        id: 'perfect_week',
        name: 'Semaine Parfaite',
        description: 'Toutes les séances à 100%',
        icon: 'fas fa-trophy',
        unlocked: false
    },
    {
        id: 'month_complete',
        name: 'Mois Complété',
        description: 'Terminer un mois complet',
        icon: 'fas fa-medal',
        unlocked: false
    },
    {
        id: 'triceps_master',
        name: 'Expert Triceps',
        description: 'Maîtriser dips et pompes diamant',
        icon: 'fas fa-dumbbell',
        unlocked: false
    }
];

// ===== INITIALISATION =====
document.addEventListener('DOMContentLoaded', function() {
    initApp();
    setupEventListeners();
    loadDashboard();
    renderExercises();
    renderCalendar();
    renderWeekPlanner();
    checkAchievements();
    setupNotifications();
});

// ===== FONCTIONS PRINCIPALES =====
function initApp() {
    console.log('FitHome Challenge - Initialisation');
    
    // Mettre à jour le compte à rebours
    updateCountdown();
    
    // Mettre à jour la date du jour
    updateCurrentDate();
    
    // Charger les sessions sauvegardées
    loadSessions();
    
    // Vérifier les notifications
    requestNotificationPermission();
}

function updateCountdown() {
    const startDate = new Date(APP_CONFIG.startDate);
    const now = new Date();
    const diff = startDate - now;
    
    if (diff > 0) {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        
        document.getElementById('days').textContent = days.toString().padStart(2, '0');
        document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
        document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
    } else {
        // Le programme a commencé
        document.getElementById('countdownTimer').innerHTML = `
            <div class="countdown-item">
                <span class="countdown-number">GO!</span>
                <span class="countdown-label">Le programme est lancé</span>
            </div>
        `;
    }
}

function updateCurrentDate() {
    const now = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('currentDate').textContent = now.toLocaleDateString('fr-FR', options);
}

function loadSessions() {
    const historyList = document.getElementById('historyList');
    const sessions = appState.sessions.slice(-10).reverse(); // Dernières 10 sessions
    
    historyList.innerHTML = sessions.map(session => `
        <div class="history-item">
            <div class="history-date">${formatDate(session.date)}</div>
            <div class="history-exercises">
                ${session.exercises.length} exercices complétés
                ${session.notes ? '<br><em>' + session.notes + '</em>' : ''}
            </div>
        </div>
    `).join('');
}

function renderExercises() {
    const container = document.getElementById('exercisesContainer');
    
    container.innerHTML = EXERCISES.map(exercise => `
        <div class="exercise-card" data-exercise="${exercise.id}">
            <div class="exercise-header">
                <div class="exercise-title">
                    <h3>${exercise.name}</h3>
                    <span class="difficulty-badge">${exercise.difficulty}</span>
                </div>
                <div class="exercise-muscles">
                    ${exercise.muscles.map(muscle => `
                        <span class="muscle-tag">${muscle}</span>
                    `).join('')}
                </div>
            </div>
            <div class="exercise-body">
                <p>${exercise.description}</p>
                
                <div class="exercise-stats">
                    <div class="exercise-stat">
                        <span class="number">${exercise.sets}</span>
                        <span class="label">Séries</span>
                    </div>
                    <div class="exercise-stat">
                        <span class="number">${exercise.reps}</span>
                        <span class="label">Répétitions</span>
                    </div>
                    <div class="exercise-stat">
                        <span class="number">${exercise.rest}</span>
                        <span class="label">Repos</span>
                    </div>
                    <div class="exercise-stat">
                        <span class="number">${exercise.muscles.length}</span>
                        <span class="label">Muscles</span>
                    </div>
                </div>
                
                <h4>Instructions :</h4>
                <ol class="exercise-steps">
                    ${exercise.instructions.map(instruction => `
                        <li>${instruction}</li>
                    `).join('')}
                </ol>
                
                ${exercise.tips ? `
                    <h4>Conseils :</h4>
                    <ul class="exercise-steps">
                        ${exercise.tips.map(tip => `
                            <li>${tip}</li>
                        `).join('')}
                    </ul>
                ` : ''}
                
                ${exercise.variations ? `
                    <h4>Variantes :</h4>
                    <div class="exercise-muscles">
                        ${exercise.variations.map(variation => `
                            <span class="muscle-tag">${variation}</span>
                        `).join('')}
                    </div>
                ` : ''}
            </div>
        </div>
    `).join('');
}

function renderCalendar() {
    const calendar = document.getElementById('trainingCalendar');
    const startDate = new Date(APP_CONFIG.startDate);
    const endDate = new Date(APP_CONFIG.endDate);
    
    let html = '';
    let currentDate = new Date(startDate);
    
    // En-têtes des jours
    const dayHeaders = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'];
    html += dayHeaders.map(day => `
        <div class="calendar-day header">${day}</div>
    `).join('');
    
    // Jours du mois précédent (pour alignement)
    const firstDay = startDate.getDay();
    for (let i = 0; i < firstDay; i++) {
        html += '<div class="calendar-day empty"></div>';
    }
    
    // Jours du programme
    while (currentDate <= endDate) {
        const dayOfWeek = currentDate.getDay();
        const isTrainingDay = APP_CONFIG.trainingDays.includes(
            ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'][dayOfWeek]
        );
        
        const dateStr = formatDate(currentDate);
        const isCompleted = appState.sessions.some(s => s.date === dateStr);
        
        let dayClass = 'calendar-day';
        if (isTrainingDay) {
            dayClass += ' training';
        } else {
            dayClass += ' rest';
        }
        
        if (isCompleted) {
            dayClass += ' completed';
        }
        
        html += `
            <div class="${dayClass}" data-date="${dateStr}">
                <div>${currentDate.getDate()}</div>
                ${isTrainingDay ? '<small>Séance</small>' : '<small>Repos</small>'}
            </div>
        `;
        
        currentDate.setDate(currentDate.getDate() + 1);
    }
    
    calendar.innerHTML = html;
}

function renderWeekPlanner() {
    const weekGrid = document.getElementById('weekGrid');
    const days = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];
    
    weekGrid.innerHTML = days.map((day, index) => {
        const isTrainingDay = ['Lundi', 'Mercredi', 'Vendredi'].includes(day);
        
        return `
            <div class="day-column">
                <div class="day-header">${day}</div>
                <div class="day-content ${isTrainingDay ? 'training' : ''}">
                    ${isTrainingDay ? 
                        'Séance complète<br><small>5 exercices</small>' : 
                        day === 'Samedi' ? 'Repos actif<br><small>Étirements' :
                        day === 'Dimanche' ? 'Repos complet' : 'Repos'}
                </div>
            </div>
        `;
    }).join('');
}

function loadDashboard() {
    // Calculer la progression globale
    const totalSessions = appState.sessions.length;
    const totalPossible = Math.floor((new Date(APP_CONFIG.endDate) - new Date(APP_CONFIG.startDate)) / (1000 * 60 * 60 * 24) / 7 * 3);
    const completionRate = totalPossible > 0 ? Math.min(100, Math.round((totalSessions / totalPossible) * 100)) : 0;
    
    // Calculer le temps total
    const totalMinutes = totalSessions * 60; // Estimation 60 min par séance
    const totalHours = Math.floor(totalMinutes / 60);
    const remainingMinutes = totalMinutes % 60;
    
    // Mettre à jour l'interface
    document.getElementById('globalProgress').style.width = `${completionRate}%`;
    document.getElementById('completionRate').textContent = `${completionRate}%`;
    document.getElementById('completedSessions').textContent = totalSessions;
    document.getElementById('totalTime').textContent = `${totalHours}h ${remainingMinutes}m`;
    
    // Charger l'entraînement du jour
    loadTodayWorkout();
    
    // Initialiser le graphique de progression
    initProgressChart();
    
    // Charger les badges
    renderBadges();
}

function loadTodayWorkout() {
    const todayWorkout = document.getElementById('todayWorkout');
    const today = new Date().toISOString().split('T')[0];
    const dayOfWeek = new Date().getDay();
    
    // Vérifier si c'est un jour d'entraînement
    const isTrainingDay = [1, 3, 5].includes(dayOfWeek); // Lundi=1, Mercredi=3, Vendredi=5
    
    if (isTrainingDay) {
        todayWorkout.innerHTML = `
            <h4>Séance du jour - Tous les exercices</h4>
            ${EXERCISES.map(exercise => `
                <div class="workout-exercise">
                    <span>${exercise.name}</span>
                    <span>${exercise.sets} × ${exercise.reps}</span>
                </div>
            `).join('')}
            <div class="workout-exercise">
                <span><strong>Total estimé :</strong></span>
                <span><strong>60-75 minutes</strong></span>
            </div>
        `;
    } else {
        todayWorkout.innerHTML = `
            <div class="rest-day-message">
                <i class="fas fa-bed fa-3x" style="color: var(--success); margin-bottom: 1rem;"></i>
                <h4>Jour de Repos</h4>
                <p>Profitez-en pour récupérer !</p>
                <p><small>Conseil : étirements légers et hydratation</small></p>
            </div>
        `;
    }
}

function initProgressChart() {
    const ctx = document.getElementById('progressChart').getContext('2d');
    
    // Préparer les données
    const weeks = Array.from({length: 12}, (_, i) => `Sem ${i + 1}`);
    const completedPerWeek = Array(12).fill(0);
    
    // Compter les sessions par semaine
    appState.sessions.forEach(session => {
        const sessionDate = new Date(session.date);
        const startDate = new Date(APP_CONFIG.startDate);
        const weekDiff = Math.floor((sessionDate - startDate) / (1000 * 60 * 60 * 24 * 7));
        if (weekDiff >= 0 && weekDiff < 12) {
            completedPerWeek[weekDiff]++;
        }
    });
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: weeks,
            datasets: [{
                label: 'Séances complétées',
                data: completedPerWeek,
                borderColor: 'rgb(59, 130, 246)',
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 3,
                    title: {
                        display: true,
                        text: 'Séances'
                    }
                }
            }
        }
    });
}

function renderBadges() {
    const container = document.getElementById('badgesContainer');
    
    container.innerHTML = BADGES.map(badge => {
        const isUnlocked = appState.achievements.includes(badge.id);
        
        return `
            <div class="badge-item ${isUnlocked ? 'unlocked' : ''}">
                <i class="${badge.icon}"></i>
                <div class="badge-name">${badge.name}</div>
                <div class="badge-desc">${badge.description}</div>
            </div>
        `;
    }).join('');
}

// ===== GESTION DES SESSIONS =====
function saveSession(sessionData) {
    // Vérifier si une session existe déjà pour cette date
    const existingIndex = appState.sessions.findIndex(s => s.date === sessionData.date);
    
    if (existingIndex >= 0) {
        // Mettre à jour la session existante
        appState.sessions[existingIndex] = sessionData;
    } else {
        // Ajouter une nouvelle session
        appState.sessions.push(sessionData);
    }
    
    // Sauvegarder dans localStorage
    localStorage.setItem('fithome_sessions', JSON.stringify(appState.sessions));
    
    // Mettre à jour l'affichage
    loadSessions();
    loadDashboard();
    
    // Vérifier les succès
    checkAchievements();
    
    // Afficher une notification
    showToast('Séance sauvegardée avec succès !', 'success');
}

function markRestDay(date) {
    const sessionData = {
        date: date,
        type: 'rest',
        notes: 'Jour de repos',
        exercises: []
    };
    
    saveSession(sessionData);
}

// ===== SUCCÈS ET BADGES =====
function checkAchievements() {
    const newAchievements = [];
    
    // Vérifier "Première Séance"
    if (appState.sessions.length > 0 && !appState.achievements.includes('first_session')) {
        newAchievements.push('first_session');
    }
    
    // Vérifier "Semaine Consistante"
    const lastWeekSessions = getSessionsForLastWeek();
    if (lastWeekSessions >= 3 && !appState.achievements.includes('consistency_week')) {
        newAchievements.push('consistency_week');
    }
    
    // Ajouter les nouveaux succès
    newAchievements.forEach(achievement => {
        if (!appState.achievements.includes(achievement)) {
            appState.achievements.push(achievement);
            showToast(`Badge débloqué : ${BADGES.find(b => b.id === achievement).name}`, 'success');
        }
    });
    
    // Sauvegarder
    if (newAchievements.length > 0) {
        localStorage.setItem('fithome_achievements', JSON.stringify(appState.achievements));
        renderBadges();
    }
}

function getSessionsForLastWeek() {
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    
    return appState.sessions.filter(session => {
        const sessionDate = new Date(session.date);
        return sessionDate >= oneWeekAgo && sessionDate <= new Date();
    }).length;
}

// ===== NOTIFICATIONS =====
function setupNotifications() {
    if ('Notification' in window && Notification.permission === 'granted') {
        scheduleDailyReminder();
    }
}

function requestNotificationPermission() {
    if ('Notification' in window && Notification.permission === 'default') {
        Notification.requestPermission().then(permission => {
            if (permission === 'granted') {
                showToast('Notifications activées', 'success');
                scheduleDailyReminder();
            }
        });
    }
}

function scheduleDailyReminder() {
    if (!appState.preferences.notifications) return;
    
    const [hours, minutes] = appState.preferences.reminderTime.split(':');
    const now = new Date();
    const reminderTime = new Date();
    
    reminderTime.setHours(parseInt(hours), parseInt(minutes), 0, 0);
    
    // Si l'heure est déjà passée aujourd'hui, planifier pour demain
    if (reminderTime < now) {
        reminderTime.setDate(reminderTime.getDate() + 1);
    }
    
    const timeUntilReminder = reminderTime - now;
    
    setTimeout(() => {
        if (Notification.permission === 'granted') {
            new Notification('FitHome Challenge', {
                body: 'C\'est l\'heure de votre séance d\'entraînement ! 💪',
                icon: '/assets/icons/muscle.svg'
            });
        }
        // Planifier pour le lendemain
        scheduleDailyReminder();
    }, timeUntilReminder);
}

// ===== OUTILS =====
class IntervalTimer {
    constructor() {
        this.workTime = 45;
        this.restTime = 15;
        this.isRunning = false;
        this.isWorkPhase = true;
        this.timeLeft = this.workTime;
        this.interval = null;
        this.audioContext = null;
    }
    
    start() {
        if (this.isRunning) return;
        
        this.isRunning = true;
        this.updateDisplay();
        
        this.interval = setInterval(() => {
            this.timeLeft--;
            this.updateDisplay();
            
            if (this.timeLeft <= 0) {
                this.playBeep();
                this.switchPhase();
            }
        }, 1000);
    }
    
    pause() {
        if (!this.isRunning) return;
        
        this.isRunning = false;
        clearInterval(this.interval);
    }
    
    reset() {
        this.pause();
        this.isWorkPhase = true;
        this.timeLeft = this.workTime;
        this.updateDisplay();
    }
    
    switchPhase() {
        this.isWorkPhase = !this.isWorkPhase;
        this.timeLeft = this.isWorkPhase ? this.workTime : this.restTime;
        this.updateDisplay();
    }
    
    updateDisplay() {
        const display = document.getElementById('timerDisplay');
        const minutes = Math.floor(this.timeLeft / 60);
        const seconds = this.timeLeft % 60;
        
        display.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        display.style.color = this.isWorkPhase ? 'var(--primary)' : 'var(--success)';
        
        // Mettre à jour le titre de la page
        document.title = `${minutes}:${seconds.toString().padStart(2, '0')} - ${this.isWorkPhase ? 'Travail' : 'Repos'} | FitHome`;
    }
    
    playBeep() {
        try {
            if (!this.audioContext) {
                this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            }
            
            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(this.audioContext.destination);
            
            oscillator.frequency.value = this.isWorkPhase ? 800 : 600;
            oscillator.type = 'sine';
            
            gainNode.gain.setValueAtTime(0.3, this.audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.5);
            
            oscillator.start(this.audioContext.currentTime);
            oscillator.stop(this.audioContext.currentTime + 0.5);
        } catch (e) {
            console.log('Audio non supporté');
        }
    }
}

// ===== ÉVÉNEMENTS =====
function setupEventListeners() {
    // Navigation mobile
    document.getElementById('navToggle').addEventListener('click', function() {
        document.querySelector('.nav-menu').classList.toggle('active');
    });
    
    // Navigation par ancres
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
            // Fermer le menu mobile si ouvert
            document.querySelector('.nav-menu').classList.remove('active');
            }
        });
    });
    
    // Démarrer le challenge
    document.getElementById('startChallenge').addEventListener('click', function() {
        showToast('Bonne chance pour votre challenge ! 💪', 'success');
        scrollToSection('program');
    });
    
    // Gestionnaire de date dans le journal
    const sessionDateInput = document.getElementById('sessionDate');
    sessionDateInput.value = new Date().toISOString().split('T')[0];
    
    document.getElementById('prevDate').addEventListener('click', function() {
        const currentDate = new Date(sessionDateInput.value);
        currentDate.setDate(currentDate.getDate() - 1);
        sessionDateInput.value = currentDate.toISOString().split('T')[0];
        updateSessionForm();
    });
    
    document.getElementById('nextDate').addEventListener('click', function() {
        const currentDate = new Date(sessionDateInput.value);
        currentDate.setDate(currentDate.getDate() + 1);
        sessionDateInput.value = currentDate.toISOString().split('T')[0];
        updateSessionForm();
    });
    
    sessionDateInput.addEventListener('change', updateSessionForm);
    
    // Sauvegarder une séance
    document.getElementById('saveSession').addEventListener('click', function() {
        const sessionDate = document.getElementById('sessionDate').value;
        const sessionData = collectSessionData(sessionDate);
        saveSession(sessionData);
    });
    
    // Marquer comme repos
    document.getElementById('markRestDay').addEventListener('click', function() {
        const sessionDate = document.getElementById('sessionDate').value;
        if (confirm(`Marquer le ${formatDate(new Date(sessionDate))} comme jour de repos ?`)) {
            markRestDay(sessionDate);
        }
    });
    
    // Timer intervalle
    const timer = new IntervalTimer();
    
    document.getElementById('startTimer').addEventListener('click', () => timer.start());
    document.getElementById('pauseTimer').addEventListener('click', () => timer.pause());
    document.getElementById('resetTimer').addEventListener('click', () => timer.reset());
    
    document.getElementById('workTime').addEventListener('change', function() {
        timer.workTime = parseInt(this.value);
        if (!timer.isRunning) timer.reset();
    });
    
    document.getElementById('restTime').addEventListener('change', function() {
        timer.restTime = parseInt(this.value);
    });
    
    // Calculateur de progression
    document.getElementById('calculateProgress').addEventListener('click', function() {
        const currentReps = parseInt(document.getElementById('currentReps').value);
        const goalReps = Math.ceil(currentReps * 1.2); // +20%
        const monthlyGoal = Math.ceil(currentReps * 1.1); // +10% par mois
        
        document.getElementById('progressResult').innerHTML = `
            <h4>Vos objectifs :</h4>
            <p><strong>Court terme (2 semaines) :</strong> ${currentReps + 2} répétitions</p>
            <p><strong>Moyen terme (1 mois) :</strong> ${monthlyGoal} répétitions</p>
            <p><strong>Long terme (3 mois) :</strong> ${goalReps} répétitions</p>
            <p><small>Augmentez de 1-2 répétitions par semaine</small></p>
        `;
    });
    
    // Notifications
    document.getElementById('notificationsBtn').addEventListener('click', function() {
        document.getElementById('notificationModal').classList.add('active');
    });
    
    document.getElementById('closeModal').addEventListener('click', function() {
        document.getElementById('notificationModal').classList.remove('active');
    });
    
    document.getElementById('saveNotifications').addEventListener('click', function() {
        appState.preferences.notifications = document.getElementById('dailyReminder').checked;
        appState.preferences.reminderTime = document.getElementById('reminderTime').value;
        
        localStorage.setItem('fithome_preferences', JSON.stringify(appState.preferences));
        
        showToast('Préférences sauvegardées', 'success');
        document.getElementById('notificationModal').classList.remove('active');
        
        if (appState.preferences.notifications) {
            scheduleDailyReminder();
        }
    });
    
    // Partager
    document.getElementById('shareBtn').addEventListener('click', function() {
        if (navigator.share) {
            navigator.share({
                title: 'FitHome Challenge',
                text: 'Je suis le programme FitHome Challenge pendant 3 mois ! Rejoins-moi 💪',
                url: window.location.href
            });
        } else {
            navigator.clipboard.writeText(window.location.href);
            showToast('Lien copié dans le presse-papier', 'success');
        }
    });
    
    // Exporter les données
    document.getElementById('exportData').addEventListener('click', function() {
        const dataStr = JSON.stringify({
            sessions: appState.sessions,
            achievements: appState.achievements,
            preferences: appState.preferences
        }, null, 2);
        
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `fithome-backup-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        
        showToast('Données exportées avec succès', 'success');
    });
    
    // Réinitialiser
    document.getElementById('resetData').addEventListener('click', function() {
        if (confirm('Êtes-vous sûr de vouloir réinitialiser toutes vos données ? Cette action est irréversible.')) {
            localStorage.clear();
            appState = {
                currentUser: 'user_' + Date.now(),
                sessions: [],
                preferences: {
                    notifications: true,
                    reminderTime: '18:00',
                    theme: 'light'
                },
                achievements: [],
                currentWeek: 1
            };
            
            initApp();
            loadDashboard();
            showToast('Données réinitialisées', 'success');
        }
    });
}

// ===== FONCTIONS UTILITAIRES =====
function formatDate(date) {
    const d = new Date(date);
    return d.toISOString().split('T')[0];
}

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        window.scrollTo({
            top: section.offsetTop - 80,
            behavior: 'smooth'
        });
    }
}

function showToast(message, type = 'success') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'warning' ? 'exclamation-triangle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

function collectSessionData(date) {
    const sessionData = {
        date: date,
        type: 'training',
        exercises: [],
        notes: document.querySelector('.notes-input')?.value || '',
        difficulty: document.querySelectorAll('.star.active').length
    };
    
    // Collecter les données de chaque exercice
    EXERCISES.forEach(exercise => {
        const reps = document.getElementById(`${exercise.id}-reps`)?.value;
        const sets = document.getElementById(`${exercise.id}-sets`)?.value;
        
        if (reps && sets) {
            sessionData.exercises.push({
                id: exercise.id,
                name: exercise.name,
                sets: parseInt(sets),
                reps: reps,
                completed: true
            });
        }
    });
    
    return sessionData;
}

function updateSessionForm() {
    const date = document.getElementById('sessionDate').value;
    const form = document.getElementById('sessionForm');
    
    // Vérifier si une session existe déjà pour cette date
    const existingSession = appState.sessions.find(s => s.date === date);
    
    if (existingSession) {
        // Charger les données existantes
        form.innerHTML = `
            <div class="session-info">
                <p><strong>Séance existante pour cette date</strong></p>
                <p>${existingSession.exercises.length} exercices enregistrés</p>
                ${existingSession.notes ? `<p>Notes: ${existingSession.notes}</p>` : ''}
                <button class="btn btn-outline" id="editSession">Modifier</button>
            </div>
        `;
        
        document.getElementById('editSession').addEventListener('click', () => {
            renderSessionForm(date, existingSession);
        });
    } else {
        // Nouveau formulaire
        renderSessionForm(date);
    }
}

function renderSessionForm(date, sessionData = null) {
    const form = document.getElementById('sessionForm');
    
    form.innerHTML = `
        <h4>Enregistrer votre séance du ${formatDate(date)}</h4>
        ${EXERCISES.map(exercise => {
            const exerciseData = sessionData?.exercises.find(e => e.id === exercise.id);
            
            return `
                <div class="exercise-log">
                    <div class="log-header">
                        <h5>${exercise.name}</h5>
                        <div class="log-controls">
                            <span>Séries: </span>
                            <input type="number" 
                                   id="${exercise.id}-sets" 
                                   class="set-input" 
                                   value="${exerciseData?.sets || exercise.sets}" 
                                   min="1" 
                                   max="10">
                            <span>Rép: </span>
                            <input type="text" 
                                   id="${exercise.id}-reps" 
                                   class="set-input" 
                                   value="${exerciseData?.reps || exercise.reps}">
                        </div>
                    </div>
                </div>
            `;
        }).join('')}
        
        <div class="difficulty-section">
            <label>Difficulté perçue :</label>
            <div class="difficulty-rating" id="difficultyRating">
                ${[1, 2, 3, 4, 5].map(star => `
                    <span class="star ${sessionData && sessionData.difficulty >= star ? 'active' : ''}" 
                          data-value="${star}">
                        <i class="fas fa-star"></i>
                    </span>
                `).join('')}
            </div>
        </div>
        
        <div class="notes-section">
            <label>Notes (optionnel) :</label>
            <textarea class="notes-input" placeholder="Comment s'est passée votre séance ?">${sessionData?.notes || ''}</textarea>
        </div>
    `;
    
    // Étoiles de difficulté
    document.querySelectorAll('.star').forEach(star => {
        star.addEventListener('click', function() {
            const value = parseInt(this.getAttribute('data-value'));
            const stars = document.querySelectorAll('.star');
            
            stars.forEach((s, index) => {
                s.classList.toggle('active', index < value);
            });
        });
    });
}

// Mettre à jour le compte à rebours toutes les minutes
setInterval(updateCountdown, 60000);