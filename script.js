// Scroll animations using Intersection Observer
document.addEventListener('DOMContentLoaded', () => {
    // 1. Fade up animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const fadeUpElements = document.querySelectorAll('.fade-up');
    fadeUpElements.forEach(el => observer.observe(el));

    // 2. Login Form Handling
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const alertBox = document.getElementById('loginAlert');
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;

            // Simple client-side validation
            if (!email || !password) {
                showAlert(alertBox, 'Please fill in all fields.', 'alert-error');
                return;
            }

            // Simulate network request to authenticate
            const submitBtn = loginForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Authenticating...';
            submitBtn.disabled = true;
            
            // Random delay between 1200ms and 2800ms
            const delay = Math.random() * 1600 + 1200; 

            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                // Always display user details not found as requested
                showAlert(alertBox, 'User details not found. Please check your credentials or contact support.', 'alert-error');
            }, delay);
        });
    }

    // 3. Start Project Form Handling
    const projectForm = document.getElementById('projectForm');
    if (projectForm) {
        projectForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const alertBox = document.getElementById('projectAlert');
            
            const submitBtn = projectForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Connecting...';
            submitBtn.disabled = true;

            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                showAlert(alertBox, 'Thank you! Your request has been received. We will contact you shortly.', 'alert-success');
                projectForm.reset();
            }, Math.random() * 1000 + 1000);
        });
    }

    // 4. AI Lead Form Handling
    const aiLeadForm = document.getElementById('aiLeadForm');
    if (aiLeadForm) {
        aiLeadForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const alertBox = document.getElementById('aiLeadAlert');
            
            const submitBtn = aiLeadForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Connecting...';
            submitBtn.disabled = true;

            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                showAlert(alertBox, 'Consultation requested! Our AI engineer will reach out to you within 24 hours.', 'alert-success');
                aiLeadForm.reset();
            }, Math.random() * 1000 + 1000);
        });
    }

    // 5. Forgot Password Form Handling
    const forgotPasswordForm = document.getElementById('forgotPasswordForm');
    if (forgotPasswordForm) {
        forgotPasswordForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const alertBox = document.getElementById('forgotPasswordAlert');
            
            const submitBtn = forgotPasswordForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Verifying...';
            submitBtn.disabled = true;

            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                showAlert(alertBox, 'Client ID not found in our records. Please contact support.', 'alert-error');
            }, Math.random() * 1000 + 1000);
        });
    }

    // Helper function to show alerts
    function showAlert(element, message, type) {
        element.textContent = message;
        element.className = 'alert ' + type;
        element.style.display = 'block';
        
        // Hide after 5 seconds
        setTimeout(() => {
            element.style.display = 'none';
        }, 5000);
    }
});
