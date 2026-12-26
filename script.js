document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Logic
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('nav');
    const navLinks = document.querySelectorAll('nav a');

    if (mobileBtn && nav) {
        mobileBtn.addEventListener('click', () => {
            mobileBtn.classList.toggle('active');
            nav.classList.toggle('active');

            // Prevent scrolling when menu is open
            if (nav.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });

        // Close menu when clicking a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileBtn.classList.remove('active');
                nav.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // Envoi du formulaire de contact sans quitter la page
    const contactForm = document.querySelector('.contact-form-direct');
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn ? submitBtn.textContent : '';
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = 'Envoi en cours...';
            }

            let statusMsg = contactForm.querySelector('.form-status-msg');
            if (!statusMsg) {
                statusMsg = document.createElement('p');
                statusMsg.className = 'form-status-msg';
                statusMsg.style.marginTop = '1rem';
                statusMsg.style.fontWeight = '600';
                contactForm.appendChild(statusMsg);
            }

            try {
                await fetch(contactForm.action, {
                    method: 'POST',
                    mode: 'no-cors',
                    body: new FormData(contactForm)
                });
                statusMsg.style.color = '#1b5e20';
                statusMsg.textContent = 'Merci, votre message a bien été envoyé !';
                contactForm.reset();
            } catch (err) {
                statusMsg.style.color = '#b71c1c';
                statusMsg.textContent = 'Une erreur est survenue. Vous pouvez nous écrire à onyralcollectif@gmail.com.';
            } finally {
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.textContent = originalText;
                }
            }
        });
    }
});
