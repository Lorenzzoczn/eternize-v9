// ===== DASHBOARD DEMO SCRIPT =====

class DashboardDemo {
    constructor() {
        this.eventos = [];
        this.fotos = [];
        this.currentFilter = 'all';
        this.init();
    }

    init() {
        this.loadData();
        this.updateStats();
        this.renderEvents();
    }

    loadData() {
        this.eventos = getDemoEventos();
        this.fotos = getDemoFotos();
    }

    updateStats() {
        // Total de eventos
        document.getElementById('totalEventos').textContent = this.eventos.length;

        // Total de fotos
        document.getElementById('totalFotos').textContent = this.fotos.length;

        // Total de contribuidores únicos
        const uniqueContributors = new Set(this.fotos.map(f => f.uploaded_by));
        document.getElementById('totalContribuidores').textContent = uniqueContributors.size;

        // Média de fotos por evento
        const media = this.eventos.length > 0 
            ? (this.fotos.length / this.eventos.length).toFixed(1) 
            : 0;
        document.getElementById('mediaFotos').textContent = media;
    }

    renderEvents() {
        const container = document.getElementById('eventsList');
        if (!container) return;

        let filteredEvents = this.eventos;

        // Aplicar filtro
        if (this.currentFilter === 'active') {
            filteredEvents = this.eventos.filter(e => e.ativo);
        } else if (this.currentFilter === 'past') {
            filteredEvents = this.eventos.filter(e => !e.ativo);
        }

        if (filteredEvents.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">📭</div>
                    <h3>Nenhum evento encontrado</h3>
                    <p>Crie seu primeiro evento para começar!</p>
                    <button class="btn btn-primary" onclick="showCreateEventModal()">
                        ➕ Criar Evento
                    </button>
                </div>
            `;
            return;
        }

        container.innerHTML = '';

        filteredEvents.forEach(evento => {
            const eventoFotos = this.fotos.filter(f => f.token === evento.token);
            const contributors = new Set(eventoFotos.map(f => f.uploaded_by));

            const item = this.createEventItem(evento, eventoFotos.length, contributors.size);
            container.appendChild(item);
        });
    }

    createEventItem(evento, totalFotos, totalContributors) {
        const div = document.createElement('div');
        div.className = 'event-item';

        const themeIcons = {
            'toy-story': '🚀',
            'princesas': '👑',
            'neutro': '✨'
        };

        const icon = themeIcons[evento.tema] || '✨';
        const date = this.formatDate(evento.data_evento);

        div.innerHTML = `
            <div class="event-icon-box" style="background: linear-gradient(135deg, ${evento.cores.primaria} 0%, ${evento.cores.secundaria} 100%);">
                ${icon}
            </div>
            <div class="event-details">
                <h3>${evento.nome_evento}</h3>
                <div class="event-meta">
                    <span>📅 ${date}</span>
                    <span>🎭 ${this.getThemeName(evento.tema)}</span>
                    <span>🔗 ${evento.token}</span>
                </div>
                <div class="event-stats">
                    <div class="event-stat">
                        <span>📸</span>
                        <strong>${totalFotos}</strong> fotos
                    </div>
                    <div class="event-stat">
                        <span>👥</span>
                        <strong>${totalContributors}</strong> pessoas
                    </div>
                    <div class="event-stat">
                        <span>${evento.ativo ? '✅ Ativo' : '⏸️ Inativo'}</span>
                    </div>
                </div>
            </div>
            <div class="event-actions">
                <button class="btn btn-primary" onclick="viewEvent('${evento.token}')">
                    👁️ Ver Evento
                </button>
                <button class="btn btn-secondary" onclick="viewGallery('${evento.token}')">
                    🖼️ Galeria
                </button>
            </div>
        `;

        return div;
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('pt-BR', {
            day: '2-digit',
            month: 'long',
            year: 'numeric'
        });
    }

    getThemeName(theme) {
        const themes = {
            'toy-story': 'Toy Story',
            'princesas': 'Princesas',
            'neutro': 'Neutro'
        };
        return themes[theme] || theme;
    }

    filterEvents(filter) {
        this.currentFilter = filter;

        // Atualizar botões ativos
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        event.target.classList.add('active');

        this.renderEvents();
    }
}

// Instância global
let dashboard;

// Inicializar quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    dashboard = new DashboardDemo();
});

// Funções globais
function filterEvents(filter) {
    if (dashboard) {
        dashboard.filterEvents(filter);
    }
}

function viewEvent(token) {
    window.location.href = `evento-demo.html?token=${token}`;
}

function viewGallery(token) {
    window.location.href = `evento-demo.html?token=${token}#gallery`;
}

function showCreateEventModal() {
    alert(`
🎉 Criar Novo Evento

Na versão completa, você pode:
✅ Criar eventos ilimitados
✅ Personalizar temas e cores
✅ Gerar QR Code automático
✅ Gerenciar fotos recebidas
✅ Baixar todas as fotos
✅ Ver estatísticas detalhadas

Este é o modo demonstração!
    `.trim());
}

function showQRCodeModal() {
    alert(`
📱 QR Codes dos Eventos

Na versão completa, você pode:
✅ Visualizar QR Code de cada evento
✅ Baixar QR em alta resolução
✅ Compartilhar link direto
✅ Imprimir QR Code
✅ Gerar convites personalizados

Este é o modo demonstração!
    `.trim());
}

function showDownloadModal() {
    alert(`
⬇️ Download de Fotos

Na versão completa, você pode:
✅ Baixar todas as fotos de um evento
✅ Download em lote (ZIP)
✅ Escolher qualidade (original/otimizada)
✅ Filtrar fotos por data
✅ Exportar com metadados

Este é o modo demonstração!
    `.trim());
}

function showStatsModal() {
    alert(`
📊 Estatísticas Detalhadas

Na versão completa, você pode ver:
✅ Gráficos de uploads por hora
✅ Ranking de contribuidores
✅ Taxa de engajamento
✅ Fotos mais populares
✅ Relatórios exportáveis

Este é o modo demonstração!
    `.trim());
}

function showSettingsModal() {
    alert(`
⚙️ Configurações

Na versão completa, você pode:
✅ Gerenciar perfil
✅ Configurar notificações
✅ Moderação de fotos
✅ Privacidade e segurança
✅ Integração com redes sociais

Este é o modo demonstração!
    `.trim());
}
