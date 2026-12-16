document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');
    const formAlert = document.getElementById('formAlert');

    if (contactForm) {
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault();
            formAlert.classList.remove('d-none');
            contactForm.reset();
        });
    }
});
