document.addEventListener('DOMContentLoaded', function () {
    // Mobile Navigation
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', function () {
        this.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // Results Tabs
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            // Remove active class from all buttons and contents
            tabBtns.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            // Add active class to clicked button and corresponding content
            this.classList.add('active');
            const tabId = this.getAttribute('data-tab');
            document.getElementById(tabId).classList.add('active');
        });
    });

    // Login Modal
    const loginBtn = document.querySelector('.login-btn a');
    const loginModal = document.getElementById('loginModal');
    const closeBtn = document.querySelector('.close-btn');

    if (loginBtn) {
        loginBtn.addEventListener('click', function (e) {
            e.preventDefault();
            loginModal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        });
    }

    closeBtn.addEventListener('click', function () {
        loginModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });

    window.addEventListener('click', function (e) {
        if (e.target === loginModal) {
            loginModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // Login Tabs
    const loginTabBtns = document.querySelectorAll('.login-tab-btn');
    const loginForms = document.querySelectorAll('.login-form');

    loginTabBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            // Remove active class from all buttons and forms
            loginTabBtns.forEach(btn => btn.classList.remove('active'));
            loginForms.forEach(form => form.classList.remove('active'));

            // Add active class to clicked button and corresponding form
            this.classList.add('active');
            const loginType = this.getAttribute('data-login');
            document.getElementById(`${loginType}LoginForm`).classList.add('active');
        });
    });

    // Contact Form Submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;

            // Here you would typically send this data to a server
            console.log({ name, email, subject, message });

            // Show success message
            alert('Thank you for your message! We will get back to you soon.');

            // Reset form
            this.reset();
        });
    }

    // Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 100,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Image hover effect for club cards
    const clubCards = document.querySelectorAll('.club-card');
    clubCards.forEach(card => {
        card.addEventListener('mouseenter', function () {
            const icon = this.querySelector('.club-icon i');
            icon.style.transform = 'scale(1.2)';
            icon.style.color = '#e74c3c';
        });

        card.addEventListener('mouseleave', function () {
            const icon = this.querySelector('.club-icon i');
            icon.style.transform = 'scale(1)';
            icon.style.color = '#3498db';
        });
    });

    // Auto-scrolling for coordinators slider on mobile
    const coordinatorsSlider = document.querySelector('.coordinators-slider');
    if (coordinatorsSlider && window.innerWidth < 768) {
        let scrollAmount = 0;
        const scrollStep = 250;
        const sliderWidth = coordinatorsSlider.scrollWidth;

        setInterval(() => {
            scrollAmount += scrollStep;
            if (scrollAmount > sliderWidth) {
                scrollAmount = 0;
                coordinatorsSlider.scrollTo({ left: 0, behavior: 'instant' });
            } else {
                coordinatorsSlider.scrollTo({ left: scrollAmount, behavior: 'smooth' });
            }
        }, 3000);
    }

    // Randomly change hero image every 5 seconds (simulating dynamic content)
    const heroImg = document.getElementById('hero-img');
    if (heroImg) {
        const heroImages = [
            'https://via.placeholder.com/600x400/3498db/ffffff?text=Club+Activities',
            'https://via.placeholder.com/600x400/2ecc71/ffffff?text=Student+Community',
            'https://via.placeholder.com/600x400/e74c3c/ffffff?text=College+Events'
        ];

        let currentIndex = 0;
        setInterval(() => {
            currentIndex = (currentIndex + 1) % heroImages.length;
            heroImg.src = heroImages[currentIndex];
            heroImg.alt = `Hero Image ${currentIndex + 1}`;
        }, 5000);
    }

    
    const notificationCounter = document.createElement('span');
    notificationCounter.className = 'notification-counter';
    notificationCounter.textContent = '3';
    const notificationLink = document.querySelector('.nav-links li a[href="#notifications"]');
    if (notificationLink) {
        notificationLink.appendChild(notificationCounter);
    }
});

document.addEventListener('DOMContentLoaded', function () {
    const chatbotToggle = document.querySelector('.chatbot-toggle-btn');
    const chatbotContainer = document.querySelector('.chatbot-container');
    const chatbotClose = document.querySelector('.chatbot-close-btn');
    const chatbotSend = document.querySelector('.chatbot-send-btn');
    const chatbotInput = document.querySelector('.chatbot-input input');
    const chatbotMessages = document.querySelector('.chatbot-messages');

    // Sample responses for the chatbot
    const chatbotResponses = [
        {
            keywords: ['hello', 'hi', 'hey'],
            response: "Hello there! How can I help you with CBIT clubs today?"
        },
        {
            keywords: ['technical club', 'tech club'],
            response: "The Technical Club organizes workshops, hackathons, and tech talks. You can join by visiting the Technical Club page or attending their next event."
        },
        {
            keywords: ['sports club'],
            response: "The Sports Club manages all sports activities and tournaments. They have teams for basketball, cricket, and more. Check the Sports Club page for schedules."
        },
        {
            keywords: ['hobby club'],
            response: "The Hobby Club is for creative pursuits like photography, arts, and music. They host exhibitions and workshops regularly."
        },
        {
            keywords: ['cultural club'],
            response: "The Cultural Club celebrates diversity through dance, drama, and music performances. Auditions are held at the start of each semester."
        },
        {
            keywords: ['join', 'membership', 'register'],
            response: "You can join any club by visiting their page and clicking the registration link, or by attending their next meeting."
        },
        {
            keywords: ['contact', 'email', 'phone'],
            response: "You can find all contact information on our Contact page. Each club also has its own email address listed there."
        },
        {
            keywords: ['event', 'schedule', 'when'],
            response: "Upcoming events are listed on each club's page. You can also check the live updates ticker at the top of the page."
        },
        {
            keywords: ['thank', 'thanks'],
            response: "You're welcome! Let me know if you have any other questions about CBIT clubs."
        }
    ];

    
    const defaultResponse = "I'm sorry, I didn't understand that. Could you rephrase your question about CBIT clubs?";


    if (chatbotToggle) {
        chatbotToggle.addEventListener('click', () => {
            chatbotContainer.classList.toggle('active');
        });
    }

    if (chatbotClose) {
        chatbotClose.addEventListener('click', () => {
            chatbotContainer.classList.remove('active');
        });
    }

    
    function sendMessage() {
        const message = chatbotInput.value.trim();
        if (message) {
            
            addMessage(message, 'user');
            chatbotInput.value = '';

            
            setTimeout(() => {
                
                const response = getBotResponse(message);
                addMessage(response, 'bot');
            }, 500);
        }
    }

    
    function addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('chatbot-message', sender);
        messageDiv.innerHTML = `<p>${text}</p>`;
        if (chatbotMessages) {
            chatbotMessages.appendChild(messageDiv);
            chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
        }
    }

    
    function getBotResponse(message) {
        const lowerMessage = message.toLowerCase();

        
        for (const item of chatbotResponses) {
            for (const keyword of item.keywords) {
                if (lowerMessage.includes(keyword)) {
                    return item.response;
                }
            }
        }

        return defaultResponse;
    }

    
    if (chatbotSend) {
        chatbotSend.addEventListener('click', sendMessage);
    }

    if (chatbotInput) {
        chatbotInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }

    // Sample initial questions to suggest
    const sampleQuestions = [
        "How do I join the Technical Club?",
        "What events are coming up?",
        "Who coordinates the Cultural Club?"
    ];

    // Add sample questions as quick options
    if (chatbotMessages) {
        sampleQuestions.forEach(question => {
            const questionDiv = document.createElement('div');
            questionDiv.classList.add('chatbot-message', 'bot', 'sample-question');
            questionDiv.innerHTML = `<p>${question}</p>`;
            questionDiv.addEventListener('click', () => {
                if (chatbotInput) {
                    chatbotInput.value = question;
                    chatbotInput.focus();
                }
            });
            chatbotMessages.appendChild(questionDiv);
        });
    }

    // Add CSS for sample questions
    const style = document.createElement('style');
    style.textContent = `
        .sample-question {
            cursor: pointer;
            background: #e3f2fd !important;
            border: 1px solid #bbdefb !important;
            transition: background 0.2s;
        }
        .sample-question:hover {
            background: #bbdefb !important;
        }
    `;
    document.head.appendChild(style);
});