// Application State
const AppState = {
    isAuthenticated: false,
    currentUser: null,
    userRole: null,
    currentPage: 'dashboard',
    currentTab: 'kundli-tab'
};

// DOM Elements
const Elements = {
    // Loading and main containers
    loadingScreen: null,
    authContainer: null,
    mainApp: null,

    // Chatbot elements
    chatbotMessages: null,
    chatbotInput: null,
    chatbotForm: null,
    sendButton: null,
    
    // Auth pages
    loginPage: null,
    signupPage: null,
    
    // Forms
    loginForm: null,
    signupForm: null,
    kundliForm: null,
    matchingForm: null,
    appointmentForm: null,
    
    // Navigation
    navLinks: null,
    tabButtons: null,
    tabContents: null,
    logoutBtn: null,
    mobileMenuBtn: null,
    
    // Auth toggles
    showSignupBtn: null,
    showLoginBtn: null,
    
    // Password toggles
    passwordToggles: null
};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeElements();
    setupEventListeners();
    checkAuthState();
    
    // Simulate loading time
    setTimeout(() => {
        hideLoadingScreen();
    }, 2000);
});

// Initialize DOM elements
function initializeElements() {
    Elements.loadingScreen = document.getElementById('loading-screen');
    Elements.authContainer = document.getElementById('auth-container');
    Elements.mainApp = document.getElementById('main-app');
    
    Elements.loginPage = document.getElementById('login-page');
    Elements.signupPage = document.getElementById('signup-page');
    
    Elements.loginForm = document.getElementById('login-form');
    Elements.signupForm = document.getElementById('signup-form');
    Elements.kundliForm = document.getElementById('kundli-form');
    Elements.matchingForm = document.getElementById('matching-form');
    Elements.appointmentForm = document.getElementById('appointment-form');
    
    Elements.navLinks = document.querySelectorAll('.nav-link');
    Elements.tabButtons = document.querySelectorAll('.tab-button');
    Elements.tabContents = document.querySelectorAll('.tab-content');
    Elements.logoutBtn = document.getElementById('logout-btn');
    Elements.mobileMenuBtn = document.getElementById('mobile-menu-btn');
    
    Elements.showSignupBtn = document.getElementById('show-signup');
    Elements.showLoginBtn = document.getElementById('show-login');
    
    Elements.passwordToggles = document.querySelectorAll('.password-toggle');

    // Chatbot elements
    Elements.chatbotMessages = document.getElementById('chatbot-messages');
    Elements.chatbotInput = document.getElementById('chatbot-input');
    Elements.chatbotForm = document.getElementById('chatbot-form');
    Elements.sendButton = document.getElementById('send-button');
}

// Setup event listeners
function setupEventListeners() {
    // Auth form submissions
    if (Elements.loginForm) {
        Elements.loginForm.addEventListener('submit', handleLogin);
    }
    
    if (Elements.signupForm) {
        Elements.signupForm.addEventListener('submit', handleSignup);
    }
    
    // Feature form submissions
    if (Elements.kundliForm) {
        Elements.kundliForm.addEventListener('submit', handleKundliSubmission);
    }
    
    if (Elements.matchingForm) {
        Elements.matchingForm.addEventListener('submit', handleMatchingSubmission);
    }
    
    if (Elements.appointmentForm) {
        Elements.appointmentForm.addEventListener('submit', handleAppointmentSubmission);
    }
    
    // Auth page toggles
    if (Elements.showSignupBtn) {
        Elements.showSignupBtn.addEventListener('click', (e) => {
            e.preventDefault();
            showSignupPage();
        });
    }
    
    if (Elements.showLoginBtn) {
        Elements.showLoginBtn.addEventListener('click', (e) => {
            e.preventDefault();
            showLoginPage();
        });
    }
    
    // Navigation
    Elements.navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const tab = link.getAttribute('data-tab');
            if (tab) {
                navigateToPage(tab);
            }
        });
    });
    
    // Tab navigation
    Elements.tabButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const tab = button.getAttribute('data-tab');
            if (tab) {
                switchTab(tab);
            }
        });
    });

    // Yogi dashboard tabs (using event delegation since they're added dynamically)
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('tab-button') && e.target.getAttribute('data-tab')) {
            const tab = e.target.getAttribute('data-tab');
            switchYogiTab(tab);
        }

        if (e.target.classList.contains('filter-btn') && e.target.getAttribute('data-filter')) {
            const filter = e.target.getAttribute('data-filter');
            filterAppointments(filter);
        }
    });
    
    // Logout
    if (Elements.logoutBtn) {
        Elements.logoutBtn.addEventListener('click', handleLogout);
    }
    
    // Password toggles
    Elements.passwordToggles.forEach(toggle => {
        toggle.addEventListener('click', (e) => {
            e.preventDefault();
            togglePasswordVisibility(toggle);
        });
    });

    // Role selection handling
    const roleRadios = document.querySelectorAll('input[name="role"]');
    roleRadios.forEach(radio => {
        radio.addEventListener('change', handleRoleSelection);
    });
    
    // Mobile menu (basic implementation)
    if (Elements.mobileMenuBtn) {
        Elements.mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    }

    // Chatbot form submission
    if (Elements.chatbotForm) {
        Elements.chatbotForm.addEventListener('submit', handleChatbotMessage);
    }

    // Chatbot input enter key
    if (Elements.chatbotInput) {
        Elements.chatbotInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleChatbotMessage(e);
            }
        });
    }
}

// Authentication functions
function checkAuthState() {
    const authState = localStorage.getItem('yogis-authenticated');
    AppState.isAuthenticated = authState === 'true';

    if (AppState.isAuthenticated) {
        const userData = localStorage.getItem('yogis-user');
        if (userData) {
            AppState.currentUser = JSON.parse(userData);
            AppState.userRole = AppState.currentUser.role || 'user';
        }
    }
}

function handleLogin(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    
    // Simple validation
    if (!email || !password) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    // Simulate authentication
    const userData = {
        email: email,
        name: email.split('@')[0],
        joinDate: new Date().toISOString()
    };
    
    // Store auth state
    localStorage.setItem('yogis-authenticated', 'true');
    localStorage.setItem('yogis-user', JSON.stringify(userData));
    
    AppState.isAuthenticated = true;
    AppState.currentUser = userData;
    
    showNotification('Welcome to your cosmic journey!', 'success');
    
    setTimeout(() => {
        showMainApp();
    }, 1000);
}

function handleSignup(e) {
    e.preventDefault();

    const name = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;
    const confirmPassword = document.getElementById('signup-confirm').value;
    const role = document.querySelector('input[name="role"]:checked').value;

    // Validation
    if (!name || !email || !password || !confirmPassword || !role) {
        showNotification('Please fill in all fields', 'error');
        return;
    }

    if (password !== confirmPassword) {
        showNotification('Passwords do not match', 'error');
        return;
    }

    if (password.length < 6) {
        showNotification('Password must be at least 6 characters', 'error');
        return;
    }

    // Additional validation for yogi role
    if (role === 'yogi') {
        const specialty = document.getElementById('yogi-specialty').value;
        const experience = document.getElementById('yogi-experience').value;
        const rate = document.getElementById('yogi-rate').value;

        if (!specialty || !experience || !rate) {
            showNotification('Please fill in all required fields for Yogi registration', 'error');
            return;
        }
    }

    // Gather user data
    const userData = {
        email: email,
        name: name,
        role: role,
        joinDate: new Date().toISOString()
    };

    // Add yogi-specific data if applicable
    if (role === 'yogi') {
        userData.yogiProfile = {
            specialty: document.getElementById('yogi-specialty').value,
            experience: document.getElementById('yogi-experience').value,
            languages: document.getElementById('yogi-languages').value || 'English',
            rate: parseInt(document.getElementById('yogi-rate').value),
            bio: document.getElementById('yogi-bio').value || '',
            credentials: document.getElementById('yogi-credentials').value || '',
            rating: 4.8 + Math.random() * 0.2, // Random initial rating
            totalClients: Math.floor(Math.random() * 50) + 10,
            totalSessions: Math.floor(Math.random() * 200) + 50
        };
    }

    // Store auth state
    localStorage.setItem('yogis-authenticated', 'true');
    localStorage.setItem('yogis-user', JSON.stringify(userData));

    AppState.isAuthenticated = true;
    AppState.currentUser = userData;
    AppState.userRole = role;

    const welcomeMessage = role === 'yogi'
        ? 'Welcome to Yogis! Your cosmic teaching journey begins now.'
        : 'Welcome to Yogis! Your cosmic journey begins now.';

    showNotification(welcomeMessage, 'success');

    setTimeout(() => {
        showMainApp();
    }, 1000);
}

function handleLogout() {
    localStorage.removeItem('yogis-authenticated');
    localStorage.removeItem('yogis-user');

    AppState.isAuthenticated = false;
    AppState.currentUser = null;
    AppState.userRole = null;

    showNotification('You have been logged out', 'info');

    setTimeout(() => {
        showAuthContainer();
    }, 1000);
}

// Navigation functions
function showLoginPage() {
    Elements.loginPage.classList.add('active');
    Elements.signupPage.classList.remove('active');
}

function showSignupPage() {
    Elements.loginPage.classList.remove('active');
    Elements.signupPage.classList.add('active');
}

function showMainApp() {
    Elements.authContainer.style.display = 'none';
    Elements.mainApp.classList.add('active');

    // Show appropriate dashboard based on user role
    if (AppState.userRole === 'yogi') {
        showYogiDashboard();
    } else {
        showUserDashboard();
    }
}

function showAuthContainer() {
    Elements.mainApp.classList.remove('active');
    Elements.authContainer.style.display = 'flex';
    showLoginPage();
}

function hideLoadingScreen() {
    Elements.loadingScreen.classList.add('hidden');
    
    setTimeout(() => {
        if (AppState.isAuthenticated) {
            showMainApp();
        } else {
            Elements.authContainer.style.display = 'flex';
        }
    }, 500);
}

function navigateToPage(page) {
    // Handle dashboard navigation based on user role
    if (page === 'dashboard') {
        if (AppState.userRole === 'yogi') {
            showYogiDashboard();
        } else {
            showUserDashboard();
        }
        return;
    }

    // Hide all page contents
    const pageContents = document.querySelectorAll('.page-content');
    pageContents.forEach(content => {
        content.classList.remove('active');
    });

    // Show selected page
    const targetPage = document.getElementById(page + '-content');
    if (targetPage) {
        targetPage.classList.add('active');
    }

    // Update navigation active state
    Elements.navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-tab') === page) {
            link.classList.add('active');
        }
    });

    AppState.currentPage = page;
}

function showDashboard() {
    navigateToPage('dashboard');
}

function switchTab(tabId) {
    // Hide all tab contents
    Elements.tabContents.forEach(content => {
        content.classList.remove('active');
    });
    
    // Show selected tab
    const targetTab = document.getElementById(tabId);
    if (targetTab) {
        targetTab.classList.add('active');
    }
    
    // Update tab button active state
    Elements.tabButtons.forEach(button => {
        button.classList.remove('active');
        if (button.getAttribute('data-tab') === tabId) {
            button.classList.add('active');
        }
    });
    
    AppState.currentTab = tabId;
}

// Form submission handlers
function handleKundliSubmission(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = {
        name: formData.get('name'),
        date: formData.get('date'),
        time: formData.get('time'),
        place: formData.get('place')
    };
    
    // Validation
    if (!data.name || !data.date || !data.time || !data.place) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    showNotification('Kundli generation request submitted! Our expert will analyze your chart.', 'success');
    
    // Store the request (in real app, would send to server)
    const requests = JSON.parse(localStorage.getItem('kundli-requests') || '[]');
    requests.push({
        ...data,
        id: Date.now(),
        timestamp: new Date().toISOString(),
        status: 'pending'
    });
    localStorage.setItem('kundli-requests', JSON.stringify(requests));
    
    // Reset form
    e.target.reset();
}

function handleMatchingSubmission(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = {
        maleName: formData.get('male-name'),
        maleDate: formData.get('male-date'),
        maleTime: formData.get('male-time'),
        malePlace: formData.get('male-place'),
        femaleName: formData.get('female-name'),
        femaleDate: formData.get('female-date'),
        femaleTime: formData.get('female-time'),
        femalePlace: formData.get('female-place')
    };
    
    // Validation
    const requiredFields = Object.values(data);
    if (requiredFields.some(field => !field)) {
        showNotification('Please fill in all fields for both partners', 'error');
        return;
    }
    
    showNotification('Compatibility analysis request submitted! Results will be provided shortly.', 'success');
    
    // Store the request
    const requests = JSON.parse(localStorage.getItem('matching-requests') || '[]');
    requests.push({
        ...data,
        id: Date.now(),
        timestamp: new Date().toISOString(),
        status: 'pending'
    });
    localStorage.setItem('matching-requests', JSON.stringify(requests));
    
    // Reset form
    e.target.reset();
}

function handleAppointmentSubmission(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        yogi: formData.get('yogi'),
        date: formData.get('date'),
        time: formData.get('time'),
        message: formData.get('message') || ''
    };
    
    // Validation
    if (!data.name || !data.email || !data.phone || !data.yogi || !data.date || !data.time) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    // Date validation (not in the past)
    const selectedDate = new Date(data.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (selectedDate < today) {
        showNotification('Please select a future date', 'error');
        return;
    }
    
    showNotification('Appointment request submitted! We will contact you shortly.', 'success');
    
    // Store the appointment
    const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
    appointments.push({
        ...data,
        id: Date.now(),
        timestamp: new Date().toISOString(),
        status: 'pending'
    });
    localStorage.setItem('appointments', JSON.stringify(appointments));
    
    // Reset form
    e.target.reset();
}

// Utility functions
function togglePasswordVisibility(toggleButton) {
    const passwordInput = toggleButton.previousElementSibling;
    const icon = toggleButton.querySelector('i');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        passwordInput.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
}

function toggleMobileMenu() {
    const navMenu = document.getElementById('nav-menu');
    if (navMenu) {
        navMenu.classList.toggle('active');
    }
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${getNotificationIcon(type)}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${getNotificationColor(type)};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        z-index: 10000;
        opacity: 0;
        transform: translateX(100%);
        transition: all 0.3s ease;
        max-width: 300px;
        word-wrap: break-word;
    `;
    
    notification.querySelector('.notification-content').style.cssText = `
        display: flex;
        align-items: center;
        gap: 0.5rem;
    `;
    
    // Add to body
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after delay
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100%)';
        
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 5000);
    
    // Click to dismiss
    notification.addEventListener('click', () => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100%)';
        
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    });
}

function getNotificationIcon(type) {
    switch (type) {
        case 'success': return 'fa-check-circle';
        case 'error': return 'fa-exclamation-circle';
        case 'warning': return 'fa-exclamation-triangle';
        case 'info':
        default: return 'fa-info-circle';
    }
}

function getNotificationColor(type) {
    switch (type) {
        case 'success': return '#10b981';
        case 'error': return '#ef4444';
        case 'warning': return '#f59e0b';
        case 'info':
        default: return '#3b82f6';
    }
}

// Cosmic effects and animations
function initCosmicEffects() {
    // Add twinkling stars effect
    const cosmicElements = document.querySelectorAll('.cosmic-star, .hero-star');
    cosmicElements.forEach((star, index) => {
        star.style.animationDelay = `${index * 0.5}s`;
    });
    
    // Add floating animation to cards
    const cards = document.querySelectorAll('.yogi-card, .contact-card');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.2}s`;
    });
}

// Initialize cosmic effects when page loads
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(initCosmicEffects, 1000);
});

// Handle window resize for responsive behavior
window.addEventListener('resize', () => {
    const mobileBreakpoint = 768;
    const isMobile = window.innerWidth < mobileBreakpoint;
    
    // Close mobile menu on resize to desktop
    if (!isMobile) {
        const navMenu = document.getElementById('nav-menu');
        if (navMenu && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
        }
    }
});

// Prevent form submission on Enter key for better UX
document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.target.tagName !== 'TEXTAREA' && e.target.type !== 'submit') {
        const form = e.target.closest('form');
        if (form) {
            e.preventDefault();
            const submitButton = form.querySelector('button[type="submit"]');
            if (submitButton) {
                submitButton.click();
            }
        }
    }
});

// Add loading states to buttons
function addButtonLoadingState(button, isLoading = true) {
    if (isLoading) {
        button.disabled = true;
        button.style.opacity = '0.7';
        button.style.cursor = 'not-allowed';
        
        const originalText = button.innerHTML;
        button.setAttribute('data-original-text', originalText);
        button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
    } else {
        button.disabled = false;
        button.style.opacity = '1';
        button.style.cursor = 'pointer';
        
        const originalText = button.getAttribute('data-original-text');
        if (originalText) {
            button.innerHTML = originalText;
            button.removeAttribute('data-original-text');
        }
    }
}

// Enhanced form submission with loading states
function enhancedFormSubmission(form, handler) {
    const submitButton = form.querySelector('button[type="submit"]');
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        if (submitButton) {
            addButtonLoadingState(submitButton, true);
        }
        
        try {
            await handler(e);
        } catch (error) {
            console.error('Form submission error:', error);
            showNotification('An error occurred. Please try again.', 'error');
        } finally {
            if (submitButton) {
                setTimeout(() => {
                    addButtonLoadingState(submitButton, false);
                }, 1000);
            }
        }
    });
}

// Initialize enhanced form handling
document.addEventListener('DOMContentLoaded', () => {
    // Apply enhanced form handling to all forms
    const forms = [
        { element: Elements.loginForm, handler: handleLogin },
        { element: Elements.signupForm, handler: handleSignup },
        { element: Elements.kundliForm, handler: handleKundliSubmission },
        { element: Elements.matchingForm, handler: handleMatchingSubmission },
        { element: Elements.appointmentForm, handler: handleAppointmentSubmission }
    ];
    
    forms.forEach(({ element, handler }) => {
        if (element) {
            enhancedFormSubmission(element, handler);
        }
    });
});

// Chatbot functionality
const ChatbotResponses = {
    'sun sign': [
        "🌟 Your Sun sign represents your core personality, ego, and life force. It's the essence of who you are and how you express yourself in the world.",
        "The Sun in your kundli shows your natural talents, leadership qualities, and the path to your personal power and recognition."
    ],
    'moon sign': [
        "🌙 Your Moon sign reveals your emotional nature, instincts, and subconscious mind. It governs how you process feelings and react to situations.",
        "The Moon's placement shows your comfort zone, emotional needs, and how you nurture yourself and others."
    ],
    'gemstone': [
        "💎 Gemstones can help balance planetary energies in your kundli. Based on your birth chart, specific stones can enhance positive influences and reduce negative ones.",
        "Popular recommendations include Ruby for Sun, Pearl for Moon, Red Coral for Mars, Emerald for Mercury, Yellow Sapphire for Jupiter, Diamond for Venus, and Blue Sapphire for Saturn."
    ],
    'career': [
        "💼 Your career prospects are influenced by the 10th house (house of profession), its lord, and the placement of Saturn and Jupiter in your kundli.",
        "The Mahadasha and Antardasha periods also play a crucial role in timing career opportunities and changes."
    ],
    'remedies': [
        "🔮 Astrological remedies can include wearing specific gemstones, chanting mantras, performing pujas, charity work, and lifestyle adjustments.",
        "Common remedies involve strengthening beneficial planets and pacifying malefic ones through spiritual practices and good deeds."
    ],
    'marriage': [
        "💕 Marriage timing and compatibility are analyzed through the 7th house, Venus placement, and Navamsha chart in your kundli.",
        "Factors like Mangal Dosha, Guna Milan, and favorable Dasha periods are considered for marriage predictions and timing."
    ],
    'default': [
        "🌟 That's an interesting question about astrology! Let me share some insights based on ancient Vedic wisdom.",
        "For personalized analysis, I'd need to know more about your specific birth details and the area of life you're most curious about."
    ]
};

function handleChatbotMessage(e) {
    e.preventDefault();

    const message = Elements.chatbotInput.value.trim();
    if (!message) return;

    // Add user message
    addChatMessage(message, 'user');

    // Clear input
    Elements.chatbotInput.value = '';

    // Show typing indicator
    showTypingIndicator();

    // Generate and show AI response after delay
    setTimeout(() => {
        hideTypingIndicator();
        const response = generateChatbotResponse(message);
        addChatMessage(response, 'ai');
    }, 1500 + Math.random() * 1000); // Random delay between 1.5-2.5 seconds
}

function sendQuickQuestion(question) {
    Elements.chatbotInput.value = question;
    handleChatbotMessage(new Event('submit'));
}

function addChatMessage(message, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;

    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.innerHTML = sender === 'ai' ? '<i class="fas fa-robot"></i>' : '<i class="fas fa-user"></i>';

    const content = document.createElement('div');
    content.className = 'message-content';
    content.innerHTML = `<p>${message}</p>`;

    messageDiv.appendChild(avatar);
    messageDiv.appendChild(content);

    Elements.chatbotMessages.appendChild(messageDiv);

    // Scroll to bottom
    Elements.chatbotMessages.scrollTop = Elements.chatbotMessages.scrollHeight;
}

function showTypingIndicator() {
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message ai-message typing-indicator';
    typingDiv.id = 'typing-indicator';

    typingDiv.innerHTML = `
        <div class="message-avatar">
            <i class="fas fa-robot"></i>
        </div>
        <div class="message-content">
            <div class="typing-indicator">
                <span>AI is thinking</span>
                <div class="typing-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        </div>
    `;

    Elements.chatbotMessages.appendChild(typingDiv);
    Elements.chatbotMessages.scrollTop = Elements.chatbotMessages.scrollHeight;
}

function hideTypingIndicator() {
    const typingIndicator = document.getElementById('typing-indicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

// Role selection handler
function handleRoleSelection(e) {
    const selectedRole = e.target.value;
    const yogiFields = document.getElementById('yogi-fields');

    if (selectedRole === 'yogi') {
        yogiFields.style.display = 'block';
        // Make yogi fields required
        const yogiInputs = yogiFields.querySelectorAll('select, input, textarea');
        yogiInputs.forEach(input => {
            if (['yogi-specialty', 'yogi-experience', 'yogi-rate'].includes(input.id)) {
                input.required = true;
            }
        });
    } else {
        yogiFields.style.display = 'none';
        // Remove required attribute from yogi fields
        const yogiInputs = yogiFields.querySelectorAll('select, input, textarea');
        yogiInputs.forEach(input => {
            input.required = false;
        });
    }
}

// Dashboard functions
function showUserDashboard() {
    // Hide all dashboard contents
    const dashboardContents = document.querySelectorAll('.dashboard-content');
    dashboardContents.forEach(content => {
        content.classList.remove('active');
    });

    // Show user dashboard
    const userDashboard = document.getElementById('user-dashboard-content');
    if (userDashboard) {
        userDashboard.classList.add('active');
    }

    // Update navigation
    updateNavForRole('user');
}

function showYogiDashboard() {
    // Hide all dashboard contents
    const dashboardContents = document.querySelectorAll('.dashboard-content');
    dashboardContents.forEach(content => {
        content.classList.remove('active');
    });

    // Show yogi dashboard
    const yogiDashboard = document.getElementById('yogi-dashboard-content');
    if (yogiDashboard) {
        yogiDashboard.classList.add('active');
    }

    // Update navigation
    updateNavForRole('yogi');

    // Initialize yogi dashboard with user data
    initializeYogiDashboard();
}

function updateNavForRole(role) {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-tab') === 'dashboard') {
            link.classList.add('active');
        }
    });

    // Update navigation text for yogis
    if (role === 'yogi') {
        const yogisLink = document.querySelector('.nav-link[data-tab="dashboard"]');
        if (yogisLink) {
            yogisLink.innerHTML = '<i class="fas fa-book"></i> Yogi Portal';
        }
    }
}

function initializeYogiDashboard() {
    if (!AppState.currentUser || !AppState.currentUser.yogiProfile) return;

    const profile = AppState.currentUser.yogiProfile;

    // Update stats
    document.getElementById('total-clients').textContent = profile.totalClients || '0';
    document.getElementById('average-rating').textContent = profile.rating?.toFixed(1) || '4.8';

    // Update upcoming sessions (random number for demo)
    document.getElementById('upcoming-sessions').textContent = Math.floor(Math.random() * 15) + 3;

    // Update monthly earnings (based on rate and estimated sessions)
    const estimatedEarnings = (profile.rate || 75) * (Math.floor(Math.random() * 40) + 20);
    document.getElementById('monthly-earnings').textContent = `$${estimatedEarnings.toLocaleString()}`;
}

function generateChatbotResponse(message) {
    const lowercaseMessage = message.toLowerCase();

    // Check for keywords and return appropriate response
    for (const [keyword, responses] of Object.entries(ChatbotResponses)) {
        if (keyword !== 'default' && lowercaseMessage.includes(keyword)) {
            const randomResponse = responses[Math.floor(Math.random() * responses.length)];
            return randomResponse;
        }
    }

    // Check for specific patterns
    if (lowercaseMessage.includes('hello') || lowercaseMessage.includes('hi') || lowercaseMessage.includes('namaste')) {
        return "🙏 Namaste! Welcome to your cosmic consultation. I'm here to help you understand the mysteries of your kundli and guide you on your spiritual journey. What would you like to know?";
    }

    if (lowercaseMessage.includes('thank') || lowercaseMessage.includes('thanks')) {
        return "🌟 You're most welcome! It's my pleasure to share cosmic wisdom with you. Feel free to ask more questions about your astrological journey anytime!";
    }

    if (lowercaseMessage.includes('bye') || lowercaseMessage.includes('goodbye')) {
        return "🌙 May the stars guide you on your path! Remember, the cosmos is always here to provide wisdom and support. Come back anytime for more astrological insights. Om Shanti! 🕉️";
    }

    if (lowercaseMessage.includes('help')) {
        return `🔮 I can help you with various aspects of astrology:

        ✨ Understanding your birth chart and planetary positions
        🏠 Explaining the significance of different houses in your kundli
        🪐 Analyzing Dasha periods and their effects on your life
        💎 Recommending gemstones and remedies
        💕 Marriage compatibility and timing
        💼 Career guidance and opportunities
        🌟 General life predictions and spiritual guidance

        What specific area would you like to explore?`;
    }

    if (lowercaseMessage.includes('horoscope') || lowercaseMessage.includes('prediction')) {
        return "🔮 Horoscope predictions are based on the current planetary transits and their effects on your birth chart. For accurate predictions, I would need your birth details (date, time, place). Would you like to know about daily, weekly, or monthly predictions?";
    }

    if (lowercaseMessage.includes('dasha') || lowercaseMessage.includes('mahadasha')) {
        return "⏰ Dasha periods are planetary cycles that influence different phases of your life. The Mahadasha (major period) and Antardasha (sub-period) determine the timing of various life events. Each planet's dasha brings its unique energy and results based on its placement in your chart.";
    }

    if (lowercaseMessage.includes('house') || lowercaseMessage.includes('bhava')) {
        return "🏠 The 12 houses in your kundli represent different life areas: 1st house (self), 2nd (wealth), 3rd (siblings), 4th (home), 5th (children), 6th (health), 7th (marriage), 8th (transformation), 9th (fortune), 10th (career), 11th (gains), 12th (spirituality). Which house interests you most?";
    }

    // Default response with some variations
    const defaultResponses = ChatbotResponses.default;
    const randomDefault = defaultResponses[Math.floor(Math.random() * defaultResponses.length)];

    const additionalResponses = [
        "🌟 That's a fascinating aspect of astrology! The cosmic energies are complex and interconnected. Could you be more specific about what you'd like to know?",
        "✨ Your question touches on the deep mysteries of Vedic astrology. Each person's chart is unique, like a cosmic fingerprint. What particular area of your life are you most curious about?",
        "🔮 The ancient sages have provided us with profound wisdom about celestial influences. I'd be happy to explore this topic further with you. Can you share more details about your concern?"
    ];

    const allResponses = [...defaultResponses, ...additionalResponses];
    return allResponses[Math.floor(Math.random() * allResponses.length)];
}

// Yogi dashboard specific functions
function switchYogiTab(tabId) {
    // Hide all yogi tab contents
    const yogiTabContents = document.querySelectorAll('#yogi-dashboard-content .tab-content');
    yogiTabContents.forEach(content => {
        content.classList.remove('active');
    });

    // Show selected tab
    const targetTab = document.getElementById(tabId);
    if (targetTab) {
        targetTab.classList.add('active');
    }

    // Update tab button active state
    const yogiTabButtons = document.querySelectorAll('#yogi-dashboard-content .tab-button');
    yogiTabButtons.forEach(button => {
        button.classList.remove('active');
        if (button.getAttribute('data-tab') === tabId) {
            button.classList.add('active');
        }
    });
}

function filterAppointments(filter) {
    const appointments = document.querySelectorAll('.appointment-item');
    const filterButtons = document.querySelectorAll('.filter-btn');

    // Update filter button states
    filterButtons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-filter') === filter) {
            btn.classList.add('active');
        }
    });

    // Show/hide appointments based on filter
    appointments.forEach(appointment => {
        if (filter === 'all' || appointment.classList.contains(filter)) {
            appointment.style.display = 'flex';
        } else {
            appointment.style.display = 'none';
        }
    });
}

// Logo click function to go to home/dashboard
function goToHome() {
    if (AppState.isAuthenticated) {
        navigateToPage('dashboard');
    } else {
        // If not authenticated, redirect to login
        showAuthContainer();
    }
}

// Image upload handler for developer photos
function handleImageUpload(event, targetId) {
    const file = event.target.files[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
        showNotification('Please select a valid image file', 'error');
        return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
        showNotification('Image size should be less than 5MB', 'error');
        return;
    }

    const reader = new FileReader();
    reader.onload = function(e) {
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            // Clear existing content
            targetElement.innerHTML = '';

            // Create and add image element
            const img = document.createElement('img');
            img.src = e.target.result;
            img.alt = 'Developer Photo';
            targetElement.appendChild(img);

            // Store image data in localStorage for persistence
            localStorage.setItem(`${targetId}-image`, e.target.result);

            showNotification('Photo uploaded successfully!', 'success');
        }
    };

    reader.onerror = function() {
        showNotification('Error reading the image file', 'error');
    };

    reader.readAsDataURL(file);
}

// Load saved images on page load
function loadSavedImages() {
    const imageIds = ['dev1-image', 'dev2-image'];

    imageIds.forEach(id => {
        const savedImage = localStorage.getItem(`${id}-image`);
        if (savedImage) {
            const targetElement = document.getElementById(id);
            if (targetElement) {
                targetElement.innerHTML = '';
                const img = document.createElement('img');
                img.src = savedImage;
                img.alt = 'Developer Photo';
                targetElement.appendChild(img);
            }
        }
    });
}

// Initialize saved images when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Small delay to ensure all elements are rendered
    setTimeout(loadSavedImages, 500);
});

// Export functions for global access if needed
window.YogisApp = {
    showDashboard,
    navigateToPage,
    switchTab,
    showNotification,
    sendQuickQuestion,
    showUserDashboard,
    showYogiDashboard,
    goToHome,
    handleImageUpload
};
