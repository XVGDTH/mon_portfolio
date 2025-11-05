// js/process-hover.js - Version finale synchronisée
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.process-card');

    cards.forEach(card => {
        const glowColor = getGlowColor(card.getAttribute('data-color'));

        // Créer ou utiliser l'élément ::after via JS
        card.style.position = 'relative';
        card.style.overflow = 'hidden';

        // Ajouter l'effet au survol
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // Appliquer le glow radial qui suit la souris
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
            card.style.setProperty('--glow-opacity', '0.7');
            card.classList.add('active');
        });

        // Réinitialiser au départ
        card.addEventListener('mouseleave', () => {
            card.style.removeProperty('--mouse-x');
            card.style.removeProperty('--mouse-y');
            card.style.setProperty('--glow-opacity', '0');
            card.classList.remove('active');
        });

        // Clic → garder l'effet actif
        card.addEventListener('click', () => {
            cards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            card.style.setProperty('--glow-opacity', '0.6');
        });
    });

    // Fonction pour récupérer la couleur du glow
    function getGlowColor(color) {
        const colors = {
            blue: '#4e8cff',
            purple: '#9d4edd',
            green: '#2ecc71'
        };
        return colors[color] || '#64748b';
    }
});