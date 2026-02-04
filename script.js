// SkillBridge - Complete Interactive JavaScript File

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initializeHeader();
    initializeAnimations();
    initializeFilters();
    initializeTestimonialsSlider();
    initializeCounters();
    initializeNewsletter();
    loadDynamicContent();
    initializeMobileMenu();
    initializeAuthButtons();
    initializeAllClickHandlers();
    initializeModals();
    initializeThemeToggle();
    initializeFormSubmissions();
    initializeSmoothScroll();
});

// Header Scroll Effect
function initializeHeader() {
    const header = document.querySelector('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// Animate on Scroll
function initializeAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe all elements with animation classes
    document.querySelectorAll('.feature-card, .step, .listing-card').forEach(element => {
        observer.observe(element);
    });
}

// Filter System for Internships
function initializeFilters() {
    const filterTabs = document.querySelectorAll('.filter-tab');
    const listingsGrid = document.querySelector('.listings-grid');

    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all tabs
            filterTabs.forEach(t => t.classList.remove('active'));
            
            // Add active class to clicked tab
            tab.classList.add('active');
            
            // Get filter category
            const filter = tab.dataset.filter;
            
            // Filter listings
            filterListings(filter);
        });
    });

    function filterListings(category) {
        const allCards = listingsGrid.querySelectorAll('.listing-card');
        
        allCards.forEach(card => {
            if (category === 'all' || card.dataset.category === category) {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 100);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    }
}

// Testimonials Slider
function initializeTestimonialsSlider() {
    const track = document.querySelector('.testimonial-track');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const dotsContainer = document.querySelector('.slider-dots');
    
    let currentSlide = 0;
    const testimonials = [
        {
            name: "Jessica Chen",
            role: "Marketing Student",
            text: "SkillBridge helped me land three micro-internships during my sophomore year. The experience I gained directly led to a summer internship at a digital marketing agency!",
            avatar: "JC",
            rating: 5
        },
        {
            name: "Michael Roberts",
            role: "Director, Community Arts Initiative",
            text: "As a small non-profit, we couldn't afford a full-time social media manager. Through SkillBridge, we've worked with three talented students who've dramatically improved our online presence.",
            avatar: "MR",
            rating: 5
        },
        {
            name: "Alex Ramirez",
            role: "Software Developer",
            text: "I completed four micro-internships during my computer science degree. The real-world projects gave me practical skills and a portfolio that helped me land a job right after graduation.",
            avatar: "AR",
            rating: 5
        },
        {
            name: "Sarah Johnson",
            role: "Graphic Design Student",
            text: "The flexibility of SkillBridge allowed me to work on real design projects while balancing my coursework. I now have a portfolio that impresses employers!",
            avatar: "SJ",
            rating: 4
        },
        {
            name: "David Park",
            role: "Small Business Owner",
            text: "Finding qualified interns was always a challenge. SkillBridge connected us with motivated students who brought fresh perspectives to our marketing campaigns.",
            avatar: "DP",
            rating: 5
        }
    ];

    // Create testimonial cards
    function createTestimonialCards() {
        testimonials.forEach((testimonial, index) => {
            const card = document.createElement('div');
            card.className = 'testimonial-card';
            card.dataset.index = index;
            
            card.innerHTML = `
                <div class="testimonial-content">
                    <div class="quote-icon">
                        <i class="fas fa-quote-left"></i>
                    </div>
                    <p class="testimonial-text">${testimonial.text}</p>
                    <div class="testimonial-author">
                        <div class="author-avatar">
                            <span>${testimonial.avatar}</span>
                        </div>
                        <div class="author-info">
                            <h4>${testimonial.name}</h4>
                            <p>${testimonial.role}</p>
                            <div class="author-rating">
                                ${'<i class="fas fa-star"></i>'.repeat(testimonial.rating)}
                            </div>
                        </div>
                    </div>
                </div>
            `;
            
            track.appendChild(card);
        });

        // Create dots
        testimonials.forEach((_, index) => {
            const dot = document.createElement('button');
            dot.className = `slider-dot ${index === 0 ? 'active' : ''}`;
            dot.dataset.index = index;
            dot.innerHTML = '<span></span>';
            dot.addEventListener('click', () => goToSlide(index));
            dotsContainer.appendChild(dot);
        });
    }

    function goToSlide(index) {
        currentSlide = index;
        updateSlider();
    }

    function updateSlider() {
        const cardWidth = 400; // Approximate card width with gap
        track.style.transform = `translateX(-${currentSlide * cardWidth}px)`;
        
        // Update dots
        document.querySelectorAll('.slider-dot').forEach((dot, index) => {
            dot.classList.toggle('active', index === currentSlide);
        });
    }

    prevBtn.addEventListener('click', () => {
        currentSlide = (currentSlide - 1 + testimonials.length) % testimonials.length;
        updateSlider();
    });

    nextBtn.addEventListener('click', () => {
        currentSlide = (currentSlide + 1) % testimonials.length;
        updateSlider();
    });

    // Auto slide every 5 seconds
    let slideInterval = setInterval(() => {
        currentSlide = (currentSlide + 1) % testimonials.length;
        updateSlider();
    }, 5000);

    // Pause auto-slide on hover
    track.addEventListener('mouseenter', () => {
        clearInterval(slideInterval);
    });

    track.addEventListener('mouseleave', () => {
        slideInterval = setInterval(() => {
            currentSlide = (currentSlide + 1) % testimonials.length;
            updateSlider();
        }, 5000);
    });

    createTestimonialCards();
}

// Animated Counters
function initializeCounters() {
    const counters = document.querySelectorAll('.stat-number');
    const speed = 200;

    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.dataset.count;
            const count = +counter.innerText;
            const increment = target / speed;

            if (count < target) {
                counter.innerText = Math.ceil(count + increment);
                setTimeout(updateCount, 1);
            } else {
                counter.innerText = target.toLocaleString();
            }
        };

        // Start counting when in viewport
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCount();
                    observer.unobserve(entry.target);
                }
            });
        });

        observer.observe(counter);
    });
}

// Newsletter Form
function initializeNewsletter() {
    const newsletterForm = document.querySelector('.newsletter-form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            
            if (validateEmail(email)) {
                // Show success message
                const submitBtn = this.querySelector('button');
                const originalHTML = submitBtn.innerHTML;
                
                submitBtn.innerHTML = '<i class="fas fa-check"></i>';
                submitBtn.style.background = 'var(--success)';
                
                // Reset after 2 seconds
                setTimeout(() => {
                    submitBtn.innerHTML = originalHTML;
                    submitBtn.style.background = '';
                    this.reset();
                    showNotification('Successfully subscribed to newsletter!', 'success');
                }, 2000);
            } else {
                showNotification('Please enter a valid email address.', 'error');
            }
        });
    }
}

// Email validation
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
        <button class="notification-close"><i class="fas fa-times"></i></button>
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.classList.add('fade-out');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 5000);
    
    // Close button
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.classList.add('fade-out');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    });
}

// Load Dynamic Content (Internships)
function loadDynamicContent() {
    const listingsGrid = document.querySelector('.listings-grid');
    
    const internships = [
        {
            id: 1,
            title: "Social Media Content Creator",
            company: "Green Earth Non-Profit",
            description: "Create engaging content for our environmental awareness campaign across Instagram and Twitter.",
            category: "marketing",
            type: "Remote",
            duration: "5-8 hours",
            pay: "$150",
            icon: "fas fa-hashtag",
            skills: ["Social Media", "Content Creation", "Marketing"],
            posted: "2 days ago",
            applicants: 12
        },
        {
            id: 2,
            title: "Website Redesign Assistant",
            company: "Local Bookstore",
            description: "Help redesign and update our WordPress website to improve user experience and mobile responsiveness.",
            category: "tech",
            type: "Hybrid",
            duration: "10-15 hours",
            pay: "$300",
            icon: "fas fa-laptop-code",
            skills: ["WordPress", "Web Design", "UI/UX"],
            posted: "1 day ago",
            applicants: 8
        },
        {
            id: 3,
            title: "Sales Data Analyst",
            company: "Bella's Boutique",
            description: "Analyze 6 months of sales data and create visualizations to identify trends and opportunities.",
            category: "business",
            type: "Remote",
            duration: "8-12 hours",
            pay: "$250",
            icon: "fas fa-chart-pie",
            skills: ["Excel", "Data Analysis", "Visualization"],
            posted: "3 days ago",
            applicants: 15
        },
        {
            id: 4,
            title: "UI/UX Design Intern",
            company: "TechStart Inc.",
            description: "Assist in designing user interfaces for our new mobile application. Figma experience required.",
            category: "design",
            type: "Remote",
            duration: "15-20 hours",
            pay: "$350",
            icon: "fas fa-palette",
            skills: ["Figma", "UI Design", "Prototyping"],
            posted: "5 days ago",
            applicants: 20
        },
        {
            id: 5,
            title: "Content Writer",
            company: "Digital Marketing Agency",
            description: "Create blog posts and social media content for various clients in the tech industry.",
            category: "marketing",
            type: "Remote",
            duration: "10-12 hours",
            pay: "$200",
            icon: "fas fa-pen-nib",
            skills: ["Writing", "SEO", "Blogging"],
            posted: "1 week ago",
            applicants: 18
        },
        {
            id: 6,
            title: "Market Research Assistant",
            company: "Startup Ventures",
            description: "Conduct market research and competitor analysis for new product development.",
            category: "business",
            type: "Hybrid",
            duration: "12-15 hours",
            pay: "$275",
            icon: "fas fa-search",
            skills: ["Research", "Analysis", "Reporting"],
            posted: "4 days ago",
            applicants: 10
        }
    ];

    internships.forEach(internship => {
        const card = document.createElement('div');
        card.className = 'listing-card';
        card.dataset.category = internship.category;
        card.dataset.id = internship.id;
        
        card.innerHTML = `
            <div class="listing-header">
                <div class="listing-icon">
                    <i class="${internship.icon}"></i>
                </div>
                <div class="listing-badges">
                    <span class="badge badge-category">${internship.category}</span>
                    <span class="badge badge-duration">${internship.duration}</span>
                    <span class="badge badge-pay">${internship.pay}</span>
                </div>
            </div>
            <div class="listing-content">
                <h3 class="listing-title">${internship.title}</h3>
                <p class="listing-company">
                    <i class="fas fa-building"></i> ${internship.company}
                </p>
                <p class="listing-description">${internship.description}</p>
                <div class="listing-skills">
                    ${internship.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                </div>
                <div class="listing-details">
                    <div class="detail">
                        <i class="fas fa-map-marker-alt"></i>
                        <span>${internship.type}</span>
                    </div>
                    <div class="detail">
                        <i class="fas fa-clock"></i>
                        <span>${internship.posted}</span>
                    </div>
                    <div class="detail">
                        <i class="fas fa-users"></i>
                        <span>${internship.applicants} applicants</span>
                    </div>
                </div>
            </div>
            <div class="listing-footer">
                <button class="btn btn-primary btn-small apply-btn" data-id="${internship.id}">
                    <i class="fas fa-paper-plane"></i> Apply Now
                </button>
                <button class="btn btn-outline btn-small save-btn" data-id="${internship.id}">
                    <i class="fas fa-bookmark"></i> Save
                </button>
                <button class="btn btn-ghost btn-small view-btn" data-id="${internship.id}">
                    <i class="fas fa-eye"></i> View Details
                </button>
            </div>
        `;
        
        listingsGrid.appendChild(card);
    });
}

// Mobile Menu
function initializeMobileMenu() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mainNav = document.querySelector('.main-nav');
    const headerActions = document.querySelector('.header-actions');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            mainNav.classList.toggle('active');
            headerActions.classList.toggle('active');
            mobileMenuBtn.innerHTML = mainNav.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });
    }
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.header-content')) {
            mainNav.classList.remove('active');
            headerActions.classList.remove('active');
            mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
        }
    });
}

// Auth Buttons
function initializeAuthButtons() {
    const loginBtn = document.querySelector('.btn-outline');
    const signupBtn = document.querySelector('.btn-primary');
    
    if (loginBtn) {
        loginBtn.addEventListener('click', () => showAuthModal('login'));
    }
    
    if (signupBtn) {
        signupBtn.addEventListener('click', () => showAuthModal('signup'));
    }
}

// All Click Handlers
function initializeAllClickHandlers() {
    // Navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const section = link.textContent.toLowerCase();
            navigateToSection(section);
        });
    });

    // Hero buttons
    document.querySelectorAll('.hero-actions .btn').forEach(btn => {
        btn.addEventListener('click', () => {
            if (btn.textContent.includes('Journey')) {
                showAuthModal('signup');
            } else {
                showDemoVideo();
            }
        });
    });

    // Feature links
    document.querySelectorAll('.feature-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            showFeatureDetails(link.closest('.feature-card').querySelector('h3').textContent);
        });
    });

    // CTA buttons
    document.querySelectorAll('.cta-actions .btn').forEach(btn => {
        btn.addEventListener('click', () => {
            if (btn.textContent.includes('Get Started')) {
                showAuthModal('signup');
            } else {
                showBusinessModal();
            }
        });
    });

    // View all internships button
    const viewAllBtn = document.querySelector('.view-all .btn');
    if (viewAllBtn) {
        viewAllBtn.addEventListener('click', () => {
            document.querySelector('.internships').scrollIntoView({ behavior: 'smooth' });
        });
    }

    // Apply, Save, and View buttons for internships
    document.addEventListener('click', (e) => {
        if (e.target.closest('.apply-btn')) {
            const id = e.target.closest('.apply-btn').dataset.id;
            applyToInternship(id);
        }
        
        if (e.target.closest('.save-btn')) {
            const id = e.target.closest('.save-btn').dataset.id;
            saveInternship(id);
        }
        
        if (e.target.closest('.view-btn')) {
            const id = e.target.closest('.view-btn').dataset.id;
            viewInternshipDetails(id);
        }
    });

    // Social links
    document.querySelectorAll('.social-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const platform = link.querySelector('i').className.split('-')[1];
            showSocialModal(platform);
        });
    });

    // Footer links
    document.querySelectorAll('.footer-links a').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const text = link.textContent;
            showInfoModal(text);
        });
    });
}

// Navigation
function navigateToSection(section) {
    const sections = {
        'home': '.hero',
        'internships': '.internships',
        'how it works': '.how-it-works',
        'success stories': '.testimonials',
        'for businesses': '.cta'
    };
    
    const targetSection = document.querySelector(sections[section]);
    if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// Modals
function initializeModals() {
    // Create modal container
    const modalContainer = document.createElement('div');
    modalContainer.className = 'modal-container';
    modalContainer.innerHTML = `
        <div class="modal-overlay"></div>
        <div class="modal-content-wrapper"></div>
    `;
    document.body.appendChild(modalContainer);
}

function showModal(content, type = 'default') {
    const modalContainer = document.querySelector('.modal-container');
    const modalContent = modalContainer.querySelector('.modal-content-wrapper');
    
    modalContent.innerHTML = content;
    modalContainer.classList.add('active', type);
    
    // Close modal when clicking overlay or close button
    modalContainer.querySelector('.modal-overlay').addEventListener('click', closeModal);
    modalContainer.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', closeModal);
    });
    
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modalContainer = document.querySelector('.modal-container');
    modalContainer.classList.remove('active');
    document.body.style.overflow = '';
}

// Auth Modal
function showAuthModal(type = 'signup') {
    const content = `
        <div class="modal-content auth-modal">
            <button class="modal-close"><i class="fas fa-times"></i></button>
            <div class="auth-header">
                <h2>${type === 'signup' ? 'Join SkillBridge' : 'Welcome Back'}</h2>
                <p>${type === 'signup' ? 'Start your journey today' : 'Sign in to continue'}</p>
            </div>
            <div class="auth-tabs">
                <button class="auth-tab ${type === 'signup' ? 'active' : ''}" data-type="signup">Sign Up</button>
                <button class="auth-tab ${type === 'login' ? 'active' : ''}" data-type="login">Log In</button>
            </div>
            <form class="auth-form" data-type="${type}">
                ${type === 'signup' ? `
                    <div class="form-group">
                        <label>Full Name</label>
                        <input type="text" placeholder="Enter your full name" required>
                    </div>
                    <div class="form-group">
                        <label>Email Address</label>
                        <input type="email" placeholder="Enter your email" required>
                    </div>
                    <div class="form-group">
                        <label>Password</label>
                        <input type="password" placeholder="Create a password" required>
                        <small>At least 8 characters with letters and numbers</small>
                    </div>
                    <div class="form-group">
                        <label>I am a</label>
                        <div class="role-selector">
                            <label class="role-option">
                                <input type="radio" name="role" value="student" checked>
                                <div class="role-card">
                                    <i class="fas fa-user-graduate"></i>
                                    <span>Student</span>
                                </div>
                            </label>
                            <label class="role-option">
                                <input type="radio" name="role" value="business">
                                <div class="role-card">
                                    <i class="fas fa-building"></i>
                                    <span>Business</span>
                                </div>
                            </label>
                        </div>
                    </div>
                    <div class="form-group">
                        <label>
                            <input type="checkbox" required>
                            I agree to the <a href="#" class="terms-link">Terms of Service</a> and <a href="#" class="privacy-link">Privacy Policy</a>
                        </label>
                    </div>
                    <button type="submit" class="btn btn-primary btn-large">
                        Create Account
                    </button>
                ` : `
                    <div class="form-group">
                        <label>Email Address</label>
                        <input type="email" placeholder="Enter your email" required>
                    </div>
                    <div class="form-group">
                        <label>Password</label>
                        <input type="password" placeholder="Enter your password" required>
                        <a href="#" class="forgot-link">Forgot password?</a>
                    </div>
                    <button type="submit" class="btn btn-primary btn-large">
                        Sign In
                    </button>
                `}
                <div class="auth-divider">
                    <span>Or continue with</span>
                </div>
                <div class="social-auth">
                    <button type="button" class="btn btn-outline social-btn">
                        <i class="fab fa-google"></i> Google
                    </button>
                    <button type="button" class="btn btn-outline social-btn">
                        <i class="fab fa-linkedin"></i> LinkedIn
                    </button>
                </div>
                <p class="auth-footer">
                    ${type === 'signup' ? 'Already have an account?' : "Don't have an account?"}
                    <button type="button" class="auth-switch">
                        ${type === 'signup' ? 'Log In' : 'Sign Up'}
                    </button>
                </p>
            </form>
        </div>
    `;
    
    showModal(content, 'auth');
    
    // Add event listeners for this modal
    const modalContent = document.querySelector('.modal-content');
    
    // Tab switching
    modalContent.querySelectorAll('.auth-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            const type = tab.dataset.type;
            showAuthModal(type);
        });
    });
    
    // Form submission
    const form = modalContent.querySelector('.auth-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(form);
        const role = formData.get('role') || 'student';
        
        if (form.dataset.type === 'signup') {
            showNotification(`Welcome to SkillBridge, ${role}! Check your email to verify your account.`, 'success');
        } else {
            showNotification('Successfully signed in! Redirecting to your dashboard...', 'success');
        }
        
        closeModal();
        
        // Update header buttons
        if (form.dataset.type === 'signup') {
            document.querySelector('.header-actions').innerHTML = `
                <button class="btn btn-primary">
                    <i class="fas fa-user"></i> Dashboard
                </button>
            `;
        }
    });
    
    // Auth switch
    modalContent.querySelector('.auth-switch').addEventListener('click', () => {
        const newType = form.dataset.type === 'signup' ? 'login' : 'signup';
        showAuthModal(newType);
    });
    
    // Social buttons
    modalContent.querySelectorAll('.social-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const platform = btn.querySelector('i').className.split('-')[1];
            showNotification(`Signing in with ${platform}... (demo)`, 'info');
        });
    });
}

// Internship Application
function applyToInternship(id) {
    // Check if user is logged in
    if (!document.querySelector('.header-actions .btn-primary').textContent.includes('Dashboard')) {
        showNotification('Please sign up or log in to apply for internships.', 'error');
        showAuthModal('signup');
        return;
    }
    
    const content = `
        <div class="modal-content apply-modal">
            <button class="modal-close"><i class="fas fa-times"></i></button>
            <div class="apply-header">
                <h2>Apply for Internship</h2>
                <p>Submit your application</p>
            </div>
            <form class="apply-form">
                <div class="form-group">
                    <label>Why are you interested in this position? *</label>
                    <textarea placeholder="Tell us why you're the perfect candidate..." rows="4" required></textarea>
                </div>
                <div class="form-group">
                    <label>Relevant Experience *</label>
                    <textarea placeholder="Describe your relevant experience and skills..." rows="4" required></textarea>
                </div>
                <div class="form-group">
                    <label>Portfolio Link (optional)</label>
                    <input type="url" placeholder="https://yourportfolio.com">
                </div>
                <div class="form-group">
                    <label>Resume Upload</label>
                    <div class="file-upload">
                        <input type="file" id="resume-upload" accept=".pdf,.doc,.docx">
                        <label for="resume-upload">
                            <i class="fas fa-cloud-upload-alt"></i>
                            <span>Click to upload resume (PDF, DOC)</span>
                        </label>
                    </div>
                </div>
                <div class="form-group">
                    <label>
                        <input type="checkbox" required>
                        I confirm that the information provided is accurate
                    </label>
                </div>
                <div class="apply-actions">
                    <button type="submit" class="btn btn-primary btn-large">
                        <i class="fas fa-paper-plane"></i> Submit Application
                    </button>
                    <button type="button" class="btn btn-outline btn-large save-draft">
                        Save Draft
                    </button>
                </div>
            </form>
        </div>
    `;
    
    showModal(content, 'apply');
    
    // File upload styling
    const fileInput = document.querySelector('#resume-upload');
    const fileLabel = document.querySelector('label[for="resume-upload"]');
    
    fileInput.addEventListener('change', function() {
        if (this.files.length > 0) {
            fileLabel.innerHTML = `
                <i class="fas fa-check-circle"></i>
                <span>${this.files[0].name}</span>
            `;
            fileLabel.classList.add('uploaded');
        }
    });
    
    // Form submission
    const form = document.querySelector('.apply-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        showNotification('Application submitted successfully! The business will review your application.', 'success');
        closeModal();
        
        // Update button state
        const applyBtn = document.querySelector(`.apply-btn[data-id="${id}"]`);
        applyBtn.innerHTML = '<i class="fas fa-check"></i> Applied';
        applyBtn.disabled = true;
        applyBtn.classList.remove('btn-primary');
        applyBtn.classList.add('btn-success');
    });
    
    // Save draft
    document.querySelector('.save-draft').addEventListener('click', () => {
        showNotification('Draft saved successfully!', 'info');
        closeModal();
    });
}

// Save Internship
function saveInternship(id) {
    const saveBtn = document.querySelector(`.save-btn[data-id="${id}"]`);
    const isSaved = saveBtn.innerHTML.includes('Saved');
    
    if (isSaved) {
        saveBtn.innerHTML = '<i class="fas fa-bookmark"></i> Save';
        saveBtn.classList.remove('btn-secondary');
        saveBtn.classList.add('btn-outline');
        showNotification('Internship removed from saved items.', 'info');
    } else {
        saveBtn.innerHTML = '<i class="fas fa-bookmark"></i> Saved';
        saveBtn.classList.remove('btn-outline');
        saveBtn.classList.add('btn-secondary');
        showNotification('Internship saved! View in your dashboard.', 'success');
    }
}

// View Internship Details
function viewInternshipDetails(id) {
    const internships = {
        1: {
            title: "Social Media Content Creator",
            company: "Green Earth Non-Profit",
            description: "Create engaging content for our environmental awareness campaign across Instagram and Twitter.",
            fullDescription: "We're looking for a creative student to help us promote our environmental initiatives on social media. You'll be responsible for creating engaging content, scheduling posts, and analyzing performance metrics. This is a great opportunity to build your portfolio while making a positive impact.",
            requirements: [
                "Currently enrolled in a marketing, communications, or related program",
                "Experience with social media platforms (Instagram, Twitter, Facebook)",
                "Basic knowledge of content creation tools (Canva, Adobe Creative Suite)",
                "Strong writing and communication skills",
                "Ability to work independently and meet deadlines"
            ],
            benefits: [
                "Flexible remote work schedule",
                "Mentorship from experienced marketing professionals",
                "Certificate of completion",
                "Portfolio review and feedback",
                "Letter of recommendation for outstanding performance"
            ],
            duration: "4 weeks",
            hours: "5-8 hours per week",
            pay: "$150 total",
            location: "Remote",
            deadline: "2024-06-15",
            skills: ["Social Media", "Content Creation", "Marketing", "Communication", "Creativity"]
        }
    };
    
    const internship = internships[id] || internships[1];
    
    const content = `
        <div class="modal-content details-modal">
            <button class="modal-close"><i class="fas fa-times"></i></button>
            <div class="details-header">
                <div class="details-title">
                    <h2>${internship.title}</h2>
                    <p class="company-name">
                        <i class="fas fa-building"></i> ${internship.company}
                    </p>
                </div>
                <div class="details-badges">
                    <span class="badge badge-primary">${internship.duration}</span>
                    <span class="badge badge-success">${internship.pay}</span>
                    <span class="badge badge-info">${internship.location}</span>
                </div>
            </div>
            
            <div class="details-content">
                <div class="details-section">
                    <h3><i class="fas fa-info-circle"></i> Description</h3>
                    <p>${internship.fullDescription}</p>
                </div>
                
                <div class="details-section">
                    <h3><i class="fas fa-tasks"></i> Requirements</h3>
                    <ul>
                        ${internship.requirements.map(req => `<li><i class="fas fa-check"></i> ${req}</li>`).join('')}
                    </ul>
                </div>
                
                <div class="details-section">
                    <h3><i class="fas fa-gift"></i> Benefits</h3>
                    <ul>
                        ${internship.benefits.map(benefit => `<li><i class="fas fa-star"></i> ${benefit}</li>`).join('')}
                    </ul>
                </div>
                
                <div class="details-grid">
                    <div class="detail-item">
                        <i class="fas fa-clock"></i>
                        <div>
                            <span class="label">Duration</span>
                            <span class="value">${internship.duration}</span>
                        </div>
                    </div>
                    <div class="detail-item">
                        <i class="fas fa-calendar"></i>
                        <div>
                            <span class="label">Weekly Hours</span>
                            <span class="value">${internship.hours}</span>
                        </div>
                    </div>
                    <div class="detail-item">
                        <i class="fas fa-money-bill-wave"></i>
                        <div>
                            <span class="label">Compensation</span>
                            <span class="value">${internship.pay}</span>
                        </div>
                    </div>
                    <div class="detail-item">
                        <i class="fas fa-map-marker-alt"></i>
                        <div>
                            <span class="label">Location</span>
                            <span class="value">${internship.location}</span>
                        </div>
                    </div>
                </div>
                
                <div class="details-section">
                    <h3><i class="fas fa-code"></i> Required Skills</h3>
                    <div class="skills-list">
                        ${internship.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                    </div>
                </div>
            </div>
            
            <div class="details-footer">
                <button class="btn btn-primary btn-large apply-now-btn" data-id="${id}">
                    <i class="fas fa-paper-plane"></i> Apply Now
                </button>
                <button class="btn btn-outline btn-large save-details-btn" data-id="${id}">
                    <i class="fas fa-bookmark"></i> Save for Later
                </button>
            </div>
        </div>
    `;
    
    showModal(content, 'details');
    
    // Add event listeners for buttons in the modal
    document.querySelector('.apply-now-btn').addEventListener('click', () => {
        closeModal();
        setTimeout(() => applyToInternship(id), 300);
    });
    
    document.querySelector('.save-details-btn').addEventListener('click', () => {
        saveInternship(id);
        closeModal();
    });
}

// Theme Toggle
function initializeThemeToggle() {
    const themeToggle = document.querySelector('.theme-toggle');
    if (!themeToggle) return;
    
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
        localStorage.setItem('theme', document.body.classList.contains('dark-theme') ? 'dark' : 'light');
    });
    
    // Load saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
    }
}

// Form Submissions
function initializeFormSubmissions() {
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            if (!form.querySelector('[type="submit"]').disabled) {
                // Allow normal form submission
            }
        });
    });
}

// Smooth Scroll
function initializeSmoothScroll() {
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
}

// Newsletter Form
function initializeNewsletterForm() {
    const form = document.querySelector('.newsletter-form');
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = form.querySelector('input[type="email"]').value;
        if (validateEmail(email)) {
            showNotification('Thank you for subscribing! Check your email for confirmation.', 'success');
            form.reset();
        } else {
            showNotification('Please enter a valid email address.', 'error');
        }
    });
}

// Initialize all functionalities on DOM load
// (Already handled at the top with the first DOMContentLoaded listener)