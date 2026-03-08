// ===== EVENTO SIMULATOR =====
// Simula uploads automáticos de fotos em tempo real

class EventoSimulator {
    constructor() {
        this.eventToken = this.getTokenFromURL();
        this.eventData = null;
        this.photos = [];
        this.currentPhotoIndex = 0;
        this.autoUploadEnabled = true;
        this.uploadInterval = null;
        this.uploadCount = 0;
        this.startTime = Date.now();
        
        // Pool de fotos aleatórias do Unsplash
        this.photoPool = [
            'https://images.unsplash.com/photo-1519741497674-611481863552?w=800',
            'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800',
            'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800',
            'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800',
            'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800',
            'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800',
            'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800',
            'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=800',
            'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=800',
            'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800',
            'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800',
            'https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=800',
            'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800',
            'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800',
            'https://images.unsplash.com/photo-1478146896981-b80fe463b330?w=800',
            'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800',
            'https://images.unsplash.com/photo-1505236858219-8359eb29e329?w=800',
            'https://images.unsplash.com/photo-1513151233558-d860c5398176?w=800',
            'https://images.unsplash.com/photo-1519167758481-83f29da8c2b0?w=800',
            'https://images.unsplash.com/photo-1529636798458-92182e662485?w=800'
        ];

        // Nomes aleatórios
        this.names = [
            'João Silva', 'Maria Santos', 'Pedro Costa', 'Ana Paula',
            'Carlos Mendes', 'Juliana Lima', 'Rafael Alves', 'Beatriz Costa',
            'Lucas Ferreira', 'Camila Souza', 'Bruno Oliveira', 'Fernanda Rocha',
            'Gustavo Martins', 'Patricia Dias', 'Ricardo Gomes', 'Amanda Ribeiro',
            'Felipe Santos', 'Larissa Almeida', 'Thiago Pereira', 'Gabriela Nunes'
        ];

        // Mensagens aleatórias
        this.messages = [
            'Momento incrível! 💕',
            'Que festa maravilhosa! 🎉',
            'Parabéns! ❤️',
            'Momento especial! ✨',
            'Que lindo! 😍',
            'Celebrando juntos! 🥂',
            'Memória eterna! 📸',
            'Felicidades! 🎊',
            'Momento único! 💫',
            'Que emoção! 😊',
            'Perfeito! 👏',
            'Inesquecível! 🌟',
            'Que alegria! 😄',
            'Momento mágico! ✨',
            'Simplesmente lindo! 💖'
        ];
        
        this.init();
    }

    async init() {
        if (!this.eventToken) {
            // Se não tem token, usar o primeiro evento
            const eventos = getDemoEventos();
            if (eventos.length > 0) {
                this.eventToken = eventos[0].token;
                window.history.replaceState({}, '', `?token=${this.eventToken}`);
            }
        }

        await this.loadEventData();
        this.loadPhotos();
        this.startAutoUpload();
        this.startStatsUpdate();
    }

    getTokenFromURL() {
        const params = new URLSearchParams(window.location.search);
        return params.get('token');
    }

    async loadEventData() {
        this.eventData = getDemoEvento(this.eventToken);
        
        if (!this.eventData) {
            console.error('Evento não encontrado');
            return;
        }

        this.renderEventHeader();
    }

    renderEventHeader() {
        if (!this.eventData) return;

        const themeIcons = {
            'toy-story': '🚀',
            'princesas': '👑',
            'neutro': '✨'
        };

        const hero = document.getElementById('eventoHero');
        const icon = document.getElementById('eventoIcon');
        const title = document.getElementById('eventoTitle');
        const date = document.getElementById('eventoDate');
        const description = document.getElementById('eventoDescription');

        if (hero && this.eventData.cores) {
            hero.style.background = `linear-gradient(135deg, ${this.eventData.cores.primaria} 0%, ${this.eventData.cores.secundaria} 100%)`;
        }

        if (icon) icon.textContent = themeIcons[this.eventData.tema] || '✨';
        if (title) title.textContent = this.eventData.nome_evento;
        if (date) date.textContent = this.formatDate(this.eventData.data_evento);
        if (description) description.textContent = this.eventData.descricao || 'Compartilhe suas fotos e faça parte deste momento especial';
    }

    loadPhotos() {
        this.photos = getDemoFotos(this.eventToken);
        this.renderGallery();
        this.updateStats();
    }

    renderGallery() {
        const grid = document.getElementById('galleryGrid');
        const empty = document.getElementById('galleryEmpty');

        if (!grid) return;

        if (this.photos.length === 0) {
            grid.innerHTML = '';
            if (empty) empty.style.display = 'block';
            return;
        }

        if (empty) empty.style.display = 'none';

        // Ordenar por data (mais recentes primeiro)
        const sortedPhotos = [...this.photos].sort((a, b) => 
            new Date(b.criado_em) - new Date(a.criado_em)
        );

        grid.innerHTML = '';

        sortedPhotos.forEach((photo, index) => {
            const item = this.createGalleryItem(photo, index);
            grid.appendChild(item);
        });
    }

    createGalleryItem(photo, index) {
        const div = document.createElement('div');
        div.className = 'gallery-item';
        
        // Verificar se é nova (últimos 30 segundos)
        const photoTime = new Date(photo.criado_em).getTime();
        const now = Date.now();
        const isNew = (now - photoTime) < 30000;

        const timeAgo = this.getTimeAgo(photo.criado_em);

        div.innerHTML = `
            <img src="${photo.url}" alt="Foto do evento" loading="lazy">
            ${isNew ? '<span class="gallery-item-badge badge-new">NOVO</span>' : ''}
            <div class="gallery-item-overlay">
                ${photo.message ? `<p class="gallery-item-message">${photo.message}</p>` : ''}
                ${photo.uploaded_by !== 'anonymous' ? `<p class="gallery-item-author">Por: ${photo.uploaded_by}</p>` : ''}
                <p class="gallery-item-time">${timeAgo}</p>
            </div>
        `;

        div.addEventListener('click', () => this.openLightbox(index));

        return div;
    }

    startAutoUpload() {
        // Adicionar foto a cada 3-8 segundos
        this.uploadInterval = setInterval(() => {
            if (this.autoUploadEnabled) {
                this.simulateRandomUpload();
            }
        }, this.getRandomInterval(3000, 8000));
    }

    simulateRandomUpload() {
        const randomPhoto = this.photoPool[Math.floor(Math.random() * this.photoPool.length)];
        const randomName = this.names[Math.floor(Math.random() * this.names.length)];
        const randomMessage = this.messages[Math.floor(Math.random() * this.messages.length)];

        const newPhoto = {
            id: `photo_sim_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            evento_id: this.eventData.id,
            token: this.eventToken,
            url: randomPhoto,
            thumbnail: randomPhoto,
            uploaded_by: randomName,
            message: randomMessage,
            criado_em: new Date().toISOString(),
            aprovado: true
        };

        // Adicionar ao array local
        this.photos.unshift(newPhoto);

        // Salvar no localStorage
        addDemoFoto(newPhoto);

        // Mostrar notificação
        this.showNotification(`${randomName} enviou uma foto!`);

        // Atualizar galeria
        this.renderGallery();
        this.updateStats();

        // Incrementar contador
        this.uploadCount++;
    }

    showNotification(text) {
        const notification = document.getElementById('liveNotification');
        if (!notification) return;

        const textElement = notification.querySelector('.notification-text');
        if (textElement) textElement.textContent = text;

        notification.style.display = 'block';

        setTimeout(() => {
            notification.style.display = 'none';
        }, 3000);
    }

    updateStats() {
        const totalFotos = document.getElementById('totalFotos');
        const totalPessoas = document.getElementById('totalPessoas');
        const uploadRate = document.getElementById('uploadRate');

        if (totalFotos) totalFotos.textContent = this.photos.length;

        if (totalPessoas) {
            const uniquePeople = new Set(this.photos.map(p => p.uploaded_by));
            totalPessoas.textContent = uniquePeople.size;
        }

        if (uploadRate) {
            const elapsedMinutes = (Date.now() - this.startTime) / 60000;
            const rate = elapsedMinutes > 0 ? Math.round(this.uploadCount / elapsedMinutes) : 0;
            uploadRate.textContent = rate;
        }

        // Atualizar contadores dos filtros
        document.getElementById('countAll').textContent = this.photos.length;
        document.getElementById('countRecent').textContent = this.photos.filter(p => {
            const photoTime = new Date(p.criado_em).getTime();
            return (Date.now() - photoTime) < 300000; // Últimos 5 minutos
        }).length;
        document.getElementById('countPopular').textContent = Math.min(10, this.photos.length);
    }

    startStatsUpdate() {
        setInterval(() => {
            this.updateStats();
        }, 1000);
    }

    getRandomInterval(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    openLightbox(index) {
        this.currentPhotoIndex = index;
        const lightbox = document.getElementById('lightbox');
        const image = document.getElementById('lightboxImage');
        const info = document.getElementById('lightboxInfo');

        if (!lightbox || !image) return;

        const photo = this.photos[index];
        image.src = photo.url;

        if (info) {
            info.innerHTML = `
                ${photo.message ? `<p style="font-size: 1.2rem; margin-bottom: 10px;">${photo.message}</p>` : ''}
                ${photo.uploaded_by !== 'anonymous' ? `<p style="opacity: 0.8;">Por: ${photo.uploaded_by}</p>` : ''}
                <p style="opacity: 0.6; font-size: 0.9rem; margin-top: 5px;">${this.getTimeAgo(photo.criado_em)}</p>
            `;
        }

        lightbox.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('pt-BR', {
            day: '2-digit',
            month: 'long',
            year: 'numeric'
        });
    }

    getTimeAgo(dateString) {
        const now = Date.now();
        const photoTime = new Date(dateString).getTime();
        const diff = now - photoTime;

        const seconds = Math.floor(diff / 1000);
        const minutes = Math.floor(seconds / 60);
        const hours = Math.floor(minutes / 60);
        const days = Math.floor(hours / 24);

        if (seconds < 60) return 'Agora mesmo';
        if (minutes < 60) return `${minutes} min atrás`;
        if (hours < 24) return `${hours}h atrás`;
        return `${days}d atrás`;
    }
}

// Instância global
let simulator;

// Inicializar quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    simulator = new EventoSimulator();
});

// Funções globais
function toggleAutoUpload() {
    if (!simulator) return;

    simulator.autoUploadEnabled = !simulator.autoUploadEnabled;
    const btn = document.getElementById('toggleBtn');
    
    if (btn) {
        btn.textContent = simulator.autoUploadEnabled ? '⏸️ Pausar Simulação' : '▶️ Continuar Simulação';
    }
}

function simulateUpload() {
    if (!simulator) return;
    simulator.simulateRandomUpload();
}

function simulateMultipleUploads() {
    if (!simulator) return;
    
    const count = Math.floor(Math.random() * 3) + 2; // 2-4 fotos
    
    for (let i = 0; i < count; i++) {
        setTimeout(() => {
            simulator.simulateRandomUpload();
        }, i * 500);
    }
}

function filterGallery(filter) {
    // Atualizar botões ativos
    document.querySelectorAll('.gallery-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    // Filtrar fotos (implementação básica)
    if (!simulator) return;

    let filteredPhotos = [...simulator.photos];

    if (filter === 'recent') {
        filteredPhotos = filteredPhotos.filter(p => {
            const photoTime = new Date(p.criado_em).getTime();
            return (Date.now() - photoTime) < 300000; // Últimos 5 minutos
        });
    } else if (filter === 'popular') {
        filteredPhotos = filteredPhotos.slice(0, 10);
    }

    // Renderizar fotos filtradas
    const grid = document.getElementById('galleryGrid');
    if (!grid) return;

    grid.innerHTML = '';
    filteredPhotos.forEach((photo, index) => {
        const item = simulator.createGalleryItem(photo, index);
        grid.appendChild(item);
    });
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    if (lightbox) {
        lightbox.style.display = 'none';
        document.body.style.overflow = '';
    }
}

function showPrevPhoto() {
    if (!simulator) return;
    simulator.currentPhotoIndex = (simulator.currentPhotoIndex - 1 + simulator.photos.length) % simulator.photos.length;
    simulator.openLightbox(simulator.currentPhotoIndex);
}

function showNextPhoto() {
    if (!simulator) return;
    simulator.currentPhotoIndex = (simulator.currentPhotoIndex + 1) % simulator.photos.length;
    simulator.openLightbox(simulator.currentPhotoIndex);
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    const lightbox = document.getElementById('lightbox');
    if (lightbox && lightbox.style.display === 'flex') {
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') showPrevPhoto();
        if (e.key === 'ArrowRight') showNextPhoto();
    }
});
