document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('#contact-form');
    if (!form) return;

    form.addEventListener('submit', event => {
        event.preventDefault();
        const data = new FormData(form);
        const subject = form.elements.sujet.selectedOptions[0].textContent;
        const body = [
            'Nom : ' + data.get('nom'),
            'Email : ' + data.get('email'),
            '',
            data.get('message')
        ].join('\n');
        window.location.href = 'mailto:herve@hd-automatisation.fr?subject='
            + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    });
});
