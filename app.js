// ========================================
// IELTS Study Streak Application
// Main JavaScript - Complete Interactive System
// ========================================

// ========================================
// Application State Management
// ========================================
class AppState {
    constructor() {
        this.user = this.loadUser();
        this.currentView = 'onboarding';
        this.challenges = this.initializeChallenges();
        this.skills = this.initializeSkills();
        this.studyGroup = this.initializeStudyGroup();
        this.leaderboard = this.initializeLeaderboard();
        this.leagues = this.initializeLeagues();
        this.courseData = this.initializeCourseData();
    }

    loadUser() {
        const saved = localStorage.getItem('leapUserData');
        if (saved) {
            return JSON.parse(saved);
        }
        return {
            name: '',
            targetScore: 7.0,
            examDate: null,
            studyTime: 'evening',
            streak: 0,
            lastActive: null,
            completedChallenges: [],
            activityDates: [],
            badges: [],
            hasUsedFreeze: false,
            projectedScore: 5.5,
            totalPracticeTime: 0,
            skillProgress: {},
            onboardingComplete: false,
            leagueTier: 'bronze',
            weeklyPoints: 0,
            leagueEligible: false
        };
    }

    saveUser() {
        localStorage.setItem('leapUserData', JSON.stringify(this.user));
    }

    initializeChallenges() {
        return [
            {
                id: 1,
                type: 'Reading',
                title: 'Scanning for Details',
                duration: 15,
                description: 'Practice identifying key information quickly',
                skill: 'reading-scanning',
                questions: [
                    {
                        type: 'multiple-choice',
                        question: 'What is the main purpose of scanning in IELTS reading?',
                        options: [
                            'To read every word carefully',
                            'To find specific information quickly',
                            'To understand general ideas',
                            'To memorize the passage'
                        ],
                        correct: 1
                    },
                    {
                        type: 'fill-blank',
                        question: 'The capital of Australia is ___.',
                        answer: 'Canberra'
                    }
                ]
            },
            {
                id: 2,
                type: 'Vocabulary',
                title: 'Academic Word List',
                duration: 15,
                description: 'Master essential academic vocabulary',
                skill: 'vocabulary-academic',
                questions: [
                    {
                        type: 'multiple-choice',
                        question: 'What does "analyze" mean?',
                        options: [
                            'To break down and examine',
                            'To create something new',
                            'To memorize facts',
                            'To ignore details'
                        ],
                        correct: 0
                    }
                ]
            },
            {
                id: 3,
                type: 'Listening',
                title: 'Note-taking Practice',
                duration: 15,
                description: 'Improve your listening comprehension skills',
                skill: 'listening-notes',
                questions: [
                    {
                        type: 'multiple-choice',
                        question: 'When taking notes while listening, you should:',
                        options: [
                            'Write complete sentences',
                            'Use abbreviations and symbols',
                            'Memorize everything',
                            'Not take notes at all'
                        ],
                        correct: 1
                    }
                ]
            },
            {
                id: 4,
                type: 'Speaking',
                title: 'Fluency & Coherence',
                duration: 15,
                description: 'Practice speaking smoothly and logically',
                skill: 'speaking-fluency',
                questions: [
                    {
                        type: 'speaking-prompt',
                        question: 'Describe your hometown. Include details about location, population, and what makes it special.',
                        time: 120
                    }
                ]
            },
            {
                id: 5,
                type: 'Writing',
                title: 'Task 2 Planning',
                duration: 15,
                description: 'Learn to structure essay responses',
                skill: 'writing-structure',
                questions: [
                    {
                        type: 'essay-prompt',
                        question: 'Some people believe online learning is better than classroom learning. Discuss both views and give your opinion.',
                        wordCount: 250
                    }
                ]
            }
        ];
    }

    initializeSkills() {
        return {
            reading: [
                { id: 'reading-scanning', name: 'Scanning for Details', icon: '🔍', progress: 0 },
                { id: 'reading-skimming', name: 'Skimming for Main Ideas', icon: '📖', progress: 0 },
                { id: 'reading-vocabulary', name: 'Context Vocabulary', icon: '📚', progress: 0 },
                { id: 'reading-inference', name: 'Making Inferences', icon: '🧠', progress: 0 }
            ],
            writing: [
                { id: 'writing-structure', name: 'Essay Structure', icon: '📝', progress: 0 },
                { id: 'writing-grammar', name: 'Grammar Accuracy', icon: '✍️', progress: 0 },
                { id: 'writing-vocabulary', name: 'Advanced Vocabulary', icon: '💬', progress: 0 },
                { id: 'writing-coherence', name: 'Coherence & Cohesion', icon: '🔗', progress: 0 }
            ],
            listening: [
                { id: 'listening-notes', name: 'Note-taking', icon: '📋', progress: 0 },
                { id: 'listening-details', name: 'Detail Recognition', icon: '👂', progress: 0 },
                { id: 'listening-accent', name: 'Accent Familiarity', icon: '🗣️', progress: 0 },
                { id: 'listening-prediction', name: 'Prediction Skills', icon: '🎯', progress: 0 }
            ],
            speaking: [
                { id: 'speaking-fluency', name: 'Fluency & Coherence', icon: '💭', progress: 0 },
                { id: 'speaking-pronunciation', name: 'Pronunciation', icon: '🔊', progress: 0 },
                { id: 'speaking-vocabulary', name: 'Lexical Resource', icon: '📖', progress: 0 },
                { id: 'speaking-grammar', name: 'Grammar Range', icon: '📐', progress: 0 }
            ]
        };
    }

    initializeStudyGroup() {
        return {
            members: [
                { name: 'Priya S.', streak: 12, active: true, avatar: 'PS' },
                { name: 'Rahul K.', streak: 8, active: true, avatar: 'RK' },
                { name: 'Ananya M.', streak: 15, active: false, avatar: 'AM' },
                { name: 'Arjun V.', streak: 5, active: true, avatar: 'AV' }
            ],
            weeklyChallenge: {
                goal: 20,
                current: 14,
                description: 'Complete 20 challenges as a group this week'
            }
        };
    }

    initializeLeaderboard() {
        return [
            { rank: 1, name: 'Sanya Gupta', streak: 45, score: 1250, avatar: 'SG' },
            { rank: 2, name: 'Vikram Patel', streak: 38, score: 1180, avatar: 'VP' },
            { rank: 3, name: 'Nisha Reddy', streak: 42, score: 1150, avatar: 'NR' },
            { rank: 4, name: 'Karan Singh', streak: 35, score: 1080, avatar: 'KS' },
            { rank: 5, name: 'Isha Sharma', streak: 30, score: 980, avatar: 'IS' },
            { rank: 6, name: 'Rohan Das', streak: 28, score: 920, avatar: 'RD' },
            { rank: 7, name: 'Meera Joshi', streak: 25, score: 850, avatar: 'MJ' },
            { rank: 8, name: 'Aditya Kumar', streak: 22, score: 780, avatar: 'AK' },
            { rank: 9, name: 'Pooja Iyer', streak: 20, score: 720, avatar: 'PI' },
            { rank: 10, name: 'Amit Verma', streak: 18, score: 680, avatar: 'AV' }
        ];
    }

    initializeLeagues() {
        const leagueTiers = {
            bronze: { name: 'Bronze League', color: '#CD7F32', icon: '🥉' },
            silver: { name: 'Silver League', color: '#C0C0C0', icon: '🥈' },
            gold: { name: 'Gold League', color: '#FFD700', icon: '🥇' },
            diamond: { name: 'Diamond League', color: '#B9F2FF', icon: '💎' },
            ruby: { name: 'Ruby League', color: '#E0115F', icon: '👑' }
        };

        const generateLeagueParticipants = (tier) => {
            const participants = [];
            const names = [
                'Arjun Mehta', 'Priya Sharma', 'Ravi Kumar', 'Sneha Patel', 'Amit Singh',
                'Kavya Reddy', 'Rohan Gupta', 'Neha Joshi', 'Vikram Verma', 'Anjali Das',
                'Karan Shah', 'Pooja Iyer', 'Siddharth Roy', 'Divya Nair', 'Aditya Kapoor',
                'Ritika Bansal', 'Nikhil Desai', 'Isha Agarwal', 'Varun Malhotra', 'Simran Khanna',
                'Rahul Bhatia', 'Tanvi Singhal', 'Harsh Chopra', 'Megha Saxena', 'Kunal Jain',
                'Nidhi Rao', 'Manish Thakur', 'Shreya Pandey', 'Vishal Sen', 'Ananya Mittal'
            ];

            for (let i = 0; i < 30; i++) {
                participants.push({
                    rank: i + 1,
                    name: names[i],
                    weeklyPoints: Math.floor(Math.random() * 500) + 100,
                    avatar: names[i].split(' ').map(n => n[0]).join('')
                });
            }

            // Sort by weekly points
            participants.sort((a, b) => b.weeklyPoints - a.weeklyPoints);
            participants.forEach((p, i) => p.rank = i + 1);

            return participants;
        };

        return {
            tiers: leagueTiers,
            currentLeague: {
                tier: this.user.leagueTier || 'bronze',
                participants: generateLeagueParticipants(this.user.leagueTier || 'bronze'),
                weekEndsIn: 5 // days
            }
        };
    }

    initializeCourseData() {
        return {
            title: 'IELTS Foundation',
            progress: 42,
            lessons: [
                {
                    id: 1,
                    title: 'Getting Started with IELTS',
                    description: 'An introduction to the IELTS exam format and scoring system.',
                    icon: '📘',
                    status: 'completed'
                },
                {
                    id: 2,
                    title: 'Reading: The Basics',
                    description: 'Learn fundamental reading strategies for IELTS success.',
                    icon: '✈️',
                    status: 'current',
                    progress: 16
                },
                {
                    id: 3,
                    title: 'Writing Task 1 Fundamentals',
                    description: 'Master the essential skills for IELTS Writing Task 1.',
                    icon: '📝',
                    status: 'locked'
                },
                {
                    id: 4,
                    title: 'Listening Comprehension',
                    description: 'Develop effective listening strategies for the IELTS exam.',
                    icon: '🎧',
                    status: 'locked'
                },
                {
                    id: 5,
                    title: 'Speaking Part 1 Practice',
                    description: 'Build confidence in IELTS Speaking Part 1 interviews.',
                    icon: '🎤',
                    status: 'locked'
                }
            ]
        };
    }

    updateStreak() {
        const today = new Date().toDateString();
        const lastActive = this.user.lastActive ? new Date(this.user.lastActive).toDateString() : null;

        if (lastActive === today) {
            return; // Already completed today
        }

        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toDateString();

        if (lastActive === yesterdayStr) {
            // Consecutive day
            this.user.streak++;
        } else if (lastActive !== today) {
            // Streak broken
            this.user.streak = 1;
        }

        this.user.lastActive = new Date();
        this.user.activityDates.push(today);
        this.saveUser();
        this.checkMilestones();
    }

    checkMilestones() {
        const milestones = [
            { day: 7, badge: '7-day-warrior', emoji: '🔥', title: '7-Day Warrior', description: 'Completed 7 consecutive days!' },
            { day: 14, badge: '14-day-champion', emoji: '⭐', title: '14-Day Champion', description: 'Two weeks of dedication!' },
            { day: 21, badge: '21-day-master', emoji: '💎', title: '21-Day Master', description: 'Habit fully formed!' },
            { day: 30, badge: '30-day-legend', emoji: '👑', title: '30-Day Legend', description: 'One month of excellence!' }
        ];

        milestones.forEach(milestone => {
            if (this.user.streak === milestone.day && !this.user.badges.includes(milestone.badge)) {
                this.user.badges.push(milestone.badge);
                this.saveUser();
                this.showCelebration(milestone);
            }
        });
    }

    showCelebration(milestone) {
        const overlay = document.createElement('div');
        overlay.className = 'modal-overlay';
        overlay.innerHTML = `
            <div class="modal-content">
                <div class="celebration-emoji">${milestone.emoji}</div>
                <h2>${milestone.title}</h2>
                <p>${milestone.description}</p>
                <button class="btn btn-primary btn-large" onclick="app.closeCelebration()">Continue Streak!</button>
            </div>
        `;
        document.body.appendChild(overlay);

        // Add confetti effect
        this.showConfetti();
    }

    closeCelebration() {
        const overlay = document.querySelector('.modal-overlay');
        if (overlay) overlay.remove();
    }

    showConfetti() {
        // Simple confetti animation
        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.background = ['#FF6B35', '#001F3F', '#10B981', '#F59E0B'][Math.floor(Math.random() * 4)];
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.top = '-10px';
            confetti.style.borderRadius = '50%';
            confetti.style.zIndex = '1000';
            document.body.appendChild(confetti);

            const fall = confetti.animate([
                { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
                { transform: `translateY(100vh) rotate(${Math.random() * 360}deg)`, opacity: 0 }
            ], {
                duration: 2000 + Math.random() * 1000,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            });

            fall.onfinish = () => confetti.remove();
        }
    }
}

// ========================================
// View Manager
// ========================================
class ViewManager {
    constructor(app) {
        this.app = app;
    }

    render(view) {
        const mainContent = document.getElementById('main-content');
        this.app.state.currentView = view;

        switch (view) {
            case 'onboarding':
                this.renderOnboarding(mainContent);
                break;
            case 'dashboard':
                this.renderDashboard(mainContent);
                break;
            case 'challenge':
                this.renderChallenge(mainContent);
                break;
            case 'progress':
                this.renderProgress(mainContent);
                break;
            case 'roadmap':
                this.renderRoadmap(mainContent);
                break;
            case 'group':
                this.renderGroup(mainContent);
                break;
            case 'ranking':
                this.renderRanking(mainContent);
                break;
            default:
                this.renderDashboard(mainContent);
        }

        this.updateNavigation();
    }

    updateNavigation() {
        const navLinks = document.getElementById('navLinks');
        const navUser = document.getElementById('navUser');

        if (!this.app.state.user.onboardingComplete) {
            navLinks.innerHTML = '';
            navUser.innerHTML = '';
            return;
        }

        navLinks.innerHTML = `
            <a class="nav-link ${this.app.state.currentView === 'dashboard' ? 'active' : ''}" onclick="app.navigate('dashboard')">Dashboard</a>
            <a class="nav-link ${this.app.state.currentView === 'roadmap' ? 'active' : ''}" onclick="app.navigate('roadmap')">Roadmap</a>
            <a class="nav-link ${this.app.state.currentView === 'progress' ? 'active' : ''}" onclick="app.navigate('progress')">Progress</a>
            <a class="nav-link ${this.app.state.currentView === 'group' ? 'active' : ''}" onclick="app.navigate('group')">Study Group</a>
            <a class="nav-link ${this.app.state.currentView === 'ranking' ? 'active' : ''}" onclick="app.navigate('ranking')">Global Ranking</a>
        `;

        navUser.innerHTML = `
            <!-- Notification Bell -->
            <div style="position: relative;">
                <div onclick="app.toggleNotifications()" style="cursor: pointer; position: relative; padding: 0.5rem;">
                    <span style="font-size: 1.5rem;">🔔</span>
                    <span style="position: absolute; top: 0.25rem; right: 0.25rem; background: var(--error); color: white; border-radius: 50%; width: 18px; height: 18px; display: flex; align-items: center; justify-content: center; font-size: 0.625rem; font-weight: 700;">
                        ${this.app.getNotificationCount()}
                    </span>
                </div>
                
                <!-- Notification Dropdown -->
                <div id="notification-dropdown" style="display: none; position: absolute; top: 100%; right: 0; margin-top: 0.5rem; width: 380px; max-height: 500px; overflow-y: auto; background: white; border-radius: var(--radius-xl); box-shadow: var(--shadow-xl); z-index: 1000;">
                    <div style="padding: 1rem; border-bottom: 1px solid var(--gray-200); display: flex; justify-content: space-between; align-items: center;">
                        <h3 style="margin: 0; font-size: 1.25rem; color: var(--leap-blue);">Notifications</h3>
                        <a onclick="app.markAllAsRead()" style="cursor: pointer; font-size: 0.875rem; color: var(--leap-orange); text-decoration: none;">Mark all as read</a>
                    </div>
                    <div id="notification-list">
                        ${this.renderNotifications()}
                    </div>
                </div>
            </div>
            
            <div class="user-streak" onclick="app.showStreakModal()" style="cursor: pointer;">
                <span class="streak-emoji">🔥</span>
                <span>${this.app.state.user.streak} Day Streak</span>
            </div>
            <a onclick="app.signOut()" style="cursor: pointer; margin-left: 1rem; color: var(--gray-600); font-size: 0.875rem; text-decoration: none; transition: color 0.2s;" onmouseover="this.style.color='var(--leap-orange)'" onmouseout="this.style.color='var(--gray-600)'">
                Sign Out 🚪
            </a>
        `;
    }

    renderNotifications() {
        const notifications = this.app.getNotifications();

        if (notifications.length === 0) {
            return `<div style="padding: 2rem; text-align: center; color: var(--gray-500);">No new notifications</div>`;
        }

        return notifications.map(notif => `
            <div style="padding: 1rem; border-bottom: 1px solid var(--gray-100); display: flex; gap: 1rem; align-items: start; cursor: pointer; transition: background 0.2s;" onmouseover="this.style.background='var(--gray-50)'" onmouseout="this.style.background='white'">
                ${notif.unread ? '<div style="width: 8px; height: 8px; background: var(--success); border-radius: 50%; margin-top: 0.5rem;"></div>' : '<div style="width: 8px;"></div>'}
                <div style="font-size: 2rem;">${notif.icon}</div>
                <div style="flex: 1;">
                    <div style="font-size: 0.875rem; color: var(--gray-900); margin-bottom: 0.25rem; line-height: 1.4;">${notif.message}</div>
                    <div style="font-size: 0.75rem; color: var(--gray-500);">${notif.time}</div>
                </div>
            </div>
        `).join('');
    }

    renderOnboarding(container) {
        container.innerHTML = `
            <div style="max-width: 600px; margin: 0 auto;">
                <div class="card">
                    <div class="card-header">
                        <h1 class="card-title">Create Your Profile 🎯</h1>
                    </div>
                    <div class="card-body">
                        <p style="font-size: 1.125rem; margin-bottom: 2rem;">
                            Let's build your IELTS preparation streak! Studies show daily 15-minute practice 
                            is 3x more effective than cramming.
                        </p>

                        <form id="onboarding-form" onsubmit="app.completeOnboarding(event)">
                            <div class="form-group">
                                <label class="form-label">What's your name?</label>
                                <input type="text" class="form-input" name="name" required placeholder="Enter your name">
                            </div>

                            <div class="form-group">
                                <label class="form-label">What's your target IELTS score?</label>
                                <select class="form-select" name="targetScore" required>
                                    <option value="6.0">6.0 - Competent User</option>
                                    <option value="6.5">6.5 - Competent User</option>
                                    <option value="7.0" selected>7.0 - Good User</option>
                                    <option value="7.5">7.5 - Good User</option>
                                    <option value="8.0">8.0 - Very Good User</option>
                                    <option value="8.5">8.5 - Very Good User</option>
                                    <option value="9.0">9.0 - Expert User</option>
                                </select>
                            </div>

                            <div class="form-group">
                                <label class="form-label">When is your exam?</label>
                                <input type="date" class="form-input" name="examDate" required>
                            </div>

                            <div class="form-group">
                                <label class="form-label">When do you prefer to study each day?</label>
                                <select class="form-select" name="studyTime" required>
                                    <option value="morning">Morning (7-9 AM)</option>
                                    <option value="lunch">Lunch (12-2 PM)</option>
                                    <option value="evening" selected>Evening (7-9 PM)</option>
                                    <option value="night">Night (9-11 PM)</option>
                                </select>
                            </div>

                            <button type="submit" class="btn btn-primary btn-large" style="width: 100%; margin-top: 2rem;">
                                Create Account & Start Streak! 🚀
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        `;
    }

    renderDashboard(container) {
        const todayChallenge = this.app.getTodayChallenge();
        const daysUntilExam = this.app.getDaysUntilExam();

        container.innerHTML = `
            <div style="max-width: 900px; margin: 0 auto;">
                <!-- Welcome Section -->
                <div style="margin-bottom: 2rem; display: flex; align-items: center; gap: 1.5rem;">
                    <!-- Animated Hourglass -->
                    <div style="font-size: 3rem; animation: hourglass-spin 2s ease-in-out infinite;">
                        ⏳
                    </div>
                    
                    <!-- Welcome Text -->
                    <div style="flex: 1;">
                        <h1>Welcome back, ${this.app.state.user.name}! 👋</h1>
                        <p style="font-size: 1.125rem; color: var(--gray-600);">
                            ${this.app.state.user.examDate ? `<span id="exam-countdown">Calculating time until exam...</span>` : 'Keep building your skills!'}
                        </p>
                    </div>
                </div>

                <!-- Stats Overview Section -->
                <div style="display: grid; grid-template-columns: repeat(5, 1fr); gap: 1rem; margin-bottom: 2rem;">
                    <!-- Streak -->
                    <div class="card" style="text-align: center; padding: 1rem;">
                        <div style="font-size: 2rem; margin-bottom: 0.5rem;">🔥</div>
                        <div style="font-size: 1.5rem; font-weight: 700; color: var(--leap-orange); margin-bottom: 0.25rem;">
                            ${this.app.state.user.streak}
                        </div>
                        <div style="font-size: 0.75rem; color: var(--gray-600);">Streak</div>
                    </div>

                    <!-- Leaderboard Rank -->
                    <div class="card" style="text-align: center; padding: 1rem;">
                        <div style="font-size: 2rem; margin-bottom: 0.5rem;">🏆</div>
                        <div style="font-size: 1.5rem; font-weight: 700; color: var(--leap-blue); margin-bottom: 0.25rem;">
                            #${Math.floor(Math.random() * 50) + 1}
                        </div>
                        <div style="font-size: 0.75rem; color: var(--gray-600);">Leaderboard</div>
                    </div>

                    <!-- League Rank -->
                    <div class="card" style="text-align: center; padding: 1rem;">
                        <div style="font-size: 2rem; margin-bottom: 0.5rem;">⚡</div>
                        <div style="font-size: 1.5rem; font-weight: 700; color: var(--success); margin-bottom: 0.25rem;">
                            #${Math.floor(Math.random() * 30) + 1}
                        </div>
                        <div style="font-size: 0.75rem; color: var(--gray-600);">League Rank</div>
                    </div>

                    <!-- Rooms Completed -->
                    <div class="card" style="text-align: center; padding: 1rem;">
                        <div style="font-size: 2rem; margin-bottom: 0.5rem;">📚</div>
                        <div style="font-size: 1.5rem; font-weight: 700; color: var(--leap-blue); margin-bottom: 0.25rem;">
                            ${this.app.state.user.completedChallenges.length}
                        </div>
                        <div style="font-size: 0.75rem; color: var(--gray-600);">Rooms</div>
                    </div>

                    <!-- Badges Earned -->
                    <div class="card" style="text-align: center; padding: 1rem;">
                        <div style="font-size: 2rem; margin-bottom: 0.5rem;">🎖️</div>
                        <div style="font-size: 1.5rem; font-weight: 700; color: var(--leap-orange); margin-bottom: 0.25rem;">
                            ${this.app.state.user.badges.length}
                        </div>
                        <div style="font-size: 0.75rem; color: var(--gray-600);">Badges</div>
                    </div>
                </div>

                <!-- My Learning Section -->
                <div class="card" style="margin-bottom: 2rem;">
                    <div class="card-header">
                        <h2 style="margin: 0; font-size: 1.5rem;">My Learning</h2>
                    </div>
                    <div class="card-body">
                        ${this.renderCourseProgress()}
                    </div>
                </div>

                <!-- Today's Challenge -->
                <div class="challenge-card" style="margin-bottom: 2rem;">
                    <div class="challenge-header">
                        <span class="challenge-type">${todayChallenge.type}</span>
                        <h2 class="challenge-title">${todayChallenge.title}</h2>
                        <div class="challenge-duration">
                            <span>⏱️</span>
                            <span>${todayChallenge.duration} minutes</span>
                        </div>
                    </div>
                    <div class="challenge-body">
                        <p style="font-size: 1.125rem; margin-bottom: 1.5rem;">${todayChallenge.description}</p>
                        <button class="btn btn-primary btn-large" onclick="app.startChallenge(${todayChallenge.id})">
                            Start Today's Challenge 🎯
                        </button>
                    </div>
                </div>

                <!-- Quick Stats Grid -->
                <div class="grid grid-3" style="margin-bottom: 2rem;">
                    <div class="card">
                        <h4>Projected Score</h4>
                        <div style="font-size: 2.5rem; font-weight: 800; color: var(--leap-orange);">
                            ${this.app.state.user.projectedScore.toFixed(2)}
                        </div>
                        <p style="color: var(--gray-600); margin: 0;">Current Band</p>
                    </div>
                    <div class="card">
                        <h4>Challenges Completed</h4>
                        <div style="font-size: 2.5rem; font-weight: 800; color: var(--leap-blue);">
                            ${this.app.state.user.completedChallenges.length}
                        </div>
                        <p style="color: var(--gray-600); margin: 0;">Total Activities</p>
                    </div>
                    <div class="card">
                        <h4>Practice Time</h4>
                        <div style="font-size: 2.5rem; font-weight: 800; color: var(--success);">
                            ${Math.floor(this.app.state.user.totalPracticeTime / 60)}h
                        </div>
                        <p style="color: var(--gray-600); margin: 0;">Total Hours</p>
                    </div>
                </div>
            </div>
        `;

        // Start the exam countdown timer if exam date exists
        if (this.app.state.user.examDate) {
            this.startExamCountdown();
        }
    }

    startExamCountdown() {
        const updateCountdown = () => {
            const examDate = new Date(this.app.state.user.examDate);
            const now = new Date();
            const difference = examDate - now;

            if (difference <= 0) {
                const countdownElement = document.getElementById('exam-countdown');
                if (countdownElement) {
                    countdownElement.textContent = 'Your IELTS exam is today! Good luck! 🎯';
                }
                return;
            }

            const days = Math.floor(difference / (1000 * 60 * 60 * 24));
            const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((difference % (1000 * 60)) / 1000);

            const countdownElement = document.getElementById('exam-countdown');
            if (countdownElement) {
                countdownElement.innerHTML = `
                    <span style="font-weight: 600; color: var(--leap-orange);">${days}</span> days, 
                    <span style="font-weight: 600; color: var(--leap-orange);">${hours}</span> hours, 
                    <span style="font-weight: 600; color: var(--leap-orange);">${minutes}</span> minutes, 
                    <span style="font-weight: 600; color: var(--leap-orange);">${seconds}</span> seconds until your IELTS exam
                `;
            }
        };

        // Update immediately
        updateCountdown();

        // Update every second
        if (this.countdownInterval) {
            clearInterval(this.countdownInterval);
        }
        this.countdownInterval = setInterval(updateCountdown, 1000);
    }

    renderCourseProgress() {
        const course = this.app.state.courseData;

        return `
            <!-- Course Title and Progress -->
            <div style="margin-bottom: 1.5rem;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.75rem;">
                    <h3 style="font-size: 1.25rem; font-weight: 700; color: var(--leap-blue); margin: 0;">${course.title}</h3>
                    <span style="font-size: 1.125rem; font-weight: 700; color: var(--leap-orange);">${course.progress}%</span>
                </div>
                <div class="progress-bar-container" style="height: 8px;">
                    <div class="progress-bar" style="width: ${course.progress}%;"></div>
                </div>
            </div>

            <!-- Lessons List -->
            <div style="display: flex; flex-direction: column; gap: 1rem;">
                ${course.lessons.map(lesson => this.renderLessonItem(lesson)).join('')}
            </div>

            <!-- Action Buttons -->
            <div style="display: flex; gap: 1rem; margin-top: 1.5rem;">
                <button class="btn btn-outline" style="flex: 1;" onclick="app.navigate('roadmap')">View Path</button>
                <button class="btn btn-primary" style="flex: 2;">▶ Resume Learning</button>
            </div>
        `;
    }

    renderLessonItem(lesson) {
        if (lesson.status === 'completed') {
            return `
                <div style="display: flex; align-items: flex-start; gap: 1rem; padding: 1rem; background: var(--gray-50); border-radius: 12px; border: 2px solid var(--gray-200);">
                    <div style="width: 56px; height: 56px; border-radius: 50%; background: linear-gradient(135deg, var(--leap-blue) 0%, var(--leap-blue-light) 100%); display: flex; align-items: center; justify-content: center; font-size: 1.75rem; flex-shrink: 0;">
                        ${lesson.icon}
                    </div>
                    <div style="flex: 1;">
                        <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.25rem;">
                            <h4 style="font-size: 1rem; font-weight: 700; color: var(--leap-blue); margin: 0;">${lesson.title}</h4>
                            <span style="font-size: 0.75rem; color: var(--success);">✓</span>
                        </div>
                        <p style="font-size: 0.875rem; color: var(--gray-600); margin: 0;">${lesson.description}</p>
                    </div>
                </div>
            `;
        } else if (lesson.status === 'current') {
            return `
                <div style="display: flex; align-items: flex-start; gap: 1rem; padding: 1rem; background: var(--white); border-radius: 12px; border: 2px solid var(--leap-orange); box-shadow: var(--shadow-md); position: relative;">
                    <div style="position: relative;">
                        <div style="width: 56px; height: 56px; border-radius: 50%; background: linear-gradient(135deg, var(--leap-orange) 0%, var(--leap-orange-dark) 100%); display: flex; align-items: center; justify-content: center; font-size: 1.75rem; flex-shrink: 0;">
                            ${lesson.icon}
                        </div>
                        <div style="position: absolute; bottom: -4px; right: -4px; width: 32px; height: 32px; border-radius: 50%; background: white; display: flex; align-items: center; justify-content: center; font-size: 0.75rem; font-weight: 700; color: var(--leap-orange); border: 2px solid var(--leap-orange);">
                            ${lesson.progress}%
                        </div>
                    </div>
                    <div style="flex: 1;">
                        <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.25rem;">
                            <h4 style="font-size: 1rem; font-weight: 700; color: var(--leap-blue); margin: 0;">${lesson.title}</h4>
                        </div>
                        <p style="font-size: 0.875rem; color: var(--gray-600); margin: 0;">${lesson.description}</p>
                    </div>
                    <div style="display: flex; align-items: center; justify-content: center;">
                        <button class="btn btn-primary" style="border-radius: 50%; width: 48px; height: 48px; padding: 0; display: flex; align-items: center; justify-content: center;">▶</button>
                    </div>
                </div>
            `;
        } else {
            return `
                <div style="display: flex; align-items: flex-start; gap: 1rem; padding: 1rem; background: var(--gray-50); border-radius: 12px; border: 2px solid var(--gray-200); opacity: 0.6;">
                    <div style="width: 56px; height: 56px; border-radius: 50%; background: var(--gray-300); display: flex; align-items: center; justify-content: center; font-size: 1.75rem; flex-shrink: 0;">
                        ${lesson.icon}
                    </div>
                    <div style="flex: 1;">
                        <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.25rem;">
                            <h4 style="font-size: 1rem; font-weight: 700; color: var(--gray-600); margin: 0;">${lesson.title}</h4>
                            <span style="font-size: 0.75rem; color: var(--gray-400);">🔒</span>
                        </div>
                        <p style="font-size: 0.875rem; color: var(--gray-500); margin: 0;">${lesson.description}</p>
                    </div>
                </div>
            `;
        }
    }

    renderChallenge(container) {
        const challenge = this.app.currentChallenge;
        if (!challenge) {
            this.render('dashboard');
            return;
        }

        container.innerHTML = `
            <div style="max-width: 800px; margin: 0 auto;">
                <div class="card">
                    <div class="card-header">
                        <div>
                            <span style="display: inline-block; padding: 0.5rem 1rem; background: var(--leap-orange); color: white; border-radius: 20px; font-weight: 700; font-size: 0.875rem; margin-bottom: 0.5rem;">
                                ${challenge.type}
                            </span>
                            <h2 class="card-title">${challenge.title}</h2>
                        </div>
                        <div style="text-align: right; color: var(--gray-600);">
                            <div style="font-size: 2rem; font-weight: 700; color: var(--leap-orange);">15:00</div>
                            <div style="font-size: 0.875rem;">Time Remaining</div>
                        </div>
                    </div>
                    <div class="card-body">
                        <div id="challenge-questions">
                            ${this.renderChallengeQuestions(challenge)}
                        </div>
                        <div style="margin-top: 2rem; text-align: center;">
                            <button class="btn btn-primary btn-large" onclick="app.completeChallenge()">
                                Complete Challenge ✓
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    renderChallengeQuestions(challenge) {
        return challenge.questions.map((q, index) => {
            if (q.type === 'multiple-choice') {
                return `
                    <div style="margin-bottom: 2rem; padding: 1.5rem; background: var(--gray-50); border-radius: 12px;">
                        <h4 style="margin-bottom: 1rem;">Question ${index + 1}</h4>
                        <p style="font-size: 1.125rem; margin-bottom: 1rem;">${q.question}</p>
                        <div style="display: flex; flex-direction: column; gap: 0.75rem;">
                            ${q.options.map((option, i) => `
                                <label style="display: flex; align-items: center; padding: 1rem; background: white; border: 2px solid var(--gray-200); border-radius: 8px; cursor: pointer; transition: all 0.2s;">
                                    <input type="radio" name="q${index}" value="${i}" style="margin-right: 0.75rem;">
                                    <span>${option}</span>
                                </label>
                            `).join('')}
                        </div>
                    </div>
                `;
            } else if (q.type === 'fill-blank') {
                return `
                    <div style="margin-bottom: 2rem; padding: 1.5rem; background: var(--gray-50); border-radius: 12px;">
                        <h4 style="margin-bottom: 1rem;">Question ${index + 1}</h4>
                        <p style="font-size: 1.125rem; margin-bottom: 1rem;">${q.question}</p>
                        <input type="text" class="form-input" placeholder="Type your answer">
                    </div>
                `;
            } else if (q.type === 'speaking-prompt') {
                return `
                    <div style="margin-bottom: 2rem; padding: 1.5rem; background: var(--gray-50); border-radius: 12px;">
                        <h4 style="margin-bottom: 1rem;">Speaking Prompt</h4>
                        <p style="font-size: 1.125rem; margin-bottom: 1rem;">${q.question}</p>
                        <div style="text-align: center; padding: 2rem; background: white; border-radius: 8px;">
                            <div style="font-size: 3rem; margin-bottom: 1rem;">🎤</div>
                            <button class="btn btn-secondary">Start Recording</button>
                            <p style="margin-top: 1rem; color: var(--gray-600); font-size: 0.875rem;">Speak for ${q.time} seconds</p>
                        </div>
                    </div>
                `;
            } else if (q.type === 'essay-prompt') {
                return `
                    <div style="margin-bottom: 2rem; padding: 1.5rem; background: var(--gray-50); border-radius: 12px;">
                        <h4 style="margin-bottom: 1rem;">Essay Task</h4>
                        <p style="font-size: 1.125rem; margin-bottom: 1rem;">${q.question}</p>
                        <textarea class="form-textarea" placeholder="Write your essay here..." style="min-height: 300px;"></textarea>
                        <p style="margin-top: 0.5rem; color: var(--gray-600); font-size: 0.875rem;">Target: ${q.wordCount} words</p>
                    </div>
                `;
            }
        }).join('');
    }

    renderProgress(container) {
        // Initialize default view
        if (!this.progressView) {
            this.progressView = 'skills';
        }

        container.innerHTML = `
            <div style="max-width: 1200px; margin: 0 auto;">
                <h1 style="margin-bottom: 2rem;">Your Progress 📊</h1>
                
                <!-- View Selector Buttons -->
                <div style="display: flex; gap: 1rem; margin-bottom: 2rem;">
                    <button 
                        class="btn ${this.progressView === 'skills' ? 'btn-primary' : 'btn-outline'}" 
                        onclick="app.switchProgressView('skills')"
                        style="${this.progressView === 'skills' ? 'background: var(--leap-orange); color: white;' : ''}">
                        Skill Mastery Tree
                    </button>
                    <button 
                        class="btn ${this.progressView === 'heatmap' ? 'btn-primary' : 'btn-outline'}" 
                        onclick="app.switchProgressView('heatmap')"
                        style="${this.progressView === 'heatmap' ? 'background: var(--leap-orange); color: white;' : ''}">
                        Activity Heatmap
                    </button>
                    <button 
                        class="btn ${this.progressView === 'badges' ? 'btn-primary' : 'btn-outline'}" 
                        onclick="app.switchProgressView('badges')"
                        style="${this.progressView === 'badges' ? 'background: var(--leap-orange); color: white;' : ''}">
                        Achievements and Badges
                    </button>
                </div>

                ${this.progressView === 'skills' ? `
                <!-- Skill Mastery Tree -->
                <div class="card" style="margin-bottom: 2rem;">
                    <div class="card-header">
                        <h3 class="card-title">Skill Mastery Tree</h3>
                    </div>
                    <div class="card-body">
                        ${Object.entries(this.app.state.skills).map(([category, skills]) => `
                            <div style="margin-bottom: 2rem;">
                                <h4 style="text-transform: capitalize; margin-bottom: 1rem; color: var(--leap-orange);">${category}</h4>
                                <div class="skill-tree">
                                    ${skills.map(skill => `
                                        <div class="skill-item ${skill.progress === 100 ? 'completed' : ''}">
                                            <div class="skill-icon">${skill.icon}</div>
                                            <div class="skill-name">${skill.name}</div>
                                            <div class="skill-progress">
                                                <div class="progress-bar-container">
                                                    <div class="progress-bar" style="width: ${skill.progress}%"></div>
                                                </div>
                                                <div class="progress-text">${skill.progress}%</div>
                                            </div>
                                        </div>
                                    `).join('')}
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
                ` : ''}

                ${this.progressView === 'heatmap' ? `
                <!-- Activity Heatmap -->
                <div class="card" style="margin-bottom: 2rem;">
                    <div class="card-header">
                        <h3 class="card-title">Activity Heatmap</h3>
                    </div>
                    <div class="card-body">
                        ${this.renderHeatmap()}
                    </div>
                </div>
                ` : ''}

                ${this.progressView === 'badges' ? `
                <!-- Achievements -->
                <div class="card">
                    <div class="card-header">
                        <h3 class="card-title">Achievements & Badges</h3>
                    </div>
                    <div class="card-body">
                        <!-- Badge Counter -->
                        <div style="text-align: center; margin-bottom: 2rem;">
                            <div style="font-size: 3.5rem; font-weight: 700; color: var(--leap-orange); line-height: 1;">
                                ${this.app.state.user.badges.length} / 22
                            </div>
                            <div style="font-size: 1.25rem; font-weight: 600; color: var(--gray-700); margin-top: 0.5rem;">
                                Badges Earned
                            </div>
                        </div>
                        
                        <div class="badge-grid">
                            ${this.renderBadges()}
                        </div>
                    </div>
                </div>
                ` : ''}
            </div>
        `;
    }

    renderHeatmap() {
        const days = 28;
        const cells = [];
        const today = new Date();

        for (let i = days - 1; i >= 0; i--) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            const dateStr = date.toDateString();
            const activity = this.app.state.user.activityDates.filter(d => d === dateStr).length;
            const intensity = Math.min(activity, 4);

            cells.push(`<div class="heatmap-cell intensity-${intensity}" title="${dateStr}"></div>`);
        }

        return `
            <div style="margin-bottom: 0.5rem; display: flex; justify-content: space-between; font-size: 0.75rem; color: var(--gray-600);">
                <span>4 weeks ago</span>
                <span>Today</span>
            </div>
            <div class="heatmap">${cells.join('')}</div>
            <div style="margin-top: 1rem; display: flex; align-items: center; gap: 0.5rem; font-size: 0.75rem; color: var(--gray-600);">
                <span>Less</span>
                <div class="heatmap-cell intensity-0"></div>
                <div class="heatmap-cell intensity-1"></div>
                <div class="heatmap-cell intensity-2"></div>
                <div class="heatmap-cell intensity-3"></div>
                <div class="heatmap-cell intensity-4"></div>
                <span>More</span>
            </div>
        `;
    }

    renderBadges() {
        const allBadges = [
            // Streak Badges
            { id: '3-day-streak', emoji: '🔥', name: '3 Day Streak', requirement: 'Achieving a 3 day hacking streak', rarity: 'Common: 40.8%' },
            { id: '7-day-streak', emoji: '🔥', name: '7 Day Streak', requirement: 'Achieving a 7 day hacking streak', rarity: 'Common: 27.3%' },
            { id: '30-day-streak', emoji: '🏔️', name: '30 Day Streak', requirement: 'Hacking for 30 days solid', rarity: 'Common: 12.5%' },
            { id: '90-day-streak', emoji: '🏔️', name: '90 Day Streak', requirement: 'Hacking for 90 days in a row', rarity: 'Rare: 4.7%' },
            { id: '180-day-streak', emoji: '🏔️', name: '180 Day Streak', requirement: 'Hacking for 180 days in a row', rarity: 'Rare: 2.1%' },
            { id: '1000-day-streak', emoji: '🏔️', name: '1000 Day Streak', requirement: 'Hacking for 1000 days in a row', rarity: 'Epic: 0.2%' },
            { id: '1250-day-streak', emoji: '🏔️', name: '1250 Day Streak', requirement: 'Hacking for 1250 days in a row', rarity: 'Epic: 0.1%' },
            { id: '1500-day-streak', emoji: '🏔️', name: '1500 Day Streak', requirement: 'Hacking for 1500 days in a row', rarity: 'Epic: 0%' },

            // League Badges
            { id: 'bronze-league', emoji: '🥉', name: 'Bronze League', requirement: 'Bronze League 1st place', rarity: 'Rare: 3.1%' },
            { id: 'silver-league', emoji: '🥈', name: 'Silver League', requirement: 'Silver League 1st place', rarity: 'Rare: 2.4%' },
            { id: 'gold-league', emoji: '🥇', name: 'Gold League', requirement: 'Gold League 1st place', rarity: 'Rare: 1.8%' },

            // Achievement Badges
            { id: 'first-four', emoji: '💎', name: 'First Four', requirement: 'Completing four rooms in your first week of joining!', rarity: 'Common: 27.8%' },
            { id: 'monthly-hacker', emoji: '🏆', name: 'Monthly Hacker', requirement: 'Being the top hacker of the month', rarity: 'Epic: 0%' },
            { id: '3-million-legend', emoji: '👥', name: '3 Million Legend', requirement: 'Was a legend and solved any room in the 3 Million Users Special Module!', rarity: 'Rare: 1.1%' },
            { id: 'king', emoji: '👑', name: 'King', requirement: 'King of the Hill winner', rarity: 'Epic: 0.3%' },

            // Time-based Badges
            { id: 'early-bird', emoji: '🌅', name: 'Early Bird', requirement: 'Study before 8 AM', rarity: 'Common: 15.6%' },
            { id: 'night-owl', emoji: '🦉', name: 'Night Owl', requirement: 'Study after 10 PM', rarity: 'Common: 22.4%' },

            // Mastery Badges
            { id: 'reading-master', emoji: '📖', name: 'Reading Master', requirement: 'Complete all Reading challenges', rarity: 'Rare: 5.2%' },
            { id: 'writing-master', emoji: '✍️', name: 'Writing Master', requirement: 'Complete all Writing challenges', rarity: 'Rare: 4.8%' },
            { id: 'listening-master', emoji: '🎧', name: 'Listening Master', requirement: 'Complete all Listening challenges', rarity: 'Rare: 6.1%' },
            { id: 'speaking-master', emoji: '🎤', name: 'Speaking Master', requirement: 'Complete all Speaking challenges', rarity: 'Rare: 3.9%' }
        ];

        return allBadges.map(badge => {
            const unlocked = this.app.state.user.badges.includes(badge.id);
            return `
                <div class="badge-item ${unlocked ? '' : 'locked'}">
                    <div class="badge-icon">${badge.emoji}</div>
                    <div class="badge-name">${badge.name}</div>
                    <div style="font-size: 0.75rem; color: var(--gray-600); margin-top: 0.25rem;">${badge.requirement}</div>
                    <div style="font-size: 0.7rem; color: var(--leap-blue); margin-top: 0.25rem; font-weight: 600;">${badge.rarity}</div>
                </div>
            `;
        }).join('');
    }

    renderGroup(container) {
        const group = this.app.state.studyGroup;

        container.innerHTML = `
            <div style="max-width: 900px; margin: 0 auto;">
                <h1 style="margin-bottom: 2rem;">Your Study Buddy Group 👥</h1>

                <!-- Weekly Challenge -->
                <div class="card" style="margin-bottom: 2rem;">
                    <div class="card-header">
                        <h3 class="card-title">Weekly Group Challenge</h3>
                    </div>
                    <div class="card-body">
                        <p style="font-size: 1.125rem; margin-bottom: 1rem;">${group.weeklyChallenge.description}</p>
                        <div class="progress-bar-container" style="height: 20px;">
                            <div class="progress-bar" style="width: ${(group.weeklyChallenge.current / group.weeklyChallenge.goal) * 100}%"></div>
                        </div>
                        <div style="display: flex; justify-content: space-between; margin-top: 0.5rem; font-weight: 600;">
                            <span>${group.weeklyChallenge.current} / ${group.weeklyChallenge.goal} challenges</span>
                            <span>${Math.round((group.weeklyChallenge.current / group.weeklyChallenge.goal) * 100)}%</span>
                        </div>
                    </div>
                </div>

                <!-- Group Members -->
                <div class="card">
                    <div class="card-header">
                        <h3 class="card-title">Group Members</h3>
                    </div>
                    <div class="card-body">
                        <div class="group-members">
                            ${group.members.map(member => `
                                <div class="member-card ${member.active ? 'active' : ''}">
                                    <div class="member-avatar">${member.avatar}</div>
                                    <div class="member-name">${member.name}</div>
                                    <div class="member-streak">
                                        ${member.active ? '🔥' : '⏳'} ${member.streak} day streak
                                    </div>
                                    <div style="margin-top: 0.5rem; font-size: 0.875rem; color: ${member.active ? 'var(--success)' : 'var(--gray-400)'};">
                                        ${member.active ? '✓ Active today' : 'Inactive'}
                                    </div>
                                    <button 
                                        class="btn btn-primary" 
                                        style="width: 100%; margin-top: 0.75rem; font-size: 0.75rem; padding: 0.5rem; background: var(--leap-orange);"
                                        onclick="app.showFriendQuestModal('${member.name}')">
                                        Battle
                                    </button>
                                    ${!member.active ? `
                                        <button 
                                            class="btn btn-outline btn-small" 
                                            style="width: 100%; margin-top: 0.5rem; font-size: 0.75rem; padding: 0.5rem;"
                                            onclick="app.sendNudge('${member.name}')">
                                            Nudge
                                        </button>
                                    ` : ''}
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    renderRanking(container) {
        // Default to leaderboard view
        const currentTab = this.app.currentRankingTab || 'leaderboard';

        container.innerHTML = `
            <div style="max-width: 900px; margin: 0 auto;">
                <h1 style="margin-bottom: 2rem;">Global Ranking 🏆</h1>

                <!-- Toggle Buttons -->
                <div style="display: flex; gap: 1rem; margin-bottom: 2rem;">
                    <button 
                        class="btn ${currentTab === 'leaderboard' ? 'btn-primary' : 'btn-outline'}" 
                        style="flex: 1; padding: 1rem; font-size: 1rem;"
                        onclick="app.switchRankingTab('leaderboard')">
                        📊 Leaderboard
                    </button>
                    <button 
                        class="btn ${currentTab === 'leagues' ? 'btn-primary' : 'btn-outline'}" 
                        style="flex: 1; padding: 1rem; font-size: 1rem;"
                        onclick="app.switchRankingTab('leagues')">
                        🏆 Leagues
                    </button>
                </div>

                <!-- Content Container -->
                <div id="ranking-content">
                    ${currentTab === 'leaderboard' ? this.renderLeaderboardContent() : this.renderLeaguesContent()}
                </div>
            </div>
        `;
    }

    renderLeaderboardContent() {
        const leaderboard = this.app.state.leaderboard;

        return `
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">Top 10 Study Streakers</h3>
                </div>
                <div class="card-body">
                    <ul class="leaderboard-list">
                        ${leaderboard.map(user => `
                            <li class="leaderboard-item">
                                <div class="leaderboard-rank ${user.rank <= 3 ? 'top-3' : ''}">
                                    ${user.rank <= 3 ? ['🥇', '🥈', '🥉'][user.rank - 1] : user.rank}
                                </div>
                                <div class="leaderboard-avatar">${user.avatar}</div>
                                <div class="leaderboard-info">
                                    <div class="leaderboard-name">${user.name}</div>
                                    <div class="leaderboard-stats">🔥 ${user.streak} day streak</div>
                                </div>
                                <div class="leaderboard-score">${user.score}</div>
                            </li>
                        `).join('')}
                    </ul>
                </div>
            </div>
        `;
    }

    renderLeaguesContent() {
        const leagues = this.app.state.leagues;
        const currentTier = leagues.currentLeague.tier;
        const tierInfo = leagues.tiers[currentTier];
        const participants = leagues.currentLeague.participants;
        const userCompletedChallenges = this.app.state.user.completedChallenges.length;
        const isEligible = userCompletedChallenges >= 2;

        // Add user to the league if eligible
        let userRank = 0;
        if (isEligible) {
            const userWeeklyPoints = this.app.state.user.weeklyPoints || Math.floor(Math.random() * 300) + 200;
            const userEntry = {
                rank: 0,
                name: this.app.state.user.name + ' (You)',
                weeklyPoints: userWeeklyPoints,
                avatar: this.app.state.user.name.split(' ').map(n => n[0]).join(''),
                isUser: true
            };

            // Find user's position
            participants.push(userEntry);
            participants.sort((a, b) => b.weeklyPoints - a.weeklyPoints);
            participants.forEach((p, i) => p.rank = i + 1);

            userRank = participants.findIndex(p => p.isUser) + 1;
        }

        return `
            ${!isEligible ? `
                <div class="card" style="margin-bottom: 2rem; border: 2px solid var(--leap-orange); background: rgba(255, 107, 53, 0.05);">
                    <div class="card-body">
                        <h3 style="color: var(--leap-orange); margin-bottom: 0.5rem;">Complete 2 Challenges to Join!</h3>
                        <p style="color: var(--gray-700); margin: 0;">You need to complete at least 2 challenges to participate in leagues. Keep practicing!</p>
                    </div>
                </div>
            ` : ''}

            <!-- League Header -->
                <div class="card" style="margin-bottom: 2rem; background: linear-gradient(135deg, ${tierInfo.color}22 0%, ${tierInfo.color}11 100%); border: 2px solid ${tierInfo.color};">
                    <div class="card-body">
                        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
                            <div>
                                <h2 style="font-size: 2rem; color: ${tierInfo.color}; margin-bottom: 0.5rem;">${tierInfo.icon} ${tierInfo.name}</h2>
                                <p style="color: var(--gray-600); margin: 0;">Compete with 30 users • Week ends in ${leagues.currentLeague.weekEndsIn} days</p>
                            </div>
                            ${isEligible ? `
                                <div style="text-align: right;">
                                    <div style="font-size: 0.875rem; color: var(--gray-600); margin-bottom: 0.25rem;">Your Rank</div>
                                    <div style="font-size: 2.5rem; font-weight: 800; color: ${tierInfo.color};">#{userRank}</div>
                                </div>
                            ` : ''}
                        </div>
                    </div>
                </div>

                <!-- Promotion/Demotion Info -->
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 2rem;">
                    <div class="card" style="border: 2px solid var(--success); background: rgba(16, 185, 129, 0.05);">
                        <div class="card-body">
                            <h4 style="color: var(--success); margin-bottom: 0.5rem; display: flex; align-items: center; gap: 0.5rem;">
                                <span style="font-size: 1.5rem;">📈</span> Promotion Zone
                            </h4>
                            <p style="color: var(--gray-700); font-size: 0.875rem; margin: 0;">Top 10 users advance to the next league</p>
                        </div>
                    </div>
                    <div class="card" style="border: 2px solid var(--error); background: rgba(239, 68, 68, 0.05);">
                        <div class="card-body">
                            <h4 style="color: var(--error); margin-bottom: 0.5rem; display: flex; align-items: center; gap: 0.5rem;">
                                <span style="font-size: 1.5rem;">📉</span> Demotion Zone
                            </h4>
                            <p style="color: var(--gray-700); font-size: 0.875rem; margin: 0;">Bottom 10 users drop to the previous league</p>
                        </div>
                    </div>
                </div>

                <!-- League Standings -->
                <div class="card">
                    <div class="card-header">
                        <h3 class="card-title">League Standings</h3>
                    </div>
                    <div class="card-body" style="padding: 0;">
                        <ul class="leaderboard-list" style="margin: 0;">
                            ${participants.map((user, index) => {
            const isPromotion = user.rank <= 10;
            const isDemotion = user.rank >= 21;
            const bgColor = isPromotion ? 'rgba(16, 185, 129, 0.08)' : isDemotion ? 'rgba(239, 68, 68, 0.08)' : 'transparent';
            const borderColor = isPromotion ? 'var(--success)' : isDemotion ? 'var(--error)' : 'var(--gray-200)';

            return `
                                    <li class="leaderboard-item" style="background: ${bgColor}; border-left: 4px solid ${borderColor}; ${user.isUser ? 'font-weight: 700; background: rgba(255, 107, 53, 0.1);' : ''}">
                                        <div class="leaderboard-rank ${user.rank <= 3 ? 'top-3' : ''}" style="${user.isUser ? 'background: var(--leap-orange); color: white;' : ''}">
                                            ${user.rank <= 3 ? ['🥇', '🥈', '🥉'][user.rank - 1] : user.rank}
                                        </div>
                                        <div class="leaderboard-avatar" style="${user.isUser ? 'background: var(--leap-orange); color: white;' : ''}">${user.avatar}</div>
                                        <div class="leaderboard-info">
                                            <div class="leaderboard-name">${user.name}</div>
                                            <div class="leaderboard-stats" style="font-size: 0.75rem;">
                                                ${isPromotion ? '📈 Promotion zone' : isDemotion ? '📉 Demotion zone' : 'Safe zone'}
                                            </div>
                                        </div>
                                        <div class="leaderboard-score" style="color: ${tierInfo.color};">${user.weeklyPoints}</div>
                                    </li>
                                `;
        }).join('')}
                        </ul>
                    </div>
                </div>

                <!-- League Tiers Navigation -->
                <div class="card" style="margin-top: 2rem;">
                    <div class="card-header">
                        <h3 class="card-title">League Tiers</h3>
                    </div>
                    <div class="card-body">
                        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 1rem;">
                            ${Object.entries(leagues.tiers).map(([tier, info]) => `
                                <div style="padding: 1rem; border-radius: var(--radius-lg); border: 2px solid ${tier === currentTier ? info.color : 'var(--gray-200)'}; background: ${tier === currentTier ? info.color + '11' : 'var(--gray-50)'}; text-align: center;">
                                    <div style="font-size: 2rem; margin-bottom: 0.5rem;">${info.icon}</div>
                                    <div style="font-weight: 700; color: ${tier === currentTier ? info.color : 'var(--gray-700)'}; font-size: 0.875rem;">${info.name}</div>
                                    ${tier === currentTier ? '<div style="font-size: 0.75rem; color: ' + info.color + '; margin-top: 0.25rem;">Current</div>' : ''}
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
        `;
    }


    renderRoadmap(container) {
        container.innerHTML = `
            <div style="max-width: 800px; margin: 0 auto; padding: 2rem 1rem;">
                <!-- Header -->
                <div style="text-align: center; margin-bottom: 4rem;">
                    <h1 style="font-size: 2.5rem; margin-bottom: 1rem; color: var(--leap-blue);">IELTS Learning Roadmap</h1>
                    <p style="font-size: 1.125rem; color: var(--gray-600); max-width: 700px; margin: 0 auto;">
                        From fundamental principles to advanced techniques, this roadmap provides clear steps and essential resources to help you build a robust skill set.
                    </p>
                </div>

                <div style="background: var(--leap-blue); padding: 3rem 2rem; border-radius: var(--radius-2xl); position: relative;">
                    <!-- Foundation Module -->
                    <div style="max-width: 500px; margin: 0 auto 2rem; padding: 1.5rem; background: rgba(255,255,255,0.1); border-radius: var(--radius-xl); border: 2px solid rgba(255,255,255,0.2);">
                        <h3 style="font-size: 1.125rem; margin-bottom: 0.5rem; color: var(--white);">IELTS Foundation</h3>
                        <p style="font-size: 0.875rem; color: rgba(255,255,255,0.7); margin-bottom: 1rem;">
                            Acquire the basic IELTS skills required to get started.
                        </p>
                        
                        <!-- Foundation Items -->
                        <div onclick="app.showLessonModal('getting-started')" style="padding: 0.875rem; background: rgba(16, 185, 129, 0.15); border-radius: var(--radius-lg); border: 2px solid var(--success); margin-bottom: 0.75rem; cursor: pointer; transition: all 0.2s;">
                            <div style="font-weight: 700; color: var(--white); font-size: 0.9rem;">Getting Started</div>
                            <div style="font-size: 0.75rem; color: var(--success);">✓ Easy • Path</div>
                        </div>
                        
                        <div onclick="app.showLessonModal('reading-fundamentals')" style="padding: 0.875rem; background: rgba(255, 107, 53, 0.15); border-radius: var(--radius-lg); border: 2px solid var(--leap-orange); display: flex; align-items: center; justify-content: space-between; cursor: pointer; transition: all 0.2s;">
                            <div>
                                <div style="font-weight: 700; color: var(--white); font-size: 0.9rem; display: flex; align-items: center; gap: 0.5rem;">
                                    Reading Fundamentals 📘
                                </div>
                                <div style="font-size: 0.75rem; color: var(--leap-orange);">📊 Intermediate • Path</div>
                            </div>
                            <span style="background: var(--leap-orange); color: var(--white); padding: 0.25rem 0.625rem; border-radius: var(--radius-full); font-size: 0.75rem; font-weight: 700;">16%</span>
                        </div>
                    </div>

                    <!-- Connector Line -->
                    <div style="width: 2px; height: 60px; background: rgba(255,255,255,0.3); margin: 0 auto;"></div>

                    <!-- Core Skills Module -->
                    <div style="max-width: 500px; margin: 0 auto 2rem; padding: 1.5rem; background: rgba(255,255,255,0.1); border-radius: var(--radius-xl); border: 2px solid rgba(255,255,255,0.2);">
                        <h3 style="font-size: 1.125rem; margin-bottom: 0.5rem; color: var(--white);">IELTS Core Skills</h3>
                        <p style="font-size: 0.875rem; color: rgba(255,255,255,0.7); margin-bottom: 1rem;">
                            Develop your core reading and listening skills needed to excel in any context in the industry.
                        </p>
                        
                        <!-- Branching Paths -->
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem;">
                            <div style="padding: 0.875rem; background: rgba(255,255,255,0.05); border-radius: var(--radius-lg); border: 2px solid rgba(255,255,255,0.2); opacity: 0.6;">
                                <div style="font-weight: 700; color: rgba(255,255,255,0.9); font-size: 0.9rem;">Reading Advanced 🔒</div>
                                <div style="font-size: 0.75rem; color: rgba(255,255,255,0.6);">📊 Intermediate • Path</div>
                            </div>
                            <div style="padding: 0.875rem; background: rgba(255,255,255,0.05); border-radius: var(--radius-lg); border: 2px solid rgba(255,255,255,0.2); opacity: 0.6;">
                                <div style="font-weight: 700; color: rgba(255,255,255,0.9); font-size: 0.9rem;">Listening Skills 🔒</div>
                                <div style="font-size: 0.75rem; color: rgba(255,255,255,0.6);">📊 Intermediate • Path</div>
                            </div>
                        </div>
                    </div>

                    <!-- Connector Line -->
                    <div style="width: 2px; height: 60px; background: rgba(255,255,255,0.3); margin: 0 auto;"></div>

                    <!-- Writing & Speaking Module -->
                    <div style="max-width: 500px; margin: 0 auto 2rem; padding: 1.5rem; background: rgba(255,255,255,0.1); border-radius: var(--radius-xl); border: 2px solid rgba(255,255,255,0.2);">
                        <h3 style="font-size: 1.125rem; margin-bottom: 0.5rem; color: var(--white);">IELTS Writing & Speaking</h3>
                        <p style="font-size: 0.875rem; color: rgba(255,255,255,0.7); margin-bottom: 1rem;">
                            Master the writing and speaking skills required to score high marks in IELTS.
                        </p>
                        
                        <div style="padding: 0.875rem; background: rgba(255,255,255,0.05); border-radius: var(--radius-lg); border: 2px solid rgba(255,255,255,0.2); opacity: 0.6; margin-bottom: 0.75rem;">
                            <div style="font-weight: 700; color: rgba(255,255,255,0.9); font-size: 0.9rem;">Writing Task 1 & 2 🔒</div>
                            <div style="font-size: 0.75rem; color: rgba(255,255,255,0.6);">📊 Advanced • Path</div>
                        </div>
                        
                        <div style="padding: 0.875rem; background: rgba(255,255,255,0.05); border-radius: var(--radius-lg); border: 2px solid rgba(255,255,255,0.2); opacity: 0.6;">
                            <div style="font-weight: 700; color: rgba(255,255,255,0.9); font-size: 0.9rem;">Speaking Fluency 🔒</div>
                            <div style="font-size: 0.75rem; color: rgba(255,255,255,0.6);">📊 Advanced • Path</div>
                        </div>
                    </div>

                    <!-- Connector Line with branches -->
                    <div style="position: relative; height: 100px; margin: 0 auto;">
                        <!-- Central vertical line -->
                        <div style="position: absolute; left: 50%; top: 0; width: 2px; height: 50px; background: rgba(255,255,255,0.3); transform: translateX(-50%);"></div>
                        <!-- Horizontal line -->
                        <div style="position: absolute; left: 20%; top: 50px; width: 60%; height: 2px; background: rgba(255,255,255,0.3);"></div>
                        <!-- Branch lines -->
                        <div style="position: absolute; left: 20%; top: 50px; width: 2px; height: 50px; background: rgba(255,255,255,0.3);"></div>
                        <div style="position: absolute; left: 50%; top: 50px; width: 2px; height: 50px; background: rgba(255,255,255,0.3); transform: translateX(-50%);"></div>
                        <div style="position: absolute; right: 20%; top: 50px; width: 2px; height: 50px; background: rgba(255,255,255,0.3);"></div>
                    </div>

                    <!-- Expert Level - 3 Paths -->
                    <div style="max-width: 650px; margin: 0 auto; padding: 1.5rem; background: linear-gradient(135deg, var(--leap-orange) 0%, var(--leap-orange-dark) 100%); border-radius: var(--radius-xl); border: 2px solid var(--leap-orange-light);">
                        <h3 style="font-size: 1.125rem; margin-bottom: 0.5rem; color: var(--white); text-align: center;">🎯 IELTS Mastery</h3>
                        <p style="font-size: 0.875rem; margin-bottom: 1.5rem; color: rgba(255,255,255,0.95); text-align: center;">
                            Navigate your journey to becoming a world-class IELTS test-taker.
                        </p>
                        
                        <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 0.75rem;">
                            <div style="padding: 1.25rem 0.75rem; background: rgba(0, 0, 0, 0.2); border-radius: var(--radius-lg); border: 2px solid rgba(255,255,255,0.3); text-align: center;">
                                <div style="font-size: 2rem; margin-bottom: 0.5rem;">🥉</div>
                                <div style="font-size: 0.875rem; font-weight: 700; color: var(--white); margin-bottom: 0.25rem;">Band 7.0</div>
                                <div style="font-size: 0.75rem; color: rgba(255,255,255,0.8);">Path</div>
                            </div>
                            <div style="padding: 1.25rem 0.75rem; background: rgba(0, 0, 0, 0.2); border-radius: var(--radius-lg); border: 2px solid rgba(255,255,255,0.3); text-align: center;">
                                <div style="font-size: 2rem; margin-bottom: 0.5rem;">🥈</div>
                                <div style="font-size: 0.875rem; font-weight: 700; color: var(--white); margin-bottom: 0.25rem;">Band 8.0</div>
                                <div style="font-size: 0.75rem; color: rgba(255,255,255,0.8);">Path</div>
                            </div>
                            <div style="padding: 1.25rem 0.75rem; background: rgba(0, 0, 0, 0.2); border-radius: var(--radius-lg); border: 2px solid rgba(255,255,255,0.3); text-align: center;">
                                <div style="font-size: 2rem; margin-bottom: 0.5rem;">🥇</div>
                                <div style="font-size: 0.875rem; font-weight: 700; color: var(--white); margin-bottom: 0.25rem;">Band 9.0</div>
                                <div style="font-size: 0.75rem; color: rgba(255,255,255,0.8);">Path</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
}

// ========================================
// Main Application Class
// ========================================
class Application {
    constructor() {
        this.state = new AppState();
        this.viewManager = new ViewManager(this);
        this.currentChallenge = null;
        this.init();
    }

    init() {
        // Hide loading screen after short delay
        setTimeout(() => {
            const loadingScreen = document.getElementById('loading-screen');
            loadingScreen.classList.add('hidden');

            // Show appropriate view
            if (this.state.user.onboardingComplete) {
                this.navigate('dashboard');
            } else {
                this.navigate('onboarding');
            }
        }, 1500);
    }

    navigate(view) {
        window.scrollTo(0, 0);
        this.viewManager.render(view);
    }

    getTodayChallenge() {
        // Simple rotation based on day of week
        const dayIndex = new Date().getDay();
        return this.state.challenges[dayIndex % this.state.challenges.length];
    }

    getDaysUntilExam() {
        if (!this.state.user.examDate) return null;
        const exam = new Date(this.state.user.examDate);
        const today = new Date();
        const diff = Math.ceil((exam - today) / (1000 * 60 * 60 * 24));
        return diff > 0 ? diff : null;
    }

    completeOnboarding(event) {
        event.preventDefault();
        const formData = new FormData(event.target);

        this.state.user.name = formData.get('name');
        this.state.user.targetScore = parseFloat(formData.get('targetScore'));
        this.state.user.examDate = formData.get('examDate');
        this.state.user.studyTime = formData.get('studyTime');
        this.state.user.onboardingComplete = true;
        this.state.user.streak = 0;

        this.state.saveUser();

        this.showToast('success', 'Welcome!', `Let's start your journey, ${this.state.user.name}!`);

        setTimeout(() => {
            this.navigate('dashboard');
        }, 1000);
    }

    signOut() {
        // Show confirmation dialog
        const confirmed = confirm('Are you sure you want to sign out? All your progress will be reset and lost.');

        if (confirmed) {
            // Reset all user data to initial state
            this.state.user = {
                name: '',
                targetScore: 7.0,
                examDate: null,
                studyTime: 'evening',
                streak: 0,
                lastActive: null,
                completedChallenges: [],
                activityDates: [],
                badges: [],
                hasUsedFreeze: false,
                projectedScore: 5.5,
                totalPracticeTime: 0,
                skillProgress: {},
                onboardingComplete: false,
                leagueTier: 'bronze',
                weeklyPoints: 0,
                leagueEligible: false
            };

            // Clear localStorage
            localStorage.removeItem('leapUserData');

            // Navigate to onboarding
            this.navigate('onboarding');

            // Show toast message
            this.showToast('success', 'Signed Out', 'Your progress has been reset. Create a new account to start fresh!');
        }
    }

    startChallenge(challengeId) {
        this.currentChallenge = this.state.challenges.find(c => c.id === challengeId);
        this.navigate('challenge');
    }

    completeChallenge() {
        if (!this.currentChallenge) return;

        // Update user progress
        this.state.user.completedChallenges.push(this.currentChallenge.id);
        this.state.user.totalPracticeTime += this.currentChallenge.duration;

        // Update weekly points for leagues
        this.state.user.weeklyPoints = (this.state.user.weeklyPoints || 0) + 50;

        // Check league eligibility
        if (this.state.user.completedChallenges.length >= 2) {
            this.state.user.leagueEligible = true;
        }

        // Update skill progress
        const skillId = this.currentChallenge.skill;
        Object.values(this.state.skills).forEach(category => {
            category.forEach(skill => {
                if (skill.id === skillId) {
                    skill.progress = Math.min(100, skill.progress + 20);
                }
            });
        });

        // Update projected score
        if (this.state.user.completedChallenges.length % 5 === 0) {
            this.state.user.projectedScore = Math.min(9.0, this.state.user.projectedScore + 0.2);
        }

        // Update streak
        this.state.updateStreak();

        // Check if challenges completed is a multiple of 7 for streak freeze
        if (this.state.user.completedChallenges.length % 7 === 0) {
            this.showStreakFreezePopup();
        }

        // Save user data
        this.state.saveUser();

        this.showToast('success', 'Challenge Complete!', `Great job! Streak updated to ${this.state.user.streak} days 🔥`);

        setTimeout(() => {
            this.currentChallenge = null;
            this.navigate('dashboard');
        }, 2000);
    }

    toggleNotifications() {
        const dropdown = document.getElementById('notification-dropdown');
        if (dropdown) {
            dropdown.style.display = dropdown.style.display === 'none' ? 'block' : 'none';
        }

        // Close dropdown when clicking outside
        if (dropdown.style.display === 'block') {
            setTimeout(() => {
                document.addEventListener('click', (e) => {
                    if (!e.target.closest('#notification-dropdown') && !e.target.closest('[onclick*="toggleNotifications"]')) {
                        dropdown.style.display = 'none';
                    }
                }, { once: true });
            }, 0);
        }
    }

    getNotifications() {
        // Sample notifications based on user activity
        const notifications = [];

        // Study time notification
        if (this.state.user.studyTime && this.state.user.completedChallenges.length >= 5) {
            const studyTimeText = this.state.user.studyTime === 'morning' ? '8 AM' :
                this.state.user.studyTime === 'lunch' ? '12 PM' :
                    this.state.user.studyTime === 'evening' ? '8 PM' : '10 PM';
            notifications.push({
                icon: '⏰',
                message: `You've studied at ${studyTimeText} for ${Math.min(this.state.user.completedChallenges.length, 7)} days - ready for today's challenge?`,
                time: '2 hours ago',
                unread: true
            });
        }

        // Streak notification
        if (this.state.user.streak >= 3) {
            notifications.push({
                icon: '🔥',
                message: `Your ${this.state.user.streak}-day streak is waiting!`,
                time: '5 hours ago',
                unread: true
            });
        }

        // Module completion notification
        if (this.state.user.completedChallenges.length >= 5) {
            notifications.push({
                icon: '🎉',
                message: 'You completed the module <strong>IELTS Fundamentals</strong>',
                time: '1 day ago',
                unread: false
            });
        }

        // Badge earned notification
        if (this.state.user.badges.length > 0) {
            const lastBadge = this.state.user.badges[this.state.user.badges.length - 1];
            notifications.push({
                icon: '🏆',
                message: `You earned the badge <strong>${lastBadge.name}</strong>`,
                time: '2 days ago',
                unread: false
            });
        }

        // Welcome notification if new user
        if (this.state.user.completedChallenges.length === 0) {
            notifications.push({
                icon: '👋',
                message: 'Welcome to LEAP Study Streak! Start your first challenge to build your streak.',
                time: 'Just now',
                unread: true
            });
        }

        return notifications;
    }

    getNotificationCount() {
        const notifications = this.getNotifications();
        return notifications.filter(n => n.unread).length;
    }

    markAllAsRead() {
        // Refresh the notification list with all items marked as read
        const notificationList = document.getElementById('notification-list');
        if (notificationList) {
            // Force re-render by updating view
            this.viewManager.updateNavigation();
        }
        this.showToast('success', 'Notifications', 'All notifications marked as read');
    }

    sendNudge(memberName) {
        // Send a nudge reminder to the group member
        this.showToast('success', 'Nudge Sent! 👋', `Reminder sent to ${memberName} about their streak!`);

        // Show confirmation message
        const confirmed = confirm(`Send a reminder to ${memberName}?\n\nThey'll receive a notification: "Your friends are missing you! Don't lose your streak - complete a challenge today!"`);

        if (confirmed) {
            // In a real app, this would send an actual notification to the user
            // For now, we'll just show a success message
            this.showToast('success', 'Nudge Sent! 👋', `${memberName} will be notified to keep their streak alive!`);
        }
    }

    showFriendQuestModal(memberName) {
        // Show confirmation toast
        this.showToast('success', 'Battle Request Sent! ⚔️', `Request for friendly battle has been sent to ${memberName}!`);

        // Get previous battle scores from history
        if (!this.state.user.battleHistory) this.state.user.battleHistory = {};
        const previousBattle = this.state.user.battleHistory[memberName] || { userScore: 0, opponentScore: 0 };

        // Show Friends Quest modal popup
        const modal = document.createElement('div');
        modal.id = 'friend-quest-modal';
        modal.className = 'modal-overlay';
        modal.innerHTML = `
            <div class="modal" style="max-width: 600px; background: linear-gradient(135deg, var(--leap-blue) 0%, var(--leap-blue-light) 100%); color: white;">
                <div style="padding: 2rem;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
                        <h2 style="margin: 0; color: white;">Friends Quest 🎯</h2>
                        <span style="background: rgba(255, 107, 53, 0.9); padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.875rem; font-weight: 600;">NEXT IN 6 DAYS</span>
                    </div>

                    <!-- Current Quest -->
                    <div style="background: rgba(255, 255, 255, 0.1); border-radius: 12px; padding: 1.5rem; margin-bottom: 1rem;">
                        <div style="font-size: 1.25rem; font-weight: 600; margin-bottom: 1rem;">Earn 1500 XP 🏆</div>
                        
                        <!-- Progress Bar -->
                        <div style="background: rgba(255, 255, 255, 0.2); border-radius: 20px; height: 30px; margin-bottom: 0.5rem; overflow: hidden;">
                            <div style="background: linear-gradient(90deg, #9333ea, #a855f7); height: 100%; width: 0%; display: flex; align-items: center; justify-content: center; font-size: 0.875rem; font-weight: 700;">
                                📦
                            </div>
                        </div>

                        <!-- Participants -->
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1rem;">
                            <div style="text-align: center;">
                                <div style="width: 60px; height: 60px; border-radius: 50%; background: var(--leap-orange); margin: 0 auto 0.5rem; display: flex; align-items: center; justify-content: center; font-size: 1.5rem;">
                                    👤
                                </div>
                                <div style="font-weight: 600; margin-bottom: 0.25rem;">You</div>
                                <div style="color: #ffd700; font-weight: 700;">${previousBattle.userScore} XP</div>
                            </div>
                            <div style="text-align: center;">
                                <div style="width: 60px; height: 60px; border-radius: 50%; background: var(--success); margin: 0 auto 0.5rem; display: flex; align-items: center; justify-content: center; font-size: 1.5rem;">
                                    👤
                                </div>
                                <div style="font-weight: 600; margin-bottom: 0.25rem;">${memberName}</div>
                                <div style="color: #ffd700; font-weight: 700;">${previousBattle.opponentScore} XP</div>
                            </div>
                        </div>

                        <!-- Action Buttons -->
                        <div style="display: grid; gap: 0.75rem;">
                            <button 
                                class="btn" 
                                style="width: 100%; background: var(--leap-orange); color: white; border: none; font-weight: 700; padding: 1rem;"
                                onclick="app.closeFriendQuestModal(); app.startFriendQuest('${memberName}');">
                                ⚔️ Start Battle
                            </button>
                            <button 
                                class="btn btn-outline" 
                                style="width: 100%; background: rgba(255, 255, 255, 0.1); border: 2px solid rgba(255, 255, 255, 0.3); color: white; font-weight: 600;"
                                onclick="app.closeFriendQuestModal()">
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        // Close modal when clicking outside
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.closeFriendQuestModal();
            }
        });
    }

    closeFriendQuestModal() {
        const modal = document.getElementById('friend-quest-modal');
        if (modal) {
            modal.remove();
        }
    }

    startFriendQuest(opponentName) {
        // Start a friend quest battle
        const confirmed = confirm(`Challenge ${opponentName} to a Friends Quest?\n\n⚔️ Quiz Battle: 5 Questions\n⏱️ Time Limit: 2 minutes\n🏆 Winner gets 1500 XP\n🥈 Runner-up gets 500 XP\n\nAre you ready?`);

        if (confirmed) {
            // Initialize quest data
            this.currentQuest = {
                opponent: opponentName,
                questions: this.generateQuestQuestions(),
                currentQuestion: 0,
                userScore: 0,
                startTime: Date.now(),
                timeLimit: 120000 // 2 minutes
            };

            this.renderQuestBattle();
        }
    }

    generateQuestQuestions() {
        const questions = [
            {
                question: "What does IELTS stand for?",
                options: [
                    "International English Language Testing System",
                    "International English Learning Test System",
                    "International Education Language Test Service",
                    "International Exam for Language Testing"
                ],
                correct: 0
            },
            {
                question: "How many sections are in the IELTS Reading test?",
                options: ["2", "3", "4", "5"],
                correct: 1
            },
            {
                question: "What is the maximum band score in IELTS?",
                options: ["7.0", "8.0", "9.0", "10.0"],
                correct: 2
            },
            {
                question: "Which skill is NOT tested in IELTS?",
                options: ["Reading", "Writing", "Speaking", "Typing"],
                correct: 3
            },
            {
                question: "How long does the IELTS Listening test take?",
                options: ["20 minutes", "30 minutes", "40 minutes", "60 minutes"],
                correct: 2
            }
        ];

        return questions;
    }

    renderQuestBattle() {
        const quest = this.currentQuest;
        const question = quest.questions[quest.currentQuestion];
        const timeElapsed = Date.now() - quest.startTime;
        const timeRemaining = Math.max(0, quest.timeLimit - timeElapsed);

        const container = document.querySelector('.main-content');
        container.innerHTML = `
            <div style="max-width: 700px; margin: 0 auto;">
                <div class="card" style="background: linear-gradient(135deg, var(--leap-blue) 0%, var(--leap-blue-light) 100%); color: white;">
                    <div style="padding: 2rem;">
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
                            <h2 style="margin: 0; color: white;">Friends Quest Battle ⚔️</h2>
                            <div style="background: rgba(255, 107, 53, 0.9); padding: 0.75rem 1.25rem; border-radius: 20px; font-weight: 700;">
                                ⏱️ ${Math.ceil(timeRemaining / 1000)}s
                            </div>
                        </div>

                        <div style="display: flex; justify-content: space-around; margin-bottom: 2rem; padding: 1rem; background: rgba(255, 255, 255, 0.1); border-radius: 12px;">
                            <div style="text-align: center;">
                                <div style="font-size: 2rem; margin-bottom: 0.5rem;">👤</div>
                                <div style="font-weight: 600;">You</div>
                                <div style="color: #ffd700; font-weight: 700;">${quest.userScore} pts</div>
                            </div>
                            <div style="font-size: 2rem; display: flex; align-items: center;">VS</div>
                            <div style="text-align: center;">
                                <div style="font-size: 2rem; margin-bottom: 0.5rem;">👤</div>
                                <div style="font-weight: 600;">${quest.opponent}</div>
                                <div style="color: #ffd700; font-weight: 700;">??? pts</div>
                            </div>
                        </div>

                        <div style="background: white; color: var(--leap-blue); padding: 2rem; border-radius: 12px;">
                            <div style="margin-bottom: 1rem; color: var(--gray-600); font-weight: 600;">
                                Question ${quest.currentQuestion + 1} of ${quest.questions.length}
                            </div>
                            <h3 style="margin-bottom: 1.5rem; color: var(--leap-blue);">${question.question}</h3>
                            
                            <div style="display: grid; gap: 1rem;">
                                ${question.options.map((option, index) => `
                                    <button 
                                        class="btn btn-outline" 
                                        style="text-align: left; padding: 1rem; font-size: 1rem; border: 2px solid var(--leap-blue); color: var(--leap-blue);"
                                        onclick="app.answerQuestQuestion(${index})">
                                        ${String.fromCharCode(65 + index)}. ${option}
                                    </button>
                                `).join('')}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Update timer
        if (timeRemaining > 0) {
            setTimeout(() => {
                if (this.currentQuest && this.currentQuest.currentQuestion < this.currentQuest.questions.length) {
                    this.renderQuestBattle();
                }
            }, 1000);
        } else {
            this.endQuestBattle();
        }
    }

    answerQuestQuestion(answerIndex) {
        const quest = this.currentQuest;
        const question = quest.questions[quest.currentQuestion];

        if (answerIndex === question.correct) {
            quest.userScore += 300; // 300 points per correct answer
            this.showToast('success', 'Correct! ✅', '+300 points');
        } else {
            this.showToast('error', 'Wrong Answer ❌', 'No points awarded');
        }

        quest.currentQuestion++;

        if (quest.currentQuestion < quest.questions.length) {
            this.renderQuestBattle();
        } else {
            this.endQuestBattle();
        }
    }

    endQuestBattle() {
        const quest = this.currentQuest;
        const opponentScore = Math.floor(Math.random() * 1000) + 500; // Simulated opponent score
        const userWon = quest.userScore > opponentScore;
        const xpEarned = userWon ? 1500 : 500;

        // Add XP to user (simplified)
        this.state.user.xp = (this.state.user.xp || 0) + xpEarned;

        // Save battle results to history
        if (!this.state.user.battleHistory) {
            this.state.user.battleHistory = {};
        }
        this.state.user.battleHistory[quest.opponent] = {
            userScore: quest.userScore,
            opponentScore: opponentScore
        };

        this.state.saveUser();

        const container = document.querySelector('.main-content');
        container.innerHTML = `
            <div style="max-width: 600px; margin: 0 auto;">
                <div class="card" style="background: linear-gradient(135deg, ${userWon ? 'var(--success)' : 'var(--info)'} 0%, ${userWon ? '#059669' : '#2563eb'} 100%); color: white; text-align: center;">
                    <div style="padding: 3rem;">
                        <div style="font-size: 5rem; margin-bottom: 1rem;">${userWon ? '🏆' : '🥈'}</div>
                        <h1 style="color: white; margin-bottom: 1rem;">${userWon ? 'Victory!' : 'Good Effort!'}</h1>
                        <div style="font-size: 1.5rem; margin-bottom: 2rem;">
                            ${userWon ? 'You won the Friends Quest!' : 'Better luck next time!'}
                        </div>
                        
                        <div style="background: rgba(255, 255, 255, 0.2); padding: 2rem; border-radius: 12px; margin-bottom: 2rem;">
                            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem;">
                                <div>
                                    <div style="font-weight: 600; margin-bottom: 0.5rem;">You</div>
                                    <div style="font-size: 2rem; font-weight: 700;">${quest.userScore}</div>
                                </div>
                                <div>
                                    <div style="font-weight: 600; margin-bottom: 0.5rem;">${quest.opponent}</div>
                                    <div style="font-size: 2rem; font-weight: 700;">${opponentScore}</div>
                                </div>
                            </div>
                        </div>

                        <div style="font-size: 2rem; font-weight: 700; color: #ffd700; margin-bottom: 2rem;">
                            +${xpEarned} XP Earned!
                        </div>

                        <button class="btn btn-primary btn-large" onclick="app.navigate('group')" style="background: white; color: var(--leap-blue);">
                            Back to Study Group
                        </button>
                    </div>
                </div>
            </div>
        `;

        this.currentQuest = null;
    }

    closeCelebration() {
        this.viewManager.render('dashboard');
    }

    showStreakModal() {
        const longestStreak = Math.max(this.state.user.streak, this.state.user.longestStreak || 0);
        const streakFreezes = this.state.user.streakFreezes || 8;

        const modal = document.createElement('div');
        modal.className = 'modal-overlay';
        modal.id = 'streak-modal';
        modal.innerHTML = `
            <div class="streak-modal-content" onclick="event.stopPropagation()">
                <div class="streak-modal-header">
                    <h2 style="margin: 0; font-size: 1.5rem; color: var(--leap-blue);">${this.state.user.streak} day streak</h2>
                    <button class="modal-close-btn" onclick="app.closeStreakModal()">&times;</button>
                </div>
                <div class="streak-modal-body">
                    <p style="color: var(--gray-600); margin-bottom: 1.5rem;">
                        Answer a question every day to build your IELTS study streak, earn badges and prizes.
                    </p>
                    <div style="display: flex; flex-direction: column; gap: 1rem; margin-bottom: 1.5rem;">
                        <div style="display: flex; align-items: center; gap: 0.75rem;">
                            <span style="font-size: 1.5rem;">🔥</span>
                            <span style="font-size: 1rem; color: var(--gray-700);">Your longest streak is ${longestStreak} days</span>
                        </div>
                        <div style="display: flex; align-items: center; gap: 0.75rem;">
                            <span style="font-size: 1.5rem;">❄️</span>
                            <span style="font-size: 1rem; color: var(--gray-700);">You have ${streakFreezes} streak freezes</span>
                        </div>
                    </div>
                    <button class="btn btn-outline" style="width: 100%;" onclick="app.closeStreakModal()">
                        Learn more about streaks →
                    </button>
                </div>
            </div>
        `;

        // Close on background click
        modal.onclick = () => this.closeStreakModal();

        document.body.appendChild(modal);
    }

    closeStreakModal() {
        const modal = document.getElementById('streak-modal');
        if (modal) {
            modal.remove();
        }
    }

    showStreakFreezePopup() {
        const overlay = document.createElement('div');
        overlay.className = 'modal-overlay';
        overlay.id = 'streak-freeze-modal';
        overlay.innerHTML = `
            <div class="modal-content">
                <h2 style="font-size: 2rem; color: var(--leap-orange); margin-bottom: 1rem;">🎉 Congratulations!</h2>
                <p style="font-size: 1.25rem; color: var(--gray-700); margin-bottom: 2rem;">You earned a streak freeze!</p>
                <button class="btn btn-primary btn-large" onclick="app.closeStreakFreezePopup()">Awesome!</button>
            </div>
        `;

        // Close on background click
        overlay.onclick = (e) => {
            if (e.target === overlay) {
                this.closeStreakFreezePopup();
            }
        };

        document.body.appendChild(overlay);

        // Show confetti effect
        this.state.showConfetti();
    }

    closeStreakFreezePopup() {
        const modal = document.getElementById('streak-freeze-modal');
        if (modal) {
            modal.remove();
        }
    }

    switchRankingTab(tab) {
        this.currentRankingTab = tab;
        this.navigate('ranking');
    }

    switchProgressView(view) {
        this.viewManager.progressView = view;
        this.navigate('progress');
    }

    showLessonModal(lessonId) {
        const lessons = {
            'getting-started': {
                title: 'Getting Started',
                description: 'This learning path will teach you the basic IELTS skills required to get started. To excel in IELTS, you need to first master the fundamentals.',
                intro: 'The Getting Started learning path is a beginner friendly and fun way to learn the basics. Your IELTS learning journey starts here!',
                topics: [
                    { title: 'Introduction to IELTS', icon: '📚', completed: true },
                    { title: 'Understanding Band Scores', icon: '🎯', completed: true },
                    { title: 'Test Format Overview', icon: '📋', completed: true },
                    { title: 'Study Planning Basics', icon: '📅', completed: true }
                ]
            },
            'reading-fundamentals': {
                title: 'Reading Fundamentals',
                description: 'This learning path will teach you the fundamental reading skills required for IELTS. Master essential techniques for comprehension and speed.',
                intro: 'The Reading Fundamentals path covers core strategies for tackling IELTS reading passages effectively.',
                topics: [
                    { title: 'Skimming & Scanning', icon: '👀', completed: true },
                    { title: 'Question Types Overview', icon: '❓', completed: true },
                    { title: 'Time Management', icon: '⏱️', completed: false },
                    { title: 'Vocabulary Building', icon: '📖', completed: false },
                    { title: 'Practice Passages', icon: '📝', completed: false }
                ]
            }
        };

        const lesson = lessons[lessonId];
        if (!lesson) return;

        const modal = document.createElement('div');
        modal.className = 'modal-overlay';
        modal.id = 'lesson-modal';
        modal.innerHTML = `
            <div class="lesson-modal-content" onclick="event.stopPropagation()" style="max-width: 900px; width: 90%; background: var(--white); border-radius: var(--radius-xl); box-shadow: var(--shadow-xl); display: flex; max-height: 80vh; overflow: hidden;">
                <!-- Left Sidebar -->
                <div style="width: 300px; background: var(--gray-50); padding: 2rem 1.5rem; border-right: 2px solid var(--gray-200); overflow-y: auto;">
                    <div style="font-size: 0.75rem; color: var(--gray-500); text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 0.5rem; font-weight: 600;">LEARNING PATH OVERVIEW</div>
                    <h3 style="font-size: 1.5rem; color: var(--leap-blue); margin-bottom: 1rem;">${lesson.title}</h3>
                    <p style="font-size: 0.875rem; color: var(--gray-600); line-height: 1.6; margin-bottom: 1.5rem;">
                        ${lesson.description}
                    </p>
                    <div style="background: var(--white); padding: 1rem; border-radius: var(--radius-lg); border: 2px solid var(--gray-200);">
                        <div style="font-size: 0.75rem; color: var(--gray-500); margin-bottom: 0.5rem; font-weight: 600;">KEY TOPICS</div>
                        <ul style="list-style: none; padding: 0; margin: 0;">
                            ${lesson.topics.map(topic => `
                                <li style="font-size: 0.875rem; color: var(--gray-700); padding: 0.25rem 0;">• ${topic.title}</li>
                            `).join('')}
                        </ul>
                    </div>
                </div>

                <!-- Right Content -->
                <div style="flex: 1; padding: 2rem; display: flex; flex-direction: column; overflow-y: auto;">
                    <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 2rem;">
                        <div>
                            <h2 style="font-size: 2rem; color: var(--leap-blue); margin-bottom: 0.5rem;">Introduction</h2>
                        </div>
                        <button class="modal-close-btn" onclick="app.closeLessonModal()">&times;</button>
                    </div>

                    <p style="font-size: 1rem; color: var(--gray-600); line-height: 1.8; margin-bottom: 2rem;">
                        ${lesson.intro}
                    </p>

                    <div style="margin-bottom: 1.5rem;">
                        <h3 style="font-size: 1.125rem; color: var(--leap-blue); margin-bottom: 1rem;">SECTION 1</h3>
                        <h4 style="font-size: 1.25rem; color: var(--leap-blue); margin-bottom: 1.5rem;">${lesson.title}</h4>
                    </div>

                    <!-- Topics List -->
                    <div style="flex: 1; margin-bottom: 2rem;">
                        ${lesson.topics.map(topic => `
                            <div style="display: flex; align-items: center; gap: 1rem; padding: 1rem; background: var(--gray-50); border-radius: var(--radius-lg); margin-bottom: 0.75rem; border: 2px solid ${topic.completed ? 'var(--success)' : 'var(--gray-200)'};">
                                <div style="font-size: 1.5rem;">${topic.icon}</div>
                                <div style="flex: 1;">
                                    <div style="font-weight: 600; color: var(--leap-blue); font-size: 0.9rem;">${topic.title}</div>
                                </div>
                                ${topic.completed ? '<div style="color: var(--success); font-size: 1.25rem;">✓</div>' : ''}
                            </div>
                        `).join('')}
                    </div>

                    <!-- Start Learning Button -->
                    <button class="btn btn-primary" style="width: 100%; padding: 1rem; font-size: 1.125rem;" onclick="app.closeLessonModal()">
                        Start learning
                    </button>
                </div>
            </div>
        `;

        // Close on background click
        modal.onclick = () => this.closeLessonModal();

        document.body.appendChild(modal);
    }

    closeLessonModal() {
        const modal = document.getElementById('lesson-modal');
        if (modal) {
            modal.remove();
        }
    }

    showToast(type, title, message) {
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;

        const icons = {
            success: '✓',
            error: '✗',
            warning: '⚠',
            info: 'ℹ'
        };

        toast.innerHTML = `
            <div class="toast-icon">${icons[type]}</div>
            <div class="toast-content">
                <div class="toast-title">${title}</div>
                <div class="toast-message">${message}</div>
            </div>
        `;

        container.appendChild(toast);

        setTimeout(() => {
            toast.style.animation = 'slideIn 0.3s ease-out reverse';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }
}

// ========================================
// Initialize Application
// ========================================
let app;
window.addEventListener('DOMContentLoaded', () => {
    app = new Application();
});
