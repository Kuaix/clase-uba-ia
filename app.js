document.addEventListener('DOMContentLoaded', () => {
    
    // --- Mobile Navigation Toggle ---
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('active');
            navMenu.classList.toggle('show');
        });

        // Close menu when clicking a link
        navMenu.querySelectorAll('.nav-link, .btn').forEach(link => {
            link.addEventListener('click', () => {
                mobileToggle.classList.remove('active');
                navMenu.classList.remove('show');
            });
        });
    }

    // --- Header Scroll Effect & Active Link Highlight ---
    const header = document.getElementById('header');
    const sections = document.querySelectorAll('section[id]');

    function handleScroll() {
        if (!header) return;
        
        // Background blur opacity shift
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Highlight active navigation link
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-menu a[href*=${sectionId}]`);

            if (navLink && !navLink.classList.contains('btn')) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navLink.classList.add('active');
                } else {
                    navLink.classList.remove('active');
                }
            }
        });
    }

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check

    // --- ROI Calculator Logic ---
    const empInput = document.getElementById('input-employees');
    const hoursInput = document.getElementById('input-hours');
    const wageInput = document.getElementById('input-wage');

    const empVal = document.getElementById('val-employees');
    const hoursVal = document.getElementById('val-hours');
    const wageVal = document.getElementById('val-wage');

    const resMonthly = document.getElementById('res-monthly');
    const resMonthlyHours = document.getElementById('res-monthly-hours');
    const resAnnual = document.getElementById('res-annual');

    function formatCurrency(value) {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            maximumFractionDigits: 0
        }).format(value);
    }

    function calculateROI() {
        if (!empInput || !hoursInput || !wageInput) return;

        const employees = parseInt(empInput.value, 10);
        const hours = parseInt(hoursInput.value, 10);
        const wage = parseInt(wageInput.value, 10);

        // Update visual labels
        empVal.textContent = employees;
        hoursVal.textContent = `${hours} hrs`;
        wageVal.textContent = `$${wage}/hr`;

        // Calculate math (assuming average 4.33 weeks per month)
        const weeklyWastedHours = employees * hours;
        const monthlyWastedHours = Math.round(weeklyWastedHours * 4.333);
        const monthlyValueLoss = monthlyWastedHours * wage;
        const annualSavings = monthlyValueLoss * 12;

        // Render results
        resMonthly.textContent = formatCurrency(monthlyValueLoss);
        resMonthlyHours.textContent = `Equivalente a ${monthlyWastedHours.toLocaleString()} horas operativas perdidas al mes.`;
        resAnnual.textContent = formatCurrency(annualSavings);
    }

    if (empInput && hoursInput && wageInput) {
        empInput.addEventListener('input', calculateROI);
        hoursInput.addEventListener('input', calculateROI);
        wageInput.addEventListener('input', calculateROI);
        calculateROI(); // Initial run
    }

    // --- FAQ Accordion ---
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const questionBtn = item.querySelector('.faq-question');
        
        if (questionBtn) {
            questionBtn.addEventListener('click', () => {
                const isActive = item.classList.contains('active');
                
                // Close all other FAQs first
                faqItems.forEach(otherItem => {
                    otherItem.classList.remove('active');
                    const button = otherItem.querySelector('.faq-question');
                    if (button) button.setAttribute('aria-expanded', 'false');
                });

                // Toggle current FAQ
                if (!isActive) {
                    item.classList.add('active');
                    questionBtn.setAttribute('aria-expanded', 'true');
                } else {
                    questionBtn.setAttribute('aria-expanded', 'false');
                }
            });
        }
    });

    // --- Contact Form Simulation & Success Overlay ---
    const leadForm = document.getElementById('lead-form');
    const successModal = document.getElementById('success-modal');
    const successClose = document.getElementById('success-close');

    if (leadForm && successModal) {
        leadForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const submitBtn = leadForm.querySelector('button[type="submit"]');
            const originalBtnContent = submitBtn.innerHTML;

            // Submit loading feedback in Spanish
            submitBtn.disabled = true;
            submitBtn.innerHTML = `
                Enviando Solicitud...
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="pulse-anim" style="animation: spin 1s linear infinite;"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>
            `;

            // Simulating API latency
            setTimeout(() => {
                // Show success modal
                successModal.classList.add('show');

                // Reset form elements
                leadForm.reset();

                // Restore button state
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnContent;
            }, 1200);
        });
    }

    if (successModal && successClose) {
        // Close modal on button click
        successClose.addEventListener('click', () => {
            successModal.classList.remove('show');
        });

        // Close modal when clicking backdrop
        successModal.addEventListener('click', (e) => {
            if (e.target === successModal) {
                successModal.classList.remove('show');
            }
        });
    }

    // --- Scroll Reveal Animations ---
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Stop observing once revealed
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // --- Hover Spotlight effect on Service Cards ---
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--x', `${x}px`);
            card.style.setProperty('--y', `${y}px`);
        });
    });
});

// Adding inline spin animation support if missing
const styleSheet = document.createElement("style");
styleSheet.innerText = `
@keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
}
`;
document.head.appendChild(styleSheet);
