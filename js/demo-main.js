// ===== DEMO MAIN JAVASCRIPT =====

document.addEventListener('DOMContentLoaded', () => {
    loadEventosDemo();
});

function loadEventosDemo() {
    const grid = document.getElementById('eventosGrid');
    if (!grid) return;

    const eventos = getDemoEventos();
    
    grid.innerHTML = '';

    eventos.forEach(evento => {
        const stats = getDemoStats(evento.token);
        const card = createEventoCard(evento, stats);
        grid.appendChild(card);
    });
}

function createEventoCard(evento, stats) {
    const card = document.createElement('div');
    card.className = 'evento-card';
    card.onclick = () => window.location.href = `evento-demo.html?token=${evento.token}`;

    const themeIcons = {
        'toy-story': '🚀',
        'princesas': '👑',
        'neutro': '✨'
    };

    const icon = themeIcons[evento.tema] || '✨';
    const dataFormatada = formatDate(evento.data_evento);

    card.innerHTML = `
        <div class="evento-header" style="background: linear-gradient(135deg, ${evento.cores.primaria} 0%, ${evento.cores.secundaria} 100%);">
            <div class="evento-icon">${icon}</div>
            <h3>${evento.nome_evento}</h3>
            <p class="evento-date">${dataFormatada}</p>
        </div>
        <div class="evento-body">
            <div class="evento-stats">
                <div class="stat">
                    <span class="stat-number">${stats.aprovadas}</span>
                    <span class="stat-label">Fotos</span>
                </div>
                <div class="stat">
                    <span class="stat-number">${stats.contribuidores}</span>
                    <span class="stat-label">Pessoas</span>
                </div>
            </div>
            <div class="evento-actions">
                <a href="evento-demo.html?token=${evento.token}" class="btn btn-primary" onclick="event.stopPropagation()">
                    Ver Evento
                </a>
                <a href="convite-demo.html?token=${evento.token}" class="btn btn-secondary" onclick="event.stopPropagation()">
                    Criar Convite
                </a>
            </div>
        </div>
    `;

    return card;
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: 'long',
        year: 'numeric'
    });
}

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
