7️⃣ js/script.js

document.addEventListener('DOMContentLoaded', () => {
    const forms = document.querySelectorAll('#contact-form');
    forms.forEach(form => {
        form.addEventListener('submit', e => {
            e.preventDefault();
            const btn = form.querySelector('button[type="submit"]');
            btn.textContent = 'Envoyé !';
            btn.style.backgroundColor = '#27ae60';
            setTimeout(() => location.reload(), 3000);
        });
    });
});
