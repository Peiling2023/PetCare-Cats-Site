'use strict';

(function() {
    // DOM Elements
    const menuToggle = document.querySelector('.menu-toggle');
    const navList = document.querySelector('.nav-list');
    const modal = document.getElementById('subscribe-modal');
    const form = document.getElementById('subscribe-form');
    const emailInput = document.getElementById('email');
    const confirmInput = document.getElementById('confirm-email');
    let lastActiveElement = null;

    // Toggle the Menu
    function toggleMenu(event) {
        const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
        menuToggle.setAttribute('aria-expanded', !isExpanded);
        menuToggle.setAttribute('aria-label', isExpanded ? 'Open menu' : 'Close menu');
        
        if (!navList.classList.contains('show')) {
            navList.classList.add('show');
        } else {
            navList.classList.remove('show');
        }
        
        if (!isExpanded) {
            event.stopPropagation();
        }
    }

    menuToggle.addEventListener('click', toggleMenu);
    
    // Close menu when clicking outside
    document.addEventListener('click', (event) => {
        if (!event.target.closest('.main-nav') && navList.classList.contains('show')) {
            menuToggle.setAttribute('aria-expanded', 'false');
            menuToggle.setAttribute('aria-label', 'Open menu');
            navList.classList.remove('show');
        }
    });

    // Form and Modal functionality - only on cats page
    if (modal && form) {
        // Open modal when clicking subscribe
        document.addEventListener('click', (event) => {
            if (event.target.matches('.subscribe-link')) {
                event.preventDefault();
                lastActiveElement = document.activeElement;
                modal.showModal();
                emailInput.focus();
            }
        });

        // Show error message under input fields
        function showError(input, message) {
            const errorElement = document.getElementById(`${input.id}-error`);
            const formGroup = input.parentElement;

            console.log(`Showing error for ${input.id}: ${message}`); // Debugging log

            if (errorElement) {
                errorElement.innerText = message;
                errorElement.style.visibility = 'visible'; // Ensure visibility of error message
            } else {
                console.error(`Error element not found for ${input.id}`);
            }

            if (message) {
                formGroup.classList.add('error');
            } else {
                formGroup.classList.remove('error');
            }
        }

        // Validate email format
        function validateEmail(value) {
            if (!value.trim()) {
                return 'Email is required';
            }
            if (!value.includes('@')) {
                return 'This field must be a valid email address including an @ symbol';
            }
            return '';
        }

        // Validate confirm email matches email
        function validateConfirmEmail() {
            if (!confirmInput.value.trim()) {
                return 'Confirm email is required';
            }
            if (confirmInput.value !== emailInput.value) {
                return 'This field must match the provided email address';
            }
            return '';
        }

        // Real-time validation for email field
        emailInput.addEventListener('input', () => {
            const emailError = validateEmail(emailInput.value);
            showError(emailInput, emailError);
            
            // If confirm email has value, validate it too
            if (confirmInput.value) {
                const confirmError = validateConfirmEmail();
                showError(confirmInput, confirmError);
            }
        });

        // Real-time validation for confirm email field
        confirmInput.addEventListener('input', () => {
            const confirmError = validateConfirmEmail();
            showError(confirmInput, confirmError);

            // Re-validate email in case confirm email is updated
            const emailError = validateEmail(emailInput.value);
            showError(emailInput, emailError);
        });

        // Form submission validation
        form.addEventListener('submit', (event) => {
            event.preventDefault();
            
            const emailError = validateEmail(emailInput.value);
            const confirmError = validateConfirmEmail();
            
            showError(emailInput, emailError);
            showError(confirmInput, confirmError);

            // Log errors for debugging
            console.log('Email error:', emailError);
            console.log('Confirm email error:', confirmError);

            if (!emailError && !confirmError) {
                console.log('Form is valid, submitting...');
                form.submit();
            } else {
                console.log('Form has errors, not submitting');
            }
        });

        // Close modal and reset form
        function closeModal() {
            modal.close();
            form.reset();
            showError(emailInput, '');
            showError(confirmInput, '');
            if (lastActiveElement) {
                lastActiveElement.focus();
            }
        }

        document.querySelector('.cancel-button').addEventListener('click', closeModal);

        // Keyboard navigation within modal
        modal.addEventListener('keydown', (event) => {
            if (event.key === 'Tab') {
                const focusableElements = modal.querySelectorAll(
                    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
                );
                const firstFocusable = focusableElements[0];
                const lastFocusable = focusableElements[focusableElements.length - 1];

                if (event.shiftKey) {
                    if (document.activeElement === firstFocusable) {
                        event.preventDefault();
                        lastFocusable.focus();
                    }
                } else {
                    if (document.activeElement === lastFocusable) {
                        event.preventDefault();
                        firstFocusable.focus();
                    }
                }
            }
        });
    }

    // Global escape key handler for closing modal and menu
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            if (modal?.open) {
                closeModal();
            } else if (navList.classList.contains('show')) {
                menuToggle.setAttribute('aria-expanded', 'false');
                menuToggle.setAttribute('aria-label', 'Open menu');
                navList.classList.remove('show');
            }
        }
    });

    // Menu toggle with keyboard navigation
    menuToggle.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            toggleMenu(event);
        }
    });
})();
