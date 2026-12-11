const consultation = document.querySelector('#consultation');
const consultationLink = document.querySelector('[data-consultation]');

if (typeof consultation.showModal === 'function') {
    consultationLink.setAttribute('aria-haspopup', 'dialog');

    consultationLink.addEventListener('click', (event) => {
        if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) {
            return;
        }

        event.preventDefault();
        consultation.showModal();
    });

    consultation.addEventListener('close', () => {
        consultationLink.focus();
    });
}
